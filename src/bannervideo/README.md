# Banner Video

[Back to the component library](../../README.md)

Copy `bannervideo.html`, `bannervideo.scss`, and `bannervideo.js` into your
project, along with the `media/` assets. The example markup references
`media/otter-image.jpg` and `media/otter-video.mp4`; update those paths if you
place the assets elsewhere. Compile the SCSS with Sass and include the
JavaScript as a module.

The banner uses the image as its initial fallback and loads a muted, looping
video. It skips video loading when `prefers-reduced-motion: reduce` is enabled.
The play/pause button appears after playback starts. If initial autoplay is
blocked, the fallback image remains visible; failed playback attempts emit a
`banner-video-blocked` event without changing the button state. The styles use
`--color-white`,
`--color-black`, and `--color-focus`; define these tokens or replace them with
your project's color values.

`initBannerVideo(container)` initializes dynamically added banners. The
component dispatches bubbling `banner-video-ready`, `banner-video-skipped`,
`banner-video-blocked`, and `banner-video-toggle` events. The blocked event
includes `{ error, video }` in `event.detail`; the toggle event includes
`{ playing, video }`.

Compile its styles to `dist/bannervideo/bannervideo.css` with
`npm run build:css`, and run its browser test with
`npm run test:videobanner`. To test an integrated page:

```sh
COMPONENT_TEST_BASE_URL=http://localhost:8080 \
BANNERVIDEO_TEST_PATH=/banner-video-preview/ \
npm run test:videobanner
```
