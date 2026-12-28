### Fixed

- On some Windows computers, an agent could not attach a file to its reply or upload it in the browser,
  because OpenBot said that the file changed when it did not. OpenBot now opens the file a second time
  to confirm that it is the same file, and then attaches it.
