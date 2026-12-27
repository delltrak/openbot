import { type AgentTemplateDetail, decodeAgentTemplateDetail } from "@openbot/contracts/ipc";
import { isLocalOpenBotServiceUrl, isOpenBotCloudHostname } from "@openbot/contracts/local-network";
import { fetch } from "@/features/support/model/logged-fetch";
import { withRequestTimeout } from "@/shared/lib/request-timeout";
import { currentText } from "@/shared/lib/text";

export class AgentTemplateNotFoundError extends Error {
  constructor() {
    super(currentText().t("mobile.link.template.notFound.description"));
  }
}

export async function loadAgentTemplate(
  apiUrl: string,
  templateId: string,
  signal?: AbortSignal,
): Promise<AgentTemplateDetail> {
  return withRequestTimeout(async (signal) => {
    if (!isLocalOpenBotServiceUrl(apiUrl)) throw new Error(currentText().t("mobile.link.template.error.loadFailed"));
    const target = new URL(`/v1/agent-templates/${encodeURIComponent(templateId)}`, apiUrl);
    if (isOpenBotCloudHostname(target.hostname)) {
      throw new Error(currentText().t("mobile.link.template.error.loadFailed"));
    }
    const response = await fetch(target.toString(), { signal });
    if (response.status === 404) throw new AgentTemplateNotFoundError();
    if (!response.ok) throw new Error(currentText().t("mobile.link.template.error.loadFailed"));
    const detail = decodeAgentTemplateDetail(await response.json());
    if (detail.id !== templateId) throw new Error(currentText().t("mobile.link.template.error.loadFailed"));
    return detail;
  }, signal);
}
