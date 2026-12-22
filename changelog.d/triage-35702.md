### Fixed

- An agent now knows when a task that it starts must wait, and it can tell you why. By default, an
  agent runs 4 threads at the same time. Before, OpenBot told the agent that each new task runs, so
  tasks could wait for a long time with no sign in the chat. A joined server needs this version too.
