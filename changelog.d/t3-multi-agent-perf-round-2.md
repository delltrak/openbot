### Changed

- Keep desktop memory pressure checks active for the built-in browser and cap total open browser
  tabs across agents at 50 while protecting person-opened, kept, typed-text, and running-agent
  tabs.
- Virtualize long side threads, batch runtime snapshot database reads, reduce streaming text and
  resize work, and remove idle GPU layer hints without changing the interface.
