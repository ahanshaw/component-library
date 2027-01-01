# Tabs

[Back to the component library](../../README.md)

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
its browser test with `npm run test:tabs`. To test an integrated page:

```sh
COMPONENT_TEST_BASE_URL=http://localhost:8080 \
TABS_TEST_PATH=/tabs-preview/ \
npm run test:tabs
```
