### Fixed

- Stop a WhatsApp agent from mixing up your own message with an older OpenBot message. When you wrote
  to a contact by hand after OpenBot did, the agent took the contact's next message as a reply to
  OpenBot's message. Now it reads that message with your message as the newest one. When the contact
  uses Reply on OpenBot's message, the agent still knows which message it is. On a joined server, the
  server must also have this version.
