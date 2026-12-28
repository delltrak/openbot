### Fixed

- Stop repeated confirmations and a false "The agent stopped before the request was done" line when the
  agent looks up a routine that is already active. Before, the automatic check after a reply could not read
  the list of routines, so it asked for the same proof again. When you use a server, the server must also
  have this version.
