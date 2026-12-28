import { agentTemplateIdFromWebAppSearch, WEB_APP_AGENT_TEMPLATE_PARAM } from "@openbot/contracts/agent-template-links";
import { WEB_APP_BILLING_PARAM, WEB_APP_BILLING_PAYMENT } from "@openbot/contracts/billing";
import { type EmailLink, emailLinkFromWebAppSearch, withoutEmailLinkParams } from "@openbot/contracts/email-links";
import { decodeFollowUpPreferences } from "@openbot/contracts/follow-up-preferences";
import { inviteUrlFromWebAppSearch, WEB_APP_INVITE_FIELDS } from "@openbot/contracts/invite-links";
import { type CentralAuthUser, isAvatarColor } from "@openbot/contracts/ipc";
import {
  type MarketplaceListingLink,
  marketplaceListingFromWebAppSearch,
  WEB_APP_MARKETPLACE_AGENT_PARAM,
  WEB_APP_MARKETPLACE_SKILL_PARAM,
} from "@openbot/contracts/marketplace-links";
import {
  type McpInstallRequest,
  mcpInstallFromWebAppSearch,
  WEB_APP_MCP_INSTALL_CONFIG_PARAM,
  WEB_APP_MCP_INSTALL_NAME_PARAM,
} from "@openbot/contracts/mcp-install-links";
import { pluginSlugFromWebAppSearch, WEB_APP_PLUGIN_PARAM } from "@openbot/contracts/plugin-links";
import { isBoolean, isDynamicRecord, isString } from "@openbot/contracts/runtime-values";
import { formatLocale, resolveLocale } from "@openbot/i18n";
import { accountBookmarkHeaders, rememberAccountBookmark } from "@openbot/team-client/account-bookmark";
import { markRemoteSync } from "@openbot/team-client/sync-profile";
import { classifyFailure } from "@openbot/telemetry";
import { NotificationObserver, Toaster, toast } from "@openbot/ui";
import { AppLoadingScreen } from "@openbot/ui/features/account/AppLoadingScreen";
import { currentText } from "@openbot/ui/text";
import { Dynamic } from "@solidjs/web";
import { createEffect, createSignal, createStore, flush, onSettled, Show } from "solid-js";
import type { DesktopAnalyticsProperties } from "../../analytics";
import { configureWebReports, reportNotification } from "../../error-reports";
import { StaticI18nProvider } from "../../i18n-context";
import { startupLoadingScene } from "../../startup-animation-preference";
import { syncTextStyle } from "../../text-style-preference";
import { ChatChartProvider } from "../conversation/chat-chart";
import { clearStoredQueueEdit, clearStoredThreadQueueEdit } from "../conversation/composer-draft";
import { clearStoredComposerDrafts } from "../conversation/composer-draft-storage";
import { clearSavedSends } from "../conversation/stores/pending-send-storage";
import { clearStorageUsageCache } from "../files/storage-usage";
import { forgetFirstRun } from "../first-morning/first-morning-store";
import { forgetUnsavedAppData } from "../game-studio/studio-app-data";
import { keepLoadedSchedules } from "../schedule/schedule-cache";
import { connectionBarToastOffset } from "../servers/connection-bar";
import { deleteRemoteWorkspaceFrames } from "../servers/remote-workspace-frame";
import { clearServerLastOnline } from "../servers/server-last-online";
import { keepUsageReports } from "../usage/usage-report-cache";
import { WindowBackdropBubbles } from "../window/backdrop-bubbles";
import { startupWindow } from "../window/startup-window";
import { forgetSavedWindow } from "../window/startup-window-store";
import { keepCachedWorkflows } from "../workflows/workflow-cache";
import { pageUsesOpenBotCloud, requestTargetsOpenBotCloud } from "./cloud-page";
import { WebExtensionConnect } from "./WebExtensionConnect";
import { phoneAppScreenWanted, WebPhoneAppScreen } from "./WebPhoneAppScreen";
import { WebSlowLoadNotice } from "./WebSlowLoadNotice";
import type { WebWorkspace } from "./WebWorkspace";
import { startWebAccountLive } from "./web-account-live";
import { deleteSavedAgentPictures } from "./web-agent-pictures";
import { createWebAppearancePreference } from "./web-appearance-preference";
import { takeWebAppStart, type WebAppStart } from "./web-billing";
import { syncWebChatBackground } from "./web-chat-background";
import { takeChatLink } from "./web-chat-link";
import type { WebRuntimeFactory } from "./web-client-context";
import { extensionReturnUrl, forgetExtensionConnect, takeExtensionConnect } from "./web-extension-connect";
import { deleteCachedWebHosts } from "./web-host-cache";
import { takeHostingReturn } from "./web-hosted-servers";
import { createWebLanguagePreference } from "./web-language-preference";
import { deleteWebRequestReminders } from "./web-request-reminders";

export { loadSavedLanguage } from "./web-language-preference";

/**
 * The workspace is its own chunk. Each session check starts it beside the session request.
 * A failed import is tried again on the next check.
 */
let workspaceImport: Promise<typeof WebWorkspace> | null = null;
function accountRequestUrl(input: RequestInfo | URL): URL {
  return new URL(input instanceof Request ? input.url : input, window.location.origin);
}

function withAccountBookmark(
  input: RequestInfo | URL,
  url: URL,
  init: RequestInit | undefined,
): RequestInit | undefined {
  const bookmark = Object.entries(accountBookmarkHeaders(url));
  if (input instanceof Request || bookmark.length === 0) return init;
  const headers = new Headers(init?.headers);
  for (const [name, value] of bookmark) headers.set(name, value);
  return { ...init, headers };
}

function loadWorkspace(): Promise<typeof WebWorkspace> {
  if (!workspaceImport) {
    workspaceImport = import("./WebWorkspace").then((module) => module.WebWorkspace);
    workspaceImport.catch(() => {
      workspaceImport = null;
    });
  }
  return workspaceImport;
}

/** This browser, with no email and no cloud account. */
const LOCAL_WEB_ACCOUNT: CentralAuthUser = {
  id: "local",
  email: "",
  name: null,
  avatarUrl: null,
};

function takeAgentTemplateLink(): string | null {
  const url = new URL(window.location.href);
  if (!url.searchParams.has(WEB_APP_AGENT_TEMPLATE_PARAM)) return null;
  const id = agentTemplateIdFromWebAppSearch(url.search);
  url.searchParams.delete(WEB_APP_AGENT_TEMPLATE_PARAM);
  window.history.replaceState(window.history.state, "", url);
  return id;
}

function takeInviteLink(): string | null {
  const url = new URL(window.location.href);
  if (!WEB_APP_INVITE_FIELDS.some((field) => url.searchParams.has(field))) return null;
  const inviteUrl = inviteUrlFromWebAppSearch(url.search, { allowLocalDevelopmentApiUrl: import.meta.env.DEV });
  for (const field of WEB_APP_INVITE_FIELDS) url.searchParams.delete(field);
  window.history.replaceState(window.history.state, "", url);
  return inviteUrl;
}

function takePluginLink(): string | null {
  const url = new URL(window.location.href);
  if (!url.searchParams.has(WEB_APP_PLUGIN_PARAM)) return null;
  const slug = pluginSlugFromWebAppSearch(url.search);
  url.searchParams.delete(WEB_APP_PLUGIN_PARAM);
  window.history.replaceState(window.history.state, "", url);
  return slug;
}

function takeMarketplaceLink(): MarketplaceListingLink | null {
  const url = new URL(window.location.href);
  const params = [WEB_APP_MARKETPLACE_AGENT_PARAM, WEB_APP_MARKETPLACE_SKILL_PARAM];
  if (!params.some((param) => url.searchParams.has(param))) return null;
  const link = marketplaceListingFromWebAppSearch(url.search);
  for (const param of params) url.searchParams.delete(param);
  window.history.replaceState(window.history.state, "", url);
  return link;
}

function takeMcpInstallLink(): McpInstallRequest | null {
  const url = new URL(window.location.href);
  const request = mcpInstallFromWebAppSearch(url.search);
  if (!request) return null;
  url.searchParams.delete(WEB_APP_MCP_INSTALL_NAME_PARAM);
  url.searchParams.delete(WEB_APP_MCP_INSTALL_CONFIG_PARAM);
  window.history.replaceState(window.history.state, "", url);
  return request;
}

function takeEmailLink(): EmailLink | null {
  const url = new URL(window.location.href);
  const link = emailLinkFromWebAppSearch(url.search);
  const cleared = withoutEmailLinkParams(url);
  if (cleared.href !== url.href) window.history.replaceState(window.history.state, "", cleared);
  return link;
}

type BillingReturn = DesktopAnalyticsProperties<"billing_return_viewed">;

interface BillingLink {
  event: BillingReturn | null;
}

function takeBillingLink(): BillingLink | null {
  const url = new URL(window.location.href);
  const kind = url.searchParams.get(WEB_APP_BILLING_PARAM);
  if (kind === null) return null;
  const outcome = url.searchParams.get("cancelled") === "1" ? "cancelled" : "completed";
  for (const name of [WEB_APP_BILLING_PARAM, "cancelled"]) url.searchParams.delete(name);
  window.history.replaceState(window.history.state, "", url);
  if (kind === WEB_APP_BILLING_PAYMENT) return { event: null };
  return { event: kind === "license" || kind === "portal" ? { outcome, kind } : { outcome } };
}

function takeStartLink(): WebAppStart | null {
  const url = new URL(window.location.href);
  const start = takeWebAppStart(url);
  if (url.href !== window.location.href) window.history.replaceState(window.history.state, "", url);
  return start;
}

export function WebApp(props: { createRuntime?: WebRuntimeFactory } = {}) {
  return (
    <WindowBackdropBubbles>
      <WebAppContent {...props} />
    </WindowBackdropBubbles>
  );
}

function WebAppContent(props: { createRuntime?: WebRuntimeFactory }) {
  const text = currentText();
  const [state, setState] = createStore<{
    account: CentralAuthUser | null;
    loaded: boolean;
  }>({
    account: null,
    loaded: false,
  });
  createEffect(
    () => ({ account: state.account, loaded: state.loaded }),
    ({ account, loaded }) => {
      if (!loaded) return;
      configureWebReports(account);
      import("./web-analytics")
        .then((module) => {
          module.configureWebAnalytics(account);
          if (!account || !billingReturnEvent) return;
          module.trackBillingReturn(billingReturnEvent);
          billingReturnEvent = null;
        })
        .catch(() => undefined);
    },
  );
  const [agentTemplateId, setAgentTemplateId] = createSignal(takeAgentTemplateLink());
  const [inviteUrl, setInviteUrl] = createSignal(takeInviteLink());
  const [pluginSlug, setPluginSlug] = createSignal(takePluginLink());
  const [marketplaceListing, setMarketplaceListing] = createSignal(takeMarketplaceLink());
  const [mcpInstallRequest, setMcpInstallRequest] = createSignal(takeMcpInstallLink());
  const [emailLink, setEmailLink] = createSignal(takeEmailLink());
  const [chatLink, setChatLink] = createSignal(takeChatLink());
  const [startLink, setStartLink] = createSignal(takeStartLink());
  const extensionConnect = takeExtensionConnect();
  createEffect(
    () => state.loaded && (!state.account || state.account.id === LOCAL_WEB_ACCOUNT.id),
    (signedOut) => {
      if (!signedOut || !extensionConnect?.silent) return;
      forgetExtensionConnect();
      window.location.assign(extensionReturnUrl(extensionConnect, { error: "login_required" }));
    },
  );
  const initialBillingLink = takeBillingLink();
  const initialHostingReturn = takeHostingReturn();
  const [billingReturn, setBillingReturn] = createSignal(initialBillingLink !== null);
  const [hostingReturn, setHostingReturn] = createSignal(initialHostingReturn);
  let billingReturnEvent: BillingReturn | null =
    initialBillingLink?.event ??
    (initialHostingReturn ? { outcome: initialHostingReturn.paid ? "completed" : "cancelled", kind: "plan" } : null);
  const [workspace, setWorkspace] = createSignal<typeof WebWorkspace>();
  async function showAccount(account: CentralAuthUser) {
    const view = await loadWorkspace();
    setWorkspace(() => view);
    return account;
  }
  const [loadingShown, setLoadingShown] = createSignal(true);
  let channel: BroadcastChannel | null = null;
  let disposed = false;
  let sessionGeneration = 0;
  let sessionEnded = false;
  function clearSession(ended = true) {
    sessionEnded = ended;
    if (ended) {
      deleteRemoteWorkspaceFrames(null);
      void deleteSavedAgentPictures(null);
      keepCachedWorkflows(null);
      keepLoadedSchedules(null);
      keepUsageReports(null);
      deleteCachedWebHosts(null);
      deleteWebRequestReminders();
      clearStorageUsageCache();
      forgetSavedWindow();
    }
    sessionGeneration += 1;
    flush(() =>
      setState((draft) => {
        draft.account = null;
      }),
    );
    if (ended) {
      clearStoredComposerDrafts();
      clearSavedSends();
      forgetUnsavedAppData();
      clearServerLastOnline();
      forgetFirstRun();
      clearStoredQueueEdit();
      clearStoredThreadQueueEdit();
    }
  }
  /** Shows this computer. A cloud page never reads the account service first. */
  async function showLocal(generation: number): Promise<void> {
    const account = await showAccount(LOCAL_WEB_ACCOUNT);
    if (disposed || generation !== sessionGeneration) return;
    sessionEnded = true;
    setState((draft) => {
      draft.account = account;
    });
  }
  const accountFetch: typeof fetch = async (input, init) => {
    if (requestTargetsOpenBotCloud(input)) throw new TypeError("Failed to fetch");
    const generation = sessionGeneration;
    const url = accountRequestUrl(input);
    const response = await fetch(input, { ...withAccountBookmark(input, url, init), redirect: "error" });
    rememberAccountBookmark(url, response);
    if (!disposed && generation === sessionGeneration && response.status === 401) {
      const signedIn = state.account !== null && state.account.id !== LOCAL_WEB_ACCOUNT.id;
      if (signedIn) channel?.postMessage("session-changed");
      if (state.account?.id !== LOCAL_WEB_ACCOUNT.id) {
        clearSession();
        void showLocal(sessionGeneration);
      }
    }
    return response;
  };
  async function request(path: string, body?: Record<string, never>, signal?: AbortSignal) {
    const response = await accountFetch(`/api/browser/${path}`, {
      method: body ? "POST" : "GET",
      credentials: "same-origin",
      cache: "no-store",
      headers: body
        ? {
            "Content-Type": "application/json",
            "X-OpenBot-Browser": "1",
          }
        : {},
      ...(body ? { body: JSON.stringify(body) } : {}),
      ...(signal ? { signal } : {}),
    });
    const value = await response.json().catch((error: unknown) => {
      if (!(error instanceof SyntaxError)) throw error;
      if (response.ok) throw new Error(text.t("webClient.login.responseInvalid"));
      return undefined;
    });
    if (!response.ok) {
      throw new Error(
        isDynamicRecord(value) && isDynamicRecord(value.error) && isString(value.error.message)
          ? value.error.message
          : text.t("webClient.login.requestFailed"),
      );
    }
    return value;
  }
  function accountFrom(value: unknown): CentralAuthUser {
    if (
      !isDynamicRecord(value) ||
      !isDynamicRecord(value.user) ||
      !isString(value.user.id) ||
      !isString(value.user.email)
    )
      throw new Error(text.t("webClient.login.accountInvalid"));
    return {
      id: value.user.id,
      email: value.user.email,
      name: isString(value.user.name) ? value.user.name : null,
      avatarUrl: isString(value.user.avatarUrl) ? value.user.avatarUrl : null,
      analyticsEnabled: isBoolean(value.user.analyticsEnabled) ? value.user.analyticsEnabled : null,
      ...decodeFollowUpPreferences(value.user.followUpPreferences),
      chatColor: isAvatarColor(value.user.chatColor) ? value.user.chatColor : null,
    };
  }
  async function checkSession() {
    const generation = sessionGeneration;
    void loadWorkspace().catch(() => undefined);
    try {
      if (pageUsesOpenBotCloud()) {
        await showLocal(generation);
        return;
      }
      const session = await request("session", undefined, state.loaded ? undefined : AbortSignal.timeout(15_000));
      markRemoteSync("session");
      const account = await showAccount(accountFrom(session));
      markRemoteSync("workspace-code");
      if (!disposed && generation === sessionGeneration) {
        sessionEnded = false;
        setState((draft) => {
          draft.account = account;
        });
      }
    } catch (error) {
      if (!disposed && generation === sessionGeneration) {
        // A real session that fails stays up and reports the failure. No session uses this computer.
        if (state.account && state.account.id !== LOCAL_WEB_ACCOUNT.id)
          toast.error(
            text.sourceText(error instanceof Error ? error.message : text.t("webClient.login.sessionFailed")),
            { report: { operation: "other", source: "system", cause_code: classifyFailure(error) } },
          );
        else await showLocal(generation);
      }
    } finally {
      if (!disposed)
        setState((draft) => {
          draft.loaded = true;
        });
    }
  }
  async function logout() {
    if (!state.account || state.account.id === LOCAL_WEB_ACCOUNT.id || pageUsesOpenBotCloud()) return;
    await request("logout", {});
    clearSession();
    channel?.postMessage("session-changed");
    await showLocal(sessionGeneration);
  }
  onSettled(() => {
    channel = new BroadcastChannel("openbot.web.session");
    channel.onmessage = () => {
      clearSession();
      void checkSession();
    };
    void checkSession();
    const restore = (event: PageTransitionEvent) => {
      if (!event.persisted) return;
      clearSession(false);
      void checkSession();
    };
    window.addEventListener("pageshow", restore);
    return () => {
      disposed = true;
      channel?.close();
      window.removeEventListener("pageshow", restore);
    };
  });
  const languagePreference = createWebLanguagePreference();
  const appearancePreference = createWebAppearancePreference();
  onSettled(() => syncWebChatBackground());
  onSettled(() => syncTextStyle());
  const variant = import.meta.env.DEV ? "dev" : "production";
  const addressHadLink = !!(
    agentTemplateId() ||
    inviteUrl() ||
    pluginSlug() ||
    marketplaceListing() ||
    mcpInstallRequest() ||
    emailLink() ||
    chatLink() ||
    startLink() ||
    extensionConnect ||
    initialBillingLink ||
    initialHostingReturn
  );
  const [phoneAppShown, setPhoneAppShown] = createSignal(!addressHadLink && phoneAppScreenWanted());
  return (
    <StaticI18nProvider
      locale={resolveLocale(languagePreference.language(), navigator.language)}
      formatLocale={formatLocale(languagePreference.language(), navigator.language)}
    >
      <ChatChartProvider>
        <NotificationObserver onShown={reportNotification}>
          <div class="web-app">
            <Toaster
              offset={connectionBarToastOffset()}
              mobileOffset={connectionBarToastOffset()}
              onToastShown={reportNotification}
            />
            <Show when={state.loaded && phoneAppShown()}>
              <WebPhoneAppScreen variant={variant} onContinue={() => setPhoneAppShown(false)} />
            </Show>
            <Show when={state.loaded && !phoneAppShown()}>
              <Show keyed when={state.account?.id}>
                {(accountId) => (
                  <Show
                    when={accountId !== LOCAL_WEB_ACCOUNT.id && extensionConnect}
                    fallback={
                      <Dynamic
                        component={workspace()}
                        accountId={accountId}
                        splashShown={loadingShown}
                        accountEmail={state.account?.email ?? ""}
                        accountName={state.account?.name ?? null}
                        accountAvatarUrl={state.account?.avatarUrl ?? null}
                        accountChatColor={state.account?.chatColor ?? null}
                        followUpPreferences={state.account?.followUpPreferences ?? null}
                        accountFetch={accountFetch}
                        onSessionCheck={checkSession}
                        accountSessionEnded={() => sessionEnded}
                        onLogout={logout}
                        createRuntime={props.createRuntime}
                        accountLive={
                          accountId !== LOCAL_WEB_ACCOUNT.id && !pageUsesOpenBotCloud()
                            ? startWebAccountLive
                            : undefined
                        }
                        agentTemplateId={agentTemplateId()}
                        onAgentTemplateClose={() => setAgentTemplateId(null)}
                        inviteUrl={inviteUrl()}
                        onInviteClose={() => setInviteUrl(null)}
                        pluginSlug={pluginSlug()}
                        onPluginSlugConsumed={() => setPluginSlug(null)}
                        marketplaceListing={marketplaceListing()}
                        onMarketplaceListingConsumed={() => setMarketplaceListing(null)}
                        mcpInstallRequest={mcpInstallRequest()}
                        onMcpInstallRequestConsumed={() => setMcpInstallRequest(null)}
                        emailLink={emailLink()}
                        onEmailLinkConsumed={() => setEmailLink(null)}
                        chatLink={chatLink()}
                        onChatLinkConsumed={() => setChatLink(null)}
                        start={startLink()}
                        onStartConsumed={() => setStartLink(null)}
                        billingReturn={billingReturn()}
                        onBillingReturnConsumed={() => setBillingReturn(false)}
                        hostingReturn={hostingReturn()}
                        onHostingReturnConsumed={() => setHostingReturn(null)}
                        language={languagePreference.language()}
                        onChangeLanguage={languagePreference.setLanguage}
                        appearance={appearancePreference.appearance()}
                        onChangeAppearance={appearancePreference.setAppearance}
                      />
                    }
                  >
                    {(request) => (
                      <WebExtensionConnect
                        variant={variant}
                        request={request()}
                        accountId={accountId}
                        email={state.account?.email ?? ""}
                        accountFetch={accountFetch}
                      />
                    )}
                  </Show>
                )}
              </Show>
            </Show>
            <Show when={loadingShown()}>
              <AppLoadingScreen
                label={text.t("app.loading")}
                title={text.t("app.loading")}
                scene={startupLoadingScene()}
                appWindow={startupWindow()}
                ready={state.loaded}
                onExited={() => {
                  setLoadingShown(false);
                  void loadWorkspace().catch(() => undefined);
                }}
              />
            </Show>
            <Show when={!state.loaded}>
              <WebSlowLoadNotice />
            </Show>
          </div>
        </NotificationObserver>
      </ChatChartProvider>
    </StaticI18nProvider>
  );
}
