### Fixed

- A routine or workflow run of a ChatGPT agent no longer loses the tools of a connected app (MCP server), such as Gmail, Composio or Notion, when the app does not answer for a short time at the start of the run. OpenBot now connects the app again before the run starts, for up to 30 seconds. Before, the run said that the tools were not available, while the same tools worked in the chat. When an app stays down, later runs try it only once more and then start without it. On a joined server, the server must also be on the new version.
- When you stop a workflow or a routine flow while one of its agent steps still starts, the step now stops. Before, it showed as stopped, but the agent still did the work.
