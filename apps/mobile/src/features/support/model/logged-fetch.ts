import { isOpenBotCloudUrl } from "@openbot/contracts/local-network";
import { fetch as expoFetch } from "expo/fetch";
import { withRequestLog } from "./support-log";

const loggedFetch = withRequestLog(expoFetch);

function requestUrl(input: unknown): string {
  if (typeof input === "string") return input;
  if (input instanceof URL) return input.toString();
  if (typeof input === "object" && input !== null && "url" in input && typeof input.url === "string") return input.url;
  return "";
}

export const fetch: typeof loggedFetch = (input, init) => {
  if (isOpenBotCloudUrl(requestUrl(input))) {
    return Promise.reject(new TypeError("OpenBot does not contact this host."));
  }
  return loggedFetch(input, init);
};
