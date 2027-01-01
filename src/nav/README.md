# Navigation

[Back to the component library](../../README.md)

To view the local preview, run `npm run dev` from the repository root and open
`http://127.0.0.1:5173/src/nav/preview.html`.

Copy `nav.html`, `nav.scss`, and `nav.js` into your project. Compile the SCSS
with Sass and include the JavaScript as a module.

At 1024px and above, dropdowns open on mouse hover or when their button is
activated with Enter or Space. They close when the pointer leaves the dropdown,
focus leaves its parent, or a pointer goes outside the navigation. Opening a
dropdown by click or keyboard closes any open siblings. Below 1024px, dropdowns
open by click or keyboard, and the menu is controlled by an accessible toggle.
Keep navigation and submenu IDs unique, and make each `aria-controls` value
match its target ID.

The script initializes the page's single `[data-nav]` navigation when loaded
as a module. The Sass `$nav-breakpoint` controls the CSS media queries and is
exposed as `--nav-breakpoint` for the JavaScript.

Compile its styles to `dist/nav/nav.css` with `npm run build:css`, and run its
browser test with `npm run test:nav`. To test an integrated page, replace the
example host and path below with your app's URL. The port-8080 example is for a
separate app, not this library's preview server:

```sh
COMPONENT_TEST_BASE_URL=http://localhost:8080 \
NAV_TEST_PATH=/navigation-preview/ \
npm run test:nav
```
