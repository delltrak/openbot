### Fixed

- Gemini: when your quota is used up, an agent with backup models now stays on its backup longer. Before, Google's
  "Quota pool exhausted" message counted as a short limit, so the agent went back to Gemini after about 10 minutes
  and failed again. With "Ask before switching" on, work that already started now continues on the backup model. If
  the agent runs on a server, the server must also be on the new version.
