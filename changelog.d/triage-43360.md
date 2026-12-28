### Fixed

- A ChatGPT agent no longer stops its task when the model cannot read a sound after the agent did some
  of the work, for example in a review of a video or an MP3 file. OpenBot now continues the task one
  time in a new Codex session, with the steps that are done. It tells the agent that a sound was
  refused, so the agent can convert the sound, or finish the rest and say what it did not check. When
  the agent runs on a server, the server must also be on the new version.
