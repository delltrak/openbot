### Fixed

- When an agent cannot close a wait, OpenBot now tells it why: the wait belongs to another agent, or no
  open wait has that ID. Before, the agent was told that the wait was closed while the wait was still open,
  so a finished wait could stay in the chat.
