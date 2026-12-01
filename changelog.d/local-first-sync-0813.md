### Changed

- Sync the local-first fork with the current OpenBot main branch. Keep private network sign-in, local Signal, disabled cloud analytics, and the simple startup screen. Keep the existing Android tools and reconcile their context counts with the updated upstream catalog.
- Back up the local host state before this upgrade. The database migration prevents older builds from opening the upgraded data. To restore the old build, restore its matching saved state too.
- **Open the iPhone app once after the host upgrade** to renew its reply notification setup. This host update does not install a new iPhone app.
