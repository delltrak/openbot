### Changed

- OpenBot now hides the password of a Vault login in chats, logs and exports only after it fills that
  login, until OpenBot stops. The checks before you publish an agent or a game still look for the
  passwords of all saved logins. API keys and card numbers are hidden as before.

### Fixed

- Ordinary words, numbers, dates and prices no longer show as `[redacted]` because they are the same as
  the password of a login that OpenBot has not used, such as one of many imported logins. On a joined
  server, update the server too.
- Ordinary text no longer shows as `[redacted]` because a saved password or API key has only 1 to 3
  characters. OpenBot now hides only saved values of 4 characters or more.
- A price, a year or an order number no longer shows as `[redacted]` because it is the same as a saved
  PIN or password of 4 to 7 digits. OpenBot now hides such a value only next to a word such as "PIN" or
  "password". The checks before you publish an agent or a game still look for it everywhere.
- An agent gets the full result of a tool when a number in it is the same as a saved key. Before, OpenBot
  could hide the whole result.
