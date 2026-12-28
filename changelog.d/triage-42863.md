### Fixed

- On Linux with KDE Plasma (Wayland), agents no longer say that a password prompt is open when only KDE's wallet
  service runs in the background. The wallet service can still block an agent's clicks and typing in other apps.
  The agent now says so, asks you to look at the screen, and asks you to do the step yourself. When a KDE
  password prompt is open, the agent now finds it also when another KDE service is named as the cause. The
  computer that the agent controls must be on the new version.
