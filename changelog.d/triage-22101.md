### Fixed

- The Claude provider now says that a Claude sign-in needs a Claude plan that includes Claude Code.
  The "API key" part of the Claude settings now says that an Anthropic API key works without a Claude
  plan. In the first setup, the Claude menu next to "Connect" now also has "API key" when the server can
  use a Claude key.
  Before, an account without such a plan stayed on "Connecting" for 10 minutes, because Claude showed
  a plan page and did not return to OpenBot. Then OpenBot showed only "OpenBot could not connect
  Claude. Try again."
