### Fixed

- Stop an agent from trying to sign in again and again when the browser does not trust the
  certificate of the site. OpenBot told the agent to enter the saved password, but the page did not
  open and had no password field. Now the agent tells you about the certificate and stops. It still
  finishes the parts of your request that do not need that page. On a joined server, the server must
  also have this version.
