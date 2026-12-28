### Fixed

- When an MCP server that runs as a command on the computer stops, a ChatGPT (Codex) agent now connects
  to it again by itself, and the next tool call works. Before, each later call in that chat failed with
  "Transport closed", also after a passed connection test. On a joined server, the server must also be on
  the new version.
