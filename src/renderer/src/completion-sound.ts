import type { AgentEvent, ClientAgentSummary } from "@openbot/contracts/ipc";
import { teammateTurnCompleted } from "@openbot/team-client/agent-notifications";
import { TASK_SOUND_CHOICES, type TaskSoundChoice } from "@openbot/ui/features/settings/app-settings";
import { play, unlock } from "cuelume";
import { playCompletionTone } from "./completion-tone";

const TASK_SOUND_STORAGE_KEY = "openbot:task-sound";
const COMPLETION_SOUND_STORAGE_KEY = "openbot:completion-sound-enabled";
const COMPLETION_SOUND_DURATION_SECONDS = 0.22;

let completionAudioContext: AudioContext | undefined;

type NotificationAgent = Pick<ClientAgentSummary, "id" | "notifications">;

let unsavedPreference: TaskSoundChoice | undefined;
let cachedTaskSound: TaskSoundChoice | undefined;

function clearCachedTaskSound(event: StorageEvent): void {
  if (event.key === null || event.key === TASK_SOUND_STORAGE_KEY || event.key === COMPLETION_SOUND_STORAGE_KEY) {
    cachedTaskSound = undefined;
  }
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", clearCachedTaskSound);
  import.meta.hot?.dispose(() => {
    window.removeEventListener("storage", clearCachedTaskSound);
  });
}

export function readTaskSound(): TaskSoundChoice {
  if (unsavedPreference !== undefined) return unsavedPreference;
  if (cachedTaskSound !== undefined) return cachedTaskSound;
  try {
    if (window.localStorage.getItem(COMPLETION_SOUND_STORAGE_KEY) === "false") {
      cachedTaskSound = "off";
      return "off";
    }
    const saved = window.localStorage.getItem(TASK_SOUND_STORAGE_KEY);
    const choice = TASK_SOUND_CHOICES.find((item) => item === saved && item !== "off") ?? "classic";
    cachedTaskSound = choice;
    return choice;
  } catch {
    return "classic";
  }
}

export function setTaskSound(choice: TaskSoundChoice): void {
  cachedTaskSound = choice;
  try {
    window.localStorage.setItem(COMPLETION_SOUND_STORAGE_KEY, String(choice !== "off"));
    window.localStorage.setItem(TASK_SOUND_STORAGE_KEY, choice);
    unsavedPreference = undefined;
  } catch {
    unsavedPreference = choice;
  }
}

function shouldPlayCompletionSound(event: AgentEvent, agents: NotificationAgent[]): boolean {
  if (event.type !== "turn-completed" || event.status !== "completed" || event.quiet || event.continues) return false;
  if (teammateTurnCompleted(event)) return false;
  return agents.some((agent) => agent.id === event.agentId && agent.notifications);
}

export function playCompletionSoundForAgentEvent(event: AgentEvent, agents: NotificationAgent[]): void {
  if (shouldPlayCompletionSound(event, agents)) playSoundChoice(readTaskSound());
}

export function playSoundChoice(choice: TaskSoundChoice): void {
  if (choice === "classic") void playClassicTone();
  else if (choice !== "off") play("success", { theme: choice, force: true });
}

let cuelumeUnlocked = false;
let cuelumeUnlocking = false;

export function unlockCompletionSound(): void {
  const choice = readTaskSound();
  const needsCuelume = choice !== "off" && choice !== "classic" && !cuelumeUnlocked && !cuelumeUnlocking;
  if (!needsCuelume && completionAudioContext?.state === "running") return;
  if (needsCuelume) {
    cuelumeUnlocking = true;
    void unlock().then(
      (unlocked) => {
        cuelumeUnlocking = false;
        cuelumeUnlocked = unlocked;
      },
      () => {
        cuelumeUnlocking = false;
        cuelumeUnlocked = false;
      },
    );
  }
  try {
    completionAudioContext ??= new AudioContext();
    if (completionAudioContext.state !== "running") void completionAudioContext.resume().catch(() => undefined);
  } catch {
    completionAudioContext = undefined;
  }
}

export async function appSoundContext(): Promise<AudioContext> {
  try {
    completionAudioContext ??= new AudioContext();
    if (completionAudioContext.state === "suspended") await completionAudioContext.resume();
    return completionAudioContext;
  } catch (error) {
    completionAudioContext = undefined;
    throw error;
  }
}

async function playClassicTone(): Promise<void> {
  if (!completionAudioContext) {
    await playCompletionTone().catch(() => undefined);
    return;
  }
  try {
    const context = await appSoundContext();

    const startedAt = context.currentTime;
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(420, startedAt);
    oscillator.frequency.exponentialRampToValueAtTime(160, startedAt + 0.18);
    gain.gain.setValueAtTime(0.0001, startedAt);
    gain.gain.exponentialRampToValueAtTime(0.16, startedAt + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, startedAt + COMPLETION_SOUND_DURATION_SECONDS);

    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.addEventListener(
      "ended",
      () => {
        oscillator.disconnect();
        gain.disconnect();
      },
      { once: true },
    );
    oscillator.start(startedAt);
    oscillator.stop(startedAt + COMPLETION_SOUND_DURATION_SECONDS);
  } catch {
    completionAudioContext = undefined;
  }
}
