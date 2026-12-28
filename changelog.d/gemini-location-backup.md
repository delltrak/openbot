### Fixed

- When Google does not let Gemini work from the network location of the computer that runs an agent,
  the agent now moves to its next backup model, and the chat says why. Before, each message failed,
  also with a backup model ready. On a joined server, the server must also be on the new version.
