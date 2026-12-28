### Fixed

- On Linux, when you install OpenBot with Nix and Home Manager manages your SSH config, agents can use
  SSH and Git over SSH again. Before, each command stopped with "Bad owner or permissions". When you
  change the SSH config with Home Manager, quit OpenBot and open it again to use the new config.
