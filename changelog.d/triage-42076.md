### Fixed

- Keep each Claude and ChatGPT account in the usage list when its usage cannot be read. Before, an added
  account could go away from an agent's usage answer, and the usage panel said "No limit reported" for it.
- Read the Claude and ChatGPT usage again after the computer wakes and is online. Before, a read that failed
  at the wake stopped the next reads for 5 minutes or more, also when you selected Refresh usage. On a joined
  server, the server must also have this version (#42076).
