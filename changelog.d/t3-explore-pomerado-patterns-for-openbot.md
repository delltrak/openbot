### Changed

- OpenBot's browser `select_option` tool now matches folded text, common units, and duplicate
  identical options on native selects, and supports custom ARIA combobox and listbox dropdowns.
  For an agent on a server, the server must also be on the new version.
- Browser scripts (`run_script`) now support `fillDate`, write commit marks (`declareCommits`,
  `enteringCommit`, `notCommitted`, `confirmCommit`), `saveAndReadBack`, and `possibleCommit`
  status reporting so agents read back site state before retrying a timed-out write. For an agent
  on a server, the server must also be on the new version.

### Fixed

- Automatic cookie banner dismissal now covers TrustArc and Klaro banners and refuses to click
  controls that submit a form. For an agent on a server, the server must also be on the new
  version.
