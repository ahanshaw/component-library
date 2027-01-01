# Tooltip

[Back to the component library](../../README.md)

To view the local preview, run `npm run dev` from the repository root and open
`http://127.0.0.1:5173/src/tooltip/preview.html`.

Copy `tooltip.html`, `tooltip.scss`, and `tooltip.js` into your project.
Compile the SCSS with Sass and include the JavaScript as a module.

The tooltip appears while its trigger is hovered or focused; on touch devices,
tap the trigger to toggle it and tap outside to dismiss it. It can also be
dismissed with Escape and adjusts its placement to stay within the viewport.
Keep its ID unique and make the trigger's `aria-describedby` reference it.
`initTooltips(container)` initializes dynamically added tooltips.

Compile its styles to `dist/tooltip/tooltip.css` with `npm run build:css`, and
run its browser test with `npm run test:tooltip`. To test an integrated page,
replace the example host and path below with your app's URL. The port-8080
example is for a separate app, not this library's preview server:

```sh
COMPONENT_TEST_BASE_URL=http://localhost:8080 \
TOOLTIP_TEST_PATH=/tooltip-preview/ \
npm run test:tooltip
```
