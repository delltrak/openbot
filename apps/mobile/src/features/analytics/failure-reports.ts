import type { FailureProperties } from "@openbot/telemetry";
import { errorReference } from "@openbot/user-errors";
import type { Alert } from "react-native";
import { MobileSessionExpiredError } from "@/features/auth/api/mobile-auth";
import { presentFailureSheet } from "@/shared/lib/state-feedback";

export function reportMobileNotification(
  _error: unknown,
  _operation: FailureProperties["operation"],
  _presentation: "alert" | "banner" = "banner",
  _context: Partial<Pick<FailureProperties, "source" | "severity" | "provider" | "model">> = {},
): void {}

export function showFailureAlert(
  error: unknown,
  operation: FailureProperties["operation"],
  ...alert: Parameters<typeof Alert.alert>
): void {
  showFailureAlertWithContext(error, operation, {}, ...alert);
}

export function showFailureAlertWithContext(
  error: unknown,
  operation: FailureProperties["operation"],
  context: Partial<Pick<FailureProperties, "provider" | "model">>,
  ...[title, message, buttons, options]: Parameters<typeof Alert.alert>
): void {
  reportMobileNotification(error, operation, "alert", context);
  if (error instanceof MobileSessionExpiredError) return;
  presentFailureSheet({
    title: title ?? "",
    message: message ?? undefined,
    reference: errorReference(error) ?? undefined,
    buttons,
    options,
  });
}

export function showWarningAlert(
  operation: FailureProperties["operation"],
  ...[title, message, buttons, options]: Parameters<typeof Alert.alert>
): void {
  reportMobileNotification(undefined, operation, "alert", { severity: "warning", source: "system" });
  presentFailureSheet({ kind: "warning", title: title ?? "", message: message ?? undefined, buttons, options });
}
