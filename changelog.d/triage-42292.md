### Fixed

- Try a routine run again when its agent does not open its saved chat in time, for example with Cursor.
  The run waits 5, 15 and then 30 minutes, as it does for a new chat. Before, the run failed after
  5 minutes and its work was not done.
