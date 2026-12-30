### Changed

- A workflow that starts on a new email, a webhook or a chat message now handles each event. When a
  run is still open, the next event waits in line, and you see it under "Waiting" in "Runs". Before,
  the workflow dropped that event and showed nothing. When the workflow also has a GitHub trigger, up
  to 10 of these events run at the same time. GitHub events and schedules start as before. On a
  server, this needs the new version on the server.
- **Select "Skip the new event" again in the run settings of each workflow that must drop events while a run is open.**
