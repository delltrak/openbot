### Changed

- Chat images, galleries, generated images, and Library thumbnails now load faster on desktop and in
  the web app. Generated images and card thumbnails use 768 px preview copies, gallery tiles lazy-load,
  offscreen web media waits until near the viewport, and Lightbox and Download actions jump ahead of
  queued background fetches.
- Joined-server WebRTC transfers now keep more concurrent previews inline, avoid temporary disk
  spooling for transfers up to 4 MiB, skip redundant base64 conversion on web downloads, and cancel
  aborted offscreen requests.

### Fixed

- Large non-JPEG/PNG chat pictures (such as animated WebP, GIF, or AVIF files over 8 MiB) now show as
  file cards with a Show button instead of decoding all at once when a conversation opens.
- Opening a single chat image or a deferred large picture in the image viewer now shows the loaded
  copy immediately and loads only the selected image when opened from a deferred card.
