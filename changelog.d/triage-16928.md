### Fixed

- A custom agent that runs Antigravity now moves to its backup model when its Google quota is used up.
  Before, the quota message showed as the agent's reply and the backup model did not start. With no
  backup model, your message now waits until the quota resets, and you can send it to another model.
