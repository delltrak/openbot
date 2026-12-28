### Fixed

- When one agent asks another agent for work and the other agent only answers "I'll publish the image now", it now gets
  one more turn to do the work. Before, OpenBot knew only some verbs, such as "check" and "fix", so other promises went
  back as the result with nothing done. This works in English, Portuguese and Spanish. On a joined server, the
  server must also be on the new version.
