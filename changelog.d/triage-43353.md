### Fixed

- When the service of a DeepSeek, Inception or OpenRouter agent, or of an agent on a custom endpoint
  that uses Pi, is busy or has an error, the chat now names the service and suggests another model.
  Before, it said only "The service is unavailable". For an agent on a server, the server must also be
  on the new version.
