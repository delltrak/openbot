### Fixed

- An agent on an Ollama model that cannot think answers again when the model has efforts saved in
  its provider settings. Before, each message failed with "does not support thinking", because
  OpenBot sent the saved effort to the model. OpenBot now asks the Ollama server about these models
  too, on OpenCode and on Pi, and sends no effort to a model that cannot think. When the agent runs
  on a server, the server must also be on the new version.
