### Fixed

- When a MiniMax M3 model on an OpenCode agent wrote its tool call as text, the raw call showed as the answer or as the
  report of a routine, and the run showed as successful. The run now fails with a message that tells you to try again or
  choose another model, and a routine run with nothing to report ends quietly. When the agent runs on a server, the
  server must also be on the new version.
