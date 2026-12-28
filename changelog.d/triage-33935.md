### Fixed

- A webhook routine now accepts the sender's secret when the sender leaves out the `=` at the end of the secret, or adds it to a secret with `-` or `_`. Before, OpenBot saved the secret but refused each request with error 401. On a server, install this version on the server too.
