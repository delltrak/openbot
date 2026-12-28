### Fixed

- A server export now finishes when the Shared folder or an agent's folder has a file with a name that
  ends in `.asar`, for example inside a packaged app. Before, the export stopped and asked you to close
  other programs.
- The import now also writes these files. Before, it skipped them and said that they were already
  there. Update OpenBot on both computers before you move a server that has such files.
