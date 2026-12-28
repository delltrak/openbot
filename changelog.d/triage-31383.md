### Fixed

- Claude agents keep the working tools of a web MCP server when one of its tools has a format that Claude
  does not accept. OpenBot leaves out only that tool, and a notice names it. Before, the server could
  show as ready while the agent had none of its tools (#31383). On a joined server, the server must also
  be on the new version.
