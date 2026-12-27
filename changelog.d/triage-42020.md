### Fixed

- Show when a linked agent of a routine did not start. When an agent in the chain ended without a
  report, the agents after it did not start, but the routine's history and the agent's own check
  showed only success. Now the history names the agent that did not start and the reason, and an
  agent that checks the routine gets the same information. On a joined server, the server must also
  have this version.
