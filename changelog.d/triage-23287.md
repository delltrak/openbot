### Fixed

- When an agent moves to a backup model on another provider or account, its old session now stops,
  also when background helpers or commands still run in it. Before, the old session continued in the
  same task next to the new one, and a new message to the task reached only one of them. The backup
  gets a list of the background work that stopped, also in the agent's other tasks, and continues it.
  A teammate's request that the agent already answered does not run again.
- A model or provider change that you make in the app while background work runs in the agent's chat
  or tasks now waits until that work ends and the agent reads its result. Your messages continue on
  the current model until then. The chat header says so with "After background work", where you can
  keep the current model.
