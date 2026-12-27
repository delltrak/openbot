### Fixed

- Usage now counts the tokens and the cost of OpenCode subagents under the model that did the work. Before, it left out their tokens and added their cost to the model of the main chat, only after your next message. Usage now also counts the reply that OpenCode writes by itself when a subagent finishes. If your agents run on a server, the server must also have this version.
