### Fixed

- A message to a custom agent that runs Hermes Agent with a command other than `hermes`, for example
  `hermes-acp`, now waits and starts when the agent is free after its process stopped during a turn.
  Before, each message failed with "Internal error: session_busy". For an agent on a joined server,
  the server must also be on the new version.
- When an ACP agent, such as Hermes Agent, is still busy with a stopped turn and OpenBot cannot read
  the chat history from it, the next message now gets its answer when the agent is free. Before, the
  message could wait 5 minutes and then show "ended the turn with no answer". For an agent on a
  joined server, the server must also be on the new version.
