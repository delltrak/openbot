### Added

- You can now choose how long the chats of one agent can get. In the agent settings, under Advanced,
  set "Compact chats at" to a size from 100K to 1M tokens. When a chat reaches this size, its older
  turns are summed up, so the next turns use fewer tokens. "Same as provider" keeps the size from Server
  settings > Providers. It works for Claude, ChatGPT, OpenCode, Antigravity, Pi, Inception, DeepSeek and
  OpenRouter agents. On a joined server, the server must also be on the new version.
