### Fixed

- In a Telegram group with topics, the bot no longer answers messages between people. Before, after one
  answer in a topic, it answered every later message in that topic. Now it answers there only when you
  mention it, reply to it, or reply to a message that was for it, as in other groups. The agent still
  sees the other messages of the topic as context. If the agent runs on a server, the server must also
  be on the new version.
