import { SIDEBAR_CHAT_ORDERS, type SidebarChatOrder } from "@openbot/contracts/ipc";
import * as SecureStore from "expo-secure-store";
import { create } from "zustand";
import { writesInOrder } from "@/shared/lib/writes-in-order";

const key = "openbot.mobile.chatOrder.v1";

export const useChatOrderPreference = create<{ order: SidebarChatOrder; ready: boolean }>(() => ({
  order: "recent",
  ready: false,
}));

export async function loadChatOrderPreference(): Promise<void> {
  if (useChatOrderPreference.getState().ready) return;
  try {
    const stored =
      (await SecureStore.getItemAsync(key)) ?? (await SecureStore.getItemAsync("openbot.mobile.chat-list-order.v1"));
    const order = SIDEBAR_CHAT_ORDERS.find((candidate) => candidate === stored);
    if (order && !useChatOrderPreference.getState().ready) useChatOrderPreference.setState({ order });
  } finally {
    useChatOrderPreference.setState({ ready: true });
  }
}

const write = writesInOrder(key);

export function saveChatOrderPreference(order: SidebarChatOrder): Promise<void> {
  useChatOrderPreference.setState({ order, ready: true });
  return write(() => order);
}
