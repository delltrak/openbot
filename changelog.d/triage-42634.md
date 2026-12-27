### Fixed

- When an agent sends too many files to GitHub in one step, it now learns that the upload is too large
  and that it must split the files. Before, it saw only a connection error and could not tell why.
