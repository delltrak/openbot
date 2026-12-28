### Changed

- Get the signing secret of a webhook routine with the "New secret" button, in the chat card, the
  routine settings and the workflow trigger. The new secret has a Copy button and a note about which
  text is the key. Before, an icon without text made the secret. To give the secret to the agent or
  use the secret of the sender, open the menu next to the button.
- The Routines panel tells a member of a server that only the owner or an admin sees webhook routines.

### Fixed

- When an agent makes a webhook routine in a side thread, the thread now shows the card with the
  endpoint and the buttons for the signing secret. Before, the thread showed only the name of the
  routine, so there was no place to make the secret.
- The web client now shows the webhook routine card in the chat, as the desktop app does.
- The Routines panel of an agent on a server now shows its webhook routines when you open the panel
  before the connection to the server is ready. Before, the panel could stay at "No routines yet."
