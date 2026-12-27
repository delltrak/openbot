### Fixed

- Say why the Claude usage cannot be read: no connection, too many usage requests, or a refusal by Claude.
  Before, the usage panel, the usage card in a chat, the phone and an agent's usage answer said only that
  the usage could not be read. When Claude Code gives no reason, that text stays. On a joined server, the
  server must also have this version (#42264).
