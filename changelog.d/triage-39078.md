### Fixed

- When the connection test of an MCP app passes but a ChatGPT chat does not have the tools of the app,
  the agent now tells you so, and says if they come with your next message. Before, the agent got only
  "ready", continued to look for the tools, and could go around OpenBot to use the app. A server must
  be on the new version.
