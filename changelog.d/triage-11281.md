### Fixed

- When you delete an agent, its shared tables no longer stay locked. Ask any other agent to remove or
  change such a table, and it can do it. Before, each agent refused because the table belonged to the
  deleted agent. A table of an agent that still exists stays protected, and you can still delete each
  table in agent settings, Tables.
