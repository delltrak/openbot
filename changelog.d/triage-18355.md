### Fixed

- Import an agent in a server transfer, or in a copy to another server, when one of its skills has
  more than 1,000 files or is larger than 50 MB. The agent now comes in without that skill, and a
  warning names the skill and the limit. Before, the whole agent was not imported, and the message
  did not name the skill. The server that receives the agent must also be on the new version.
