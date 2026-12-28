### Fixed

- Threads and routines of one agent that use different accounts now work at the same time. Before, a thread on
  another account waited until all other work of the agent ended, also below the limit for parallel threads, and
  newer messages could start first. On a joined server, the server must also be on the new version.
