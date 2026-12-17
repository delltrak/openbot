import type { AppInfo, CentralAuthUser } from "@openbot/contracts/ipc";
import { isBoolean, isDynamicRecord, isNumber } from "@openbot/contracts/runtime-values";
import {
  ANALYTICS_GENERATIONS,
  analyticsOnByDefault,
  classifyFailure,
  currentAnalyticsInstallId,
  type FailureProperties,
  newAnalyticsInstallId,
  type ReportQueue,
  safeProperties,
} from "@openbot/telemetry";
import { Effect } from "effect";

export const ANALYTICS_SCHEMA_VERSION = ANALYTICS_GENERATIONS.desktop;

let queue: ReportQueue | undefined;
let enabled = false;
let telemetryOff = false;
let configured = false;
const startup: { properties: FailureProperties; timestamp: number }[] = [];
let profileId: string | null = null;
/** The random install ID. Reports go with it when the user does not share analytics. */
const installId: string | null = null;
/** The install ID of this page. Each read gives the same ID, so analytics and reports agree. */
let webInstallId: string | null | undefined;
export const WEB_PREFERENCE = "openbot:web:error-reports-enabled";
const WEB_ACCOUNT_PENDING = "openbot:web:analytics-account-pending";
const WEB_KEEP_OFF = "openbot:web:analytics-keep-off";
const WEB_INSTALL_ID = "openbot:web:analytics-install-id";

export function configureDesktopReports(
  _info: AppInfo,
  _tracking: boolean,
  _user: Pick<CentralAuthUser, "id" | "email"> | null,
): void {
  // Failure reports stay on this computer. No queue is posted.
  configured = true;
}

export function setReportsTelemetry(_off: boolean, _nextInstallId: string | null): void {
  telemetryOff = true;
  startup.splice(0);
  configureErrorReports(enabled, profileId);
}

export function configureErrorReports(tracking: boolean, accountId: string | null = profileId): void {
  enabled = tracking;
  profileId = accountId;
  if (queue) {
    const initial = !configured;
    configured = true;
    const account = tracking && !telemetryOff ? accountId : null;
    const subject = telemetryOff ? null : tracking ? accountId : installId;
    const sending = !telemetryOff && (tracking || subject !== null);
    Effect.runFork(
      queue.configure(sending, subject).pipe(
        Effect.andThen(() => {
          const pending = startup.splice(0);
          return initial && sending && account === null
            ? Effect.forEach(pending, (entry) =>
                queue ? queue.record("notification_shown", entry.properties, entry.timestamp) : Effect.void,
              )
            : Effect.void;
        }),
      ),
    );
  }
}

let webChoice: boolean | null = null;

export function webReportsEnabled(): boolean {
  try {
    const stored = localStorage.getItem(WEB_PREFERENCE);
    if (stored !== null) return stored === "true";
  } catch {
    return false;
  }
  return webChoice ?? webAnalyticsDefault();
}

export function webReportsAgreed(): boolean {
  try {
    return localStorage.getItem(WEB_PREFERENCE) === "true";
  } catch {
    return false;
  }
}

function languageRegion(language: string): string | undefined {
  try {
    return new Intl.Locale(language).region;
  } catch {
    return undefined;
  }
}

export function webAnalyticsDefault(): boolean {
  return analyticsOnByDefault(languageRegion(navigator.language), Intl.DateTimeFormat().resolvedOptions().timeZone);
}

export function configureWebReports(_user: Pick<CentralAuthUser, "id" | "email"> | null): void {
  // Failure reports stay in this browser. No queue is posted.
  configured = true;
}

export function webAnalyticsInstallId(): string | null {
  if (webInstallId !== undefined) return webInstallId;
  const now = Date.now();
  const stored = (): string | null => {
    try {
      return currentAnalyticsInstallId(JSON.parse(localStorage.getItem(WEB_INSTALL_ID) ?? "null"), now)?.id ?? null;
    } catch {
      return null;
    }
  };
  webInstallId = stored();
  if (webInstallId) return webInstallId;
  try {
    localStorage.setItem(WEB_INSTALL_ID, JSON.stringify(newAnalyticsInstallId(crypto.randomUUID(), now)));
    webInstallId = stored();
  } catch {
    webInstallId = null;
  }
  return webInstallId;
}

export function webKeepsOff(): boolean {
  try {
    return localStorage.getItem(WEB_PREFERENCE) === "false" && localStorage.getItem(WEB_KEEP_OFF) !== "false";
  } catch {
    return true;
  }
}

export function setWebReportsEnabled(value: boolean): boolean {
  if (!value) configureErrorReports(false);
  webChoice = value;
  try {
    const keepOff = !value && webKeepsOff();
    localStorage.setItem(WEB_PREFERENCE, String(value));
    localStorage.setItem(WEB_KEEP_OFF, String(keepOff));
    configureErrorReports(value);
  } catch {
    configureErrorReports(false);
  }
  return enabled;
}

export interface WebAccountPending {
  enabled: boolean;
  at: number;
}

export function webAccountPending(): WebAccountPending | null {
  try {
    const stored = JSON.parse(localStorage.getItem(WEB_ACCOUNT_PENDING) ?? "null");
    return isDynamicRecord(stored) && isBoolean(stored.enabled) && isNumber(stored.at)
      ? { enabled: stored.enabled, at: stored.at }
      : null;
  } catch {
    return null;
  }
}

export function setWebAccountPending(value: boolean | null): void {
  try {
    if (value === null) localStorage.removeItem(WEB_ACCOUNT_PENDING);
    else localStorage.setItem(WEB_ACCOUNT_PENDING, JSON.stringify({ enabled: value, at: Date.now() }));
  } catch {}
}

export function reportNotification(properties: FailureProperties): void {
  if (telemetryOff) return;
  if (queue) Effect.runFork(queue.record("notification_shown", properties));
  else if (!configured) {
    const safe = safeProperties(properties);
    if (safe) startup.push({ properties: safe, timestamp: Date.now() });
    if (startup.length > 1_000) startup.shift();
  }
}

export function reportErrorBanner(error: unknown, operation: FailureProperties["operation"] = "other"): void {
  reportNotification({
    operation,
    source: "system",
    severity: "error",
    presentation: "banner",
    cause_code: classifyFailure(error),
  });
}

if (typeof window !== "undefined") {
  window.addEventListener("online", () => {
    if (queue) Effect.runFork(queue.flush());
  });
  window.addEventListener("storage", (event) => {
    if (event.key === WEB_PREFERENCE) configureErrorReports(webReportsEnabled());
  });
}
