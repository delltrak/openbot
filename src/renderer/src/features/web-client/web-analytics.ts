import type { CentralAuthUser } from "@openbot/contracts/ipc";
import { version } from "../../../../../package.json";
import { type DesktopAnalyticsProperties, desktopAnalytics } from "../../analytics";
import { setWebAccountPending, setWebReportsEnabled, WEB_PREFERENCE, webReportsEnabled } from "../../error-reports";
import type { WebAccountCalls } from "./web-account";

export function configureWebAnalytics(account: CentralAuthUser | null): void {
  desktopAnalytics.configureWeb({ version, user: account, enabled: webReportsEnabled() });
}

export function trackBillingReturn(event: DesktopAnalyticsProperties<"billing_return_viewed">): void {
  desktopAnalytics.track("billing_return_viewed", event);
}

export function setWebAnalyticsEnabled(value: boolean): boolean {
  if (!value) desktopAnalytics.setTrackingEnabled(false, { recordOptOut: true });
  const enabled = setWebReportsEnabled(value);
  desktopAnalytics.setTrackingEnabled(enabled);
  setWebAccountPending(value);
  return enabled;
}

/** The choice stays in this browser. It is not sent to an account service. */
export async function sendWebAnalyticsChoice(_calls: Pick<WebAccountCalls, "updateAnalytics">): Promise<void> {}

export function followWebReportsPreference(): void {
  desktopAnalytics.setTrackingEnabled(webReportsEnabled());
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    if (event.key === WEB_PREFERENCE) followWebReportsPreference();
  });
}
