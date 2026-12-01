import { AppLogo } from "@openbot/brand";
import { Show } from "solid-js";
import { useText } from "../../text";

export function AppLoadingMark(props: { title?: string | undefined }) {
  return (
    <div class="app-loading-stage" aria-hidden="true">
      <AppLogo variant="production" class="app-loading-logo" />
      <span class="app-loading-indicator" />
      <Show when={props.title}>{(title) => <p class="app-loading-status">{title()}</p>}</Show>
    </div>
  );
}

/** The startup screen rendered while the web client's code loads. */
export function AppLoadingShell() {
  const { t } = useText();
  return (
    <main class="app-loading" role="status" aria-live="polite" aria-busy="true">
      <span class="sr-only">{t("webClient.loading")}</span>
      <AppLoadingMark />
    </main>
  );
}
