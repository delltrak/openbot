### Fixed

- On Linux with KDE Plasma (Wayland), agents no longer say that a password prompt is open when only KDE's
  password helper runs in the background. The helper can still block an agent's clicks and typing in other apps.
  The agent now says so, asks you to look at the screen, and asks you to do the step yourself. The computer
  that the agent controls must be on the new version.
