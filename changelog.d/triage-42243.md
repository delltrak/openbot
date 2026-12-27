### Fixed

- Keep a server signed in when you give it to a person who has a profile picture. Before, the server
  signed out and went offline during the change of owner. The server must be on this version before the
  new owner accepts it. If a server already signed out this way, the new owner must sign in on it again
  with `sudo openbot login`.
