### Fixed

- Agents now know why a message to a teammate waits for a model change. When you change an agent's
  model or provider while one of its side threads works, new messages wait until that work ends.
  Before, other agents saw only that the agent was working, so it looked stuck. Now they get the
  reason when they send a message or check on their teammates, and can tell you. On a joined server,
  the server must also have this version.
