### Changed

- The desktop app now installs updates automatically while you are away from the computer. It waits
  until nobody uses the computer for 10 minutes and nothing is open that you can lose: a draft, a
  settings edit, a terminal, a call, a download, agent work, or a routine that starts soon. It does
  not install on battery power. Your earlier choice in Settings > Updates stays, and you can turn
  this off there at any time.
- After an automatic update, OpenBot starts again as it was: a hidden or minimized window stays
  hidden or minimized.
- Before an automatic install, OpenBot checks that the release is still available. It does not
  install a release that was stopped, that is less than 12 hours old, or that needs a password.

### Fixed

- When an automatic update fails or you cancel it, OpenBot does not try the same version again by
  itself. You can still install it from the update notice.
- When OpenBot closes for an update and the installer does not start, OpenBot now opens again on the
  same version.
- A change of the update settings now shows immediately in all open OpenBot windows.
