### Fixed

- A Claude agent in a channel no longer posts its result a second time when it must first wait for
  another member's answer or result. Before, Claude Code asked the agent for a visible answer after
  OpenBot told it to wait with no text, so the agent wrote its result again in an extra turn.
