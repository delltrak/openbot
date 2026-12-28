### Fixed

- Agents now get the data of an app tool that answers with a short status text and puts its data in a
  separate structured part. Before, a Gemini agent got only the text, for example "Operation completed
  successfully". A Gemini agent can still miss this data when it calls an app directly that has no
  sign-in in OpenBot. If the agent runs on a server, the server must also be on the new version.
