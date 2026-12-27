### Fixed

- Move a GitHub Copilot agent to its backup model for each used-up plan message from Copilot, such as
  "You've run out of your included AI credits". Before, the message failed and the ready backup was
  not used. On a joined server, the server must also have this version.
- Show an error from Copilot as an error, not as the agent's answer, when you add Copilot as a custom
  agent. A ready backup model then takes over.
