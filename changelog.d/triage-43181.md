### Fixed

- When OpenBot cannot summarize the older messages of a long channel, it now waits 1, 5 and then 15
  minutes before it tries again. Before, it sent the same request again at each turn. The log now
  also gives the error of the provider, with secrets masked.
