### Fixed

- When a connected app, such as Google Calendar, asks for several approvals one after the other, a late second
  click no longer answers the next card. A new question card, also in the Dynamic Island and the browser
  extension, ignores mouse clicks for its first half second.
  Before, the click could select "Skip" or "Always allow this tool" on the next card.
- When you type an answer on an approval card of a connected app, "allow once" now selects "Allow once". Other
  text closes the card, approves nothing, and goes to the agent as your message. Before, the app got the text as
  an unknown choice and refused the action. In a channel or a routine, the card stays open instead. This also
  works for a joined server when the server is on the new version.
