### Fixed

- A routine of a ChatGPT agent no longer fails on every run with "no archived rollout found for
  thread id" when Codex cannot restore its earlier session. The next run starts a new session in the
  same thread and continues from the saved messages. On a server, the fix works after the server
  updates.
