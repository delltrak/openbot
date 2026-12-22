### Fixed

- Gemini agents now get each result of OpenBot's tools, such as the browser and teammates, as a plain
  reply instead of a stream. Before, on some Windows computers a tool could fail with "request
  terminated without response" when the stream did not arrive. On a joined server, the server must also
  have this version.
