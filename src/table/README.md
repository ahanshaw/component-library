# Table

[Back to the component library](../../README.md)

Copy `table.html`, `table.scss`, and `table.js` into your project. Compile the
SCSS with Sass and include the JavaScript as a module.

The table scrolls horizontally when it exceeds its container. Its named scroll
region becomes keyboard-focusable only while it overflows, and updates when its
size changes. Set the region's `aria-labelledby` to the table caption's unique
ID so the region and table share a descriptive name. `initTables(container)`
initializes dynamically added tables.

Compile its styles to `dist/table/table.css` with `npm run build:css`, and run
its browser test with `npm run test:table`. To test an integrated page:

```sh
COMPONENT_TEST_BASE_URL=http://localhost:8080 \
TABLE_TEST_PATH=/table-preview/ \
npm run test:table
```
