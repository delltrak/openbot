### Fixed

- On Linux and macOS, an agent whose folder has read-only folders and many other files is now deleted in one
  step. Before, the delete could stop after it removed most of the files, and the agent stayed in the list. For
  an agent on a server, the server must also be on the new version.
- When the computer refuses to remove some files of an agent, the error now says that other files of the agent
  may already be gone.
