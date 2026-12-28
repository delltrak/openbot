### Fixed

- On Windows, an MCP server that starts with `npx` now works when Node.js was installed or changed while
  OpenBot was open. Before, the test failed with `"node" is not recognized` until a restart of OpenBot. A
  server on Windows must also be on the new version.
