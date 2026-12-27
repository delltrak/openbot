### Fixed

- Show an error when an email did not move to another folder, the archive or Trash. Before, OpenBot and
  its agents could say that the email moved while it stayed in its folder, for example in Spam. The
  "Archived" message with Undo now closes when the move fails.
- Move an email that arrived a moment ago on the first try. Before, the move could do nothing.
