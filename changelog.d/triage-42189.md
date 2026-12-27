### Fixed

- Keep a browser tab open when it holds text that you or an agent did not send. When a page replaced an ad or other
  embedded content, OpenBot could miss the text and close the idle tab. An agent's browser action could also fail
  with "Cannot read properties of null" on such a page.
