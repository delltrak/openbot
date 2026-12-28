### Fixed

- An OpenCode agent on a custom endpoint, such as a Qwen endpoint, no longer fails with
  "max_completion_tokens must be greater than thinking_budget" when no Max output is saved for the
  model. OpenBot sends the request again without the output limit, and the reply arrives. If you saved
  a Max output that is too small, OpenBot keeps it, and the chat now tells you what to change. On a
  joined server, the server must also be on the new version.
