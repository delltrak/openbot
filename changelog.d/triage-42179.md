### Fixed

- When you leave a Claude account out of the pool, agents with background work now leave that account
  at once. The work that still runs there stops, and the agent continues the request on another
  account of the pool with a list of what stopped. Before, the agent stayed on the account until the
  work ended, and new messages used it too. On a server, this needs the new version on the server.
