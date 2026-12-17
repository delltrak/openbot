// A newer OpenBot migrated the database, and then an older copy started, for example from an old
// shortcut or a second install (#4969). The older copy cannot read the data, and it must not change
// it. It shows a download dialog and quits. It does not contact a release host.
import type { AppTextKey, AppTranslate } from "@openbot/i18n";
import { app, type BrowserWindow, dialog } from "electron";
import { DOWNLOAD_URL } from "./download-url";
import { openExternal } from "./open-external";

const GUIDE_URL =
  "https://github.com/openbot-hub/openbot/blob/main/docs/TROUBLESHOOTING.md#openbot-says-a-newer-version-saved-your-data";
const BLOCKED_WINDOW_GUIDE_URL =
  "https://github.com/openbot-hub/openbot/blob/main/docs/TROUBLESHOOTING.md#security-software-stops-openbot-on-windows";

interface NewerDatabaseRecoveryOptions {
  window: BrowserWindow | null;
  translate: AppTranslate;
  /** The start path passes the same shutdown preparation as an in-app update. This copy does not install. */
  beforeInstall: (deadlineMs: number) => Promise<void>;
  loopVersion: string | null;
}

export async function recoverFromBlockedWindow({ translate }: { translate: AppTranslate }): Promise<void> {
  await showDownloadRequired(translate, {
    title: "startup.windowBlockedTitle",
    body: translate("startup.windowBlockedBody"),
    guideUrl: BLOCKED_WINDOW_GUIDE_URL,
  });
  app.quit();
}

export async function recoverFromNewerDatabase(options: NewerDatabaseRecoveryOptions): Promise<void> {
  await showDownloadRequired(options.translate, {
    title: "startup.newerDataTitle",
    body: options.translate("startup.newerDataBody", { version: app.getVersion() }),
    guideUrl: GUIDE_URL,
  });
  app.quit();
}

interface DownloadDialog {
  title: AppTextKey;
  body: string;
  guideUrl: string;
}

async function showDownloadRequired(translate: AppTranslate, { title, body, guideUrl }: DownloadDialog): Promise<void> {
  const { response } = await dialog.showMessageBox({
    type: "warning",
    message: translate(title),
    detail: body,
    buttons: [
      translate("startup.newerDataDownload"),
      translate("startup.newerDataGuide"),
      translate("startup.newerDataQuit"),
    ],
    defaultId: 0,
    cancelId: 2,
  });
  if (response === 0) await openExternal(DOWNLOAD_URL);
  if (response === 1) await openExternal(guideUrl);
}
