### Fixed

- OpenCode agents can make images again when you have a custom provider with the ID "openrouter" and an
  OpenCode version older than 2.5.1. Before, each image failed with "Invalid input: expected object,
  received string".
- When OpenBot installs OpenCode and cannot look up the newest version, it now installs OpenCode 2.6.7
  instead of 2.4.5.
