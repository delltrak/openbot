### Added

- You can now send a message to a GitHub Copilot agent while it works, and it reads the message at once.
  A command that runs moves to the background. Before, the message waited until the agent finished.
  This needs a Copilot version that supports it, such as 1.0.129.

### Fixed

- The text of GitHub Copilot subagents is no longer mixed into the reply of your agent. Each subagent
  now has its own card with its task, steps and result.
- A GitHub Copilot agent that starts a server or a subagent in the background now finishes its reply at
  once. You can chat with it while the work runs, and you can stop the work. Before, the agent showed
  "working" until the work ended, or the message failed after 5 minutes of silence.
- When the reply of a GitHub Copilot agent fails, its background subagents continue and you still get
  their results.
- When you decline an action, a GitHub Copilot agent now continues with the rest of the task. Before, it
  stopped and answered "Info: Operation cancelled by user".
- GitHub Copilot approvals and steps now show which app a tool belongs to, and file searches show as
  searches.
- A GitHub Copilot chat whose session was lost or locked now works again with the next message.
