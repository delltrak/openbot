### Fixed

- When an agent stops the work of a teammate, the teammate now goes idle and stays idle, unless other work
  waits. Before, a stop notice started a new turn, so the teammate showed "working" again, and each new stop
  started one more turn. The teammate now reads who stopped it and why with its next message.
