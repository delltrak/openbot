### Fixed

- An agent now gets the browser screenshot when a page has not drawn yet, for example when a sign-in
  page or its popup goes to the next page. OpenBot takes the picture again for up to 3 seconds. Before,
  the screenshot failed at once with "UnknownVizError". On a joined server, the server must also be on
  this version.
