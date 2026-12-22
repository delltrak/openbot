### Fixed

- Dictation with the Whisper large-v3 turbo model no longer adds words that you did not say, such as
  "Thank you." or "Dzięki za oglądanie!", after a long pause in one recording. Before, each pause of
  about a minute or more could add such a phrase to the message. Update the server too, when you
  dictate in the web app on a joined server.
