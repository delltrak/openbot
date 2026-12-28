### Fixed

- When an agent uses Computer Use on Windows to do several clicks or key presses in an app that is not in front, it now
  brings the app to the front first when the steps need longer waits. Before, the work could stop after the first step,
  and the agent then did the other steps slowly, one at a time. If the steps still stop, the agent now knows which
  steps are done and sends only the others. For your own computer that you share with a server, update both OpenBot on
  that computer and the server.
