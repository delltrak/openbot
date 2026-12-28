### Fixed

- When OpenBot starts with a side thread open, it no longer reads the messages of the agent's main
  chat again and again. Before, this used a lot of memory and processor time until you opened the
  main chat.
