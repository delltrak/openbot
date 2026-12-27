### Fixed

- Stop the database from keeping a second copy of old Grok, Gemini, OpenCode, Pi and custom agent chats. After
  a provider session ends, OpenBot now deletes this copy when nothing reads it, so new data uses the space
  again. Your messages stay. The full output of old tool calls in that copy goes. The database file itself does
  not get smaller.
