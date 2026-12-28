### Fixed

- In a channel, Stop and Cancel now also end work that the agent started itself, for example after a
  background command ended. Before, this work could go on for hours with no way to stop it, and new
  messages and a change of the agent's provider waited behind it. On a joined server, the server must
  also be on the new version.
