# Tooltip

[Back to the component library](../../README.md)

Copy `tooltip.html`, `tooltip.scss`, and `tooltip.js` into your project.
Compile the SCSS with Sass and include the JavaScript as a module.

The tooltip appears while its trigger is hovered or focused; on touch devices,
tap the trigger to toggle it and tap outside to dismiss it. It can also be
dismissed with Escape and adjusts its placement to stay within the viewport.
Keep its ID unique and make the trigger's `aria-describedby` reference it.
`initTooltips(container)` initializes dynamically added tooltips.

Compile its styles to `dist/tooltip/tooltip.css` with `npm run build:css`, and
run its browser test with `npm run test:tooltip`. To test an integrated page:

```sh
COMPONENT_TEST_BASE_URL=http://localhost:8080 \
TOOLTIP_TEST_PATH=/tooltip-preview/ \
npm run test:tooltip
```
