# Tabs

[Back to the component library](../../README.md)

To view the local preview, run `npm run dev` from the repository root and open
`http://127.0.0.1:5173/src/tabs/preview.html`.

Copy `tabs.html`, `tabs.scss`, and `tabs.js` into your project. Compile the SCSS
with Sass and include the JavaScript as a module. The component uses standard
tab, tablist, and tabpanel ARIA roles.

Tabs activate when clicked or when keyboard navigation moves focus. Use the
Left and Right Arrow keys in the horizontal layout. When the tab list no longer
fits its container, it becomes a collapsible list controlled by a button
labeled with the current tab; use Up and Down Arrow keys in that vertical
layout. Home and End move to the first and last tab. Selecting a tab closes the
list, and Escape closes it without changing the selection.

Keep each tab, panel, and tablist ID unique, and make
`aria-controls`/`aria-labelledby` reference matching IDs.

Compile its styles to `dist/tabs/tabs.css` with `npm run build:css`, and run
its browser test with `npm run test:tabs`. To test an integrated page, replace
the example host and path below with your app's URL. The port-8080 example is
for a separate app, not this library's preview server:

```sh
COMPONENT_TEST_BASE_URL=http://localhost:8080 \
TABS_TEST_PATH=/tabs-preview/ \
npm run test:tabs
```
