### Fixed

- When a long Pi, OpenRouter, DeepSeek or Inception chat goes over the limit of its model while the
  agent works, and the chat cannot be summarized, the agent now continues in the same chat and answers
  you in more cases. Before, it could stop after some steps, and the chat showed only that it "did some
  steps but did not answer". On a server, this needs the new version on the server.
