### Fixed

- A webhook routine no longer lets you give its signing secret to the agent while a new secret is on
  the screen. Before, giving it made another secret, so the secret that you had just copied stopped
  working and each signed request got an error. The button now shows again after you press Done. To
  give the agent the same secret that you copy, give it to the agent first, then regenerate it.
