# YES intro video asset

The intro is served locally from `/videos/yes-intro.mp4`, copied from the provided `vid.mp4` without modification. The video element is muted, inline, autoplaying, non-looping, and has no native controls.

Recommended delivery format for future replacements:

- MP4 container with H.264 video (`yuv420p`) for broad mobile and desktop support.
- 3840×2160 source resolution when available; the player uses `object-fit: cover` so it also works on portrait screens without black bars.
- 16:9 aspect ratio for a cinematic master, with the important subject kept near the center-safe area for mobile crops.
- AAC audio is acceptable, though playback remains muted to satisfy autoplay policies.
- Keep the local asset compressed enough for quick mobile preload; avoid third-party URLs so the intro remains reliable offline and in production.
