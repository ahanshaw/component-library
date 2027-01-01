# Table

[Back to the component library](../../README.md)

To view the local preview, run `npm run dev` from the repository root and open
`http://127.0.0.1:5173/src/table/preview.html`.

Copy `table.html`, `table.scss`, and `table.js` into your project. Compile the
SCSS with Sass and include the JavaScript as a module.

The table scrolls horizontally when it exceeds its container. Its named scroll
region becomes keyboard-focusable only while it overflows, and updates when its
size changes. Set the region's `aria-labelledby` to the table caption's unique
ID so the region and table share a descriptive name. `initTables(container)`
initializes dynamically added tables.

Compile its styles to `dist/table/table.css` with `npm run build:css`, and run
its browser test with `npm run test:table`. To test an integrated page, replace
the example host and path below with your app's URL. The port-8080 example is
for a separate app, not this library's preview server:

```sh
COMPONENT_TEST_BASE_URL=http://localhost:8080 \
TABLE_TEST_PATH=/table-preview/ \
npm run test:table
```
