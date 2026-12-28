### Fixed

- When a routine starts a background task, the agent now continues the routine when the task is done. Before, the
  result went to the agent's main chat, where the agent did not have the instructions of the routine, so work in
  several steps could stop after the first step.
