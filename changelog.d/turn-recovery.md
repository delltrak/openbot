### Added

- When a model reaches its usage limit and no other provider is ready, the card in the chat opens the
  provider settings. After you sign in, OpenBot sends your message to the new provider for you.
- The queue shows that a message waits for a usage limit and when it goes out. Select "Other options" to
  send it to another model now.
- When a provider sends nothing for two minutes, the chat shows "No answer yet" with Retry and Stop.
  Retry stops the reply and sends the same message again one time. It is not offered when the agent may
  have already done some work. On a joined server, the server must also be on the new version.

### Fixed

- A message is no longer lost when the free OpenCode models reach their limit. It now waits in the queue
  until the limit resets, and the chat shows the reset time.
- A message is no longer lost when a provider refuses its sign-in. It now waits in the queue and goes out
  after you sign in. If it cannot wait, the chat lets you send it to another provider.
- A reply that a silent provider never started now runs again one time. Before, it ended with an error.
