### Fixed

- `/compact` now compacts the main chat of a Gemini agent when you are signed in. Before, the agent got it
  as a normal message, in some versions as `/compact/compact`, and nothing was compacted. While the agent
  works, `/compact` waits in the queue. As with Compact now, it stops a command that still runs in the
  background. On a server, the server must also be on the new version.
