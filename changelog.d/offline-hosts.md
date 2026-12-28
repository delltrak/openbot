### Added

- You can write to an agent or a channel of a joined server while that server is offline, in the desktop
  app and in the web client. The message shows "Will be sent when <server> is back" and goes out one
  time, in order, when the server is back. It stays after a restart of OpenBot. You can edit it or move it
  back to the message box before it is sent. A message that waited for more than 24 hours is not sent
  until you select "Send now".
- When you pair a phone, create an invite, or a member joins, OpenBot offers one time to keep this
  computer awake while it is plugged in. It changes nothing until you select "Keep awake".

### Changed

- When a joined server is offline, OpenBot now shows the probable reason, the last time that the server
  was online, and what you can do next.

### Fixed

- When the computer of a joined server goes to sleep or loses its network, OpenBot now says that the server
  is offline after some seconds. Before, it could show "A firewall, VPN or proxy can block it" for as long
  as the computer was away.
