### Fixed

- A ChatGPT agent whose Codex uses another model server now continues by itself when that server says
  that the chat is too long. OpenBot starts a new session with the recent chat history and sends the
  message again. Before, each later message and each task report failed with the same error. On a
  joined server, the server must also be on the new version.
