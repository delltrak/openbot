### Fixed

- When an agent stops a teammate, OpenBot now also cancels the agent's requests that wait in a
  separate thread of that teammate. Before, these requests stayed and could start later, for example
  after a usage limit ended. On a joined server, the server must also have the new version.
