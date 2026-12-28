### Fixed

- Reduced desktop graphics card, processor, and memory load when many agents work at the same time
  or while the window sits idle. Before, several background animations kept running while the window
  was unfocused or off-screen, hidden agent browser tabs captured frames without a shared limit,
  streamed updates from multiple agents did not merge in one frame, and secret checks repeatedly
  queried the database and recompiled patterns during streaming.
