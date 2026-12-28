### Added

- Local scripts can fetch a ready-made PNG image of each agent's avatar from
  `GET /v1/agents/:agentId/avatar` and `openbot-cli agent avatar`, with optional `?size=32..512`
  (default `256`), `?state=idle|ready|queued|working|needs-person`, and `?frames=1..16` for a
  horizontal animated sprite sheet with `X-Avatar-Frames`, `X-Avatar-Fps`, `ETag`, and
  `If-None-Match`. It renders generated plush and flat avatars and uploaded images as PNG.
  `GET /v1/agents` and `openbot-cli list --json` now include `avatarVersion` so scripts know when an
  avatar changes.
