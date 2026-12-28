### Fixed

- When you switch off a local app while a ChatGPT agent works, its process now stops about 1 minute after the
  agent finishes. Before, it could stay in memory until your next message. If the agent left a command running
  in the background, the command keeps running and the app stops after it ends.
