### Fixed

- When you change the model of an agent that still works in a channel, the chat header now says that
  the new model starts after the agent's other work. Before, it showed the new model as if the change
  was complete. "Keep" in the same place cancels the change.
- While such a change waits, OpenBot no longer says that the messages wait for the usage limit of
  the old model. The "Message on hold" card no longer asks for a model that you already selected.
- A model that you select on the "Message on hold" card is now saved while the agent does other
  work, and starts when that work ends. Before, some models gave an error. On a joined server, the
  server must also be on this version.
