### Fixed

- When a local script wakes an agent that waits in a side thread, the status of the run shows in that thread. Before,
  each run added lines to the main chat.
- An agent that has nothing to report after such a run can now end it without a message.
- A routine message in a side thread shows how its run ended. Before, it always showed "Queued" on desktop.
