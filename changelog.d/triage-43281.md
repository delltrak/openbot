### Fixed

- Workflows: when an agent builds a workflow that you start by hand and puts a placeholder such as
  `{{text}}` in a step, OpenBot now tells the agent to remove it and where the step gets the input of
  the run. Before, the advice was to add an answer field, which OpenBot then refused.
