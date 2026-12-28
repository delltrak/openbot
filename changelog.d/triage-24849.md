### Fixed

- You can now sign in to an MCP app whose sign-in server accepts the client secret of your sign-in app
  only in the request body. Before, the sign-in stopped with "The sign-in server did not accept the
  sign-in app of this server", also when the client ID and the client secret were correct. A joined
  server must also be on the new version.
