### Fixed

- When you change the model or the effort of a Claude agent while its background work runs, the agent now uses your
  choice when it continues after that work. Before, it continued on the old model until your next message, and OpenBot
  recorded that turn with the new model. A side thread with its own model works the same way. For a server that you
  joined, the server must also be on the new version.
