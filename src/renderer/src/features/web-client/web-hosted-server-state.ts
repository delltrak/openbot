import type { HostedServerEntryPoint } from "@openbot/contracts/hosted-servers";
import type { PricingOrder } from "@openbot/contracts/license";
import { createEffect, createSignal } from "solid-js";
import type { AddServerResume } from "../servers/AddServerOverlay";
import { openServerPlanCheckout } from "../servers/ServerPlanReminder";
import { createWebHostedServerCalls } from "./web-hosted-servers";

export interface WebHostedServersOptions {
  accountFetch: typeof fetch;
  hosts: () => readonly { hostId: string; role: string }[];
  hostingReturn: () => AddServerResume | null | undefined;
  onHostingReturnConsumed?: (() => void) | undefined;
  onJoin: () => void;
}

export function createWebHostedServers(options: WebHostedServersOptions) {
  const calls = createWebHostedServerCalls(options.accountFetch);
  const [addServer, setAddServer] = createSignal<{
    resume: AddServerResume | null;
    entryPoint: HostedServerEntryPoint;
    order: PricingOrder | null;
  } | null>(null);
  createEffect(options.hostingReturn, (resume) => {
    if (!resume) return;
    options.onHostingReturnConsumed?.();
  });

  return {
    calls,
    available: () => false,
    loaded: () => true,
    isHosted: (_serverId: string) => false,
    ownsHostedServer: () => false,
    planDeletesAt: (_serverId: string): null => null,
    refresh: async () => false,
    renewPlan: (serverId: string) => openServerPlanCheckout(calls.openCheckout, serverId, undefined),
    addServer,
    closeAddServer: () => setAddServer(null),
    /** The plus button opens the join dialog. Hosted plans belong to the cloud account. */
    openAddServer(_entryPoint: HostedServerEntryPoint, _order: PricingOrder | null = null): void {
      options.onJoin();
    },
  };
}
