# Copy-and-paste component library

Each component lives in one folder with its HTML, SCSS, JavaScript, preview,
and browser test. Copy the runtime files you need into your project; tests and
previews are development-only and are not loaded by the component.

## Accordion

The [accordion folder](./src/accordion/) contains everything related to this
component. For a WordPress project, use `accordion.html`, `accordion.scss`, and
`accordion.js`; `accordion.spec.js` is its browser test and `preview.html` is
only for this library's local preview. The component has no runtime
dependencies. Compile the SCSS with Sass before linking its generated CSS.

### Preview in the browser

Start the local dev server and open the URL it prints (usually
`http://localhost:5173/`). The index lists component previews; select one to
open its page. Preview pages live beside each component's source files, and
changes update in the browser:

```sh
npm install
npm run dev
```

When adding a component, create its `preview.html` beside its source and add a
link to the component list in `index.html`.
Shared index and preview-page styles live in [preview.scss](./styles/preview.scss);
component styles remain in each component's own SCSS file.

### Build CSS for another project

Compile all component Sass files with:

```sh
npm run build:css
```

The stylesheet is generated at `dist/accordion/accordion.css`. Link it in your
project:

```html
<link rel="stylesheet" href="./dist/accordion/accordion.css">

<!-- Paste the markup from accordion.html here. -->
<div class="accordion" data-accordion>
  <button
    class="accordion__trigger"
    type="button"
    aria-expanded="false"
    aria-controls="shipping-panel"
    data-accordion-trigger
  >
    <span>Shipping information</span>
    <span class="accordion__icon" aria-hidden="true"></span>
  </button>
  <div class="accordion__panel" id="shipping-panel" data-accordion-panel hidden>
    <p>Orders are usually delivered within three to five business days.</p>
  </div>
</div>

<script type="module" src="./accordion.js"></script>
```

The script initializes accordions on page load. For dynamically inserted
accordions, call `initAccordions(container)` once after adding the markup. When
duplicating the HTML, give each panel a unique `id` and update its trigger's
`aria-controls` to match.
The trigger works with keyboard activation, and the component dispatches an
`accordion-toggle` event with the current state in `event.detail.open`.

## Alert

The [alert folder](./src/alert/) contains the banner markup, styles, JavaScript,
preview, and Playwright test. Copy `alert.html`, `alert.scss`, and `alert.js`
into your project; compile the SCSS with Sass and include the JavaScript as a
module.

The banner uses `role="status"` for routine, non-interrupting announcements and
can be dismissed with its button. For dynamically inserted alerts that require
immediate attention, consider whether `role="alert"` is more appropriate.
Dismissal is remembered in `sessionStorage` for the current tab session. Give
each banner a unique, stable `data-alert-key`. `initAlerts(container)`
initializes banners added after the module has loaded. If the browser blocks
storage, the alert still dismisses for the current page and a warning is logged;
that dismissal cannot persist across reloads.

Compile its styles to `dist/alert/alert.css` with `npm run build:css`, and run
its browser test with `npm run test:alert`. To test an integrated page:

```sh
COMPONENT_TEST_BASE_URL=http://localhost:8080 \
ALERT_TEST_PATH=/alert-preview/ \
npm run test:alert
```

## Combobox

The [combobox folder](./src/combobox/) contains the select-only combobox markup,
styles, JavaScript, preview, and Playwright test. Copy `combobox.html`,
`combobox.scss`, and `combobox.js` into your project; compile the SCSS with Sass
and include the JavaScript as a module.

The button opens a listbox that supports arrow keys, Home/End, Enter/Space,
Escape, and typeahead. Selecting an option updates the hidden form input and
dispatches a `combobox-change` event with `value` and `label` in
`event.detail`. Keep the combobox, listbox, option, and label IDs unique and
make `aria-controls`, `aria-labelledby`, and `aria-activedescendant` reference
the matching elements. `initComboboxes(container)` initializes dynamically
added components.

Compile its styles to `dist/combobox/combobox.css` with `npm run build:css`, and
run its browser test with `npm run test:combobox`. To test an integrated page:

```sh
COMPONENT_TEST_BASE_URL=http://localhost:8080 \
COMBOBOX_TEST_PATH=/combobox-preview/ \
npm run test:combobox
```

## Navigation

The [nav folder](./src/nav/) contains the navigation markup, styles, JavaScript,
preview, and Playwright test. Copy `nav.html`, `nav.scss`, and `nav.js` into a
WordPress project; keep `nav.spec.js` for development testing and `preview.html`
for this library's preview.

At 1024px and above, dropdowns open on mouse hover or when their button is
activated with Enter or Space. They close when the pointer leaves the dropdown
or focus moves outside its parent. Below 1024px, dropdowns open only on click or
keyboard activation, and the menu is controlled by an accessible hamburger
button. Keep navigation and submenu IDs unique, and make each `aria-controls`
value match its target ID. The script initializes the page's single `[data-nav]`
navigation when loaded as a module. The Sass `$nav-breakpoint` controls the CSS
media queries and is exposed as `--nav-breakpoint` for the JavaScript.

Compile its styles to `dist/nav/nav.css` with `npm run build:css`, and run its
browser test with `npm run test:nav`. To point that test at a WordPress page:

```sh
COMPONENT_TEST_BASE_URL=http://localhost:8080 \
NAV_TEST_PATH=/navigation-preview/ \
npm run test:nav
```

## Dialog

The [dialog folder](./src/dialog/) contains the dialog markup, styles,
JavaScript, preview, and Playwright test. Copy `dialog.html`, `dialog.scss`,
and `dialog.js` into your project; compile the SCSS with Sass and include the
JavaScript as a module. It uses the native HTML `<dialog>` element for modal
behavior, focus handling, and Escape-key handling. The close buttons and
backdrop also close the dialog.

Keep the dialog ID unique and make its opener's `aria-controls` match it.
`initDialogs(container)` initializes dialogs added after the module has loaded.

Compile its styles to `dist/dialog/dialog.css` with `npm run build:css`, and run
its browser test with `npm run test:dialog`. To test an integrated page:

```sh
COMPONENT_TEST_BASE_URL=http://localhost:8080 \
DIALOG_TEST_PATH=/dialog-preview/ \
npm run test:dialog
```

## Jump Links

The [jump links folder](./src/jumplinks/) contains the in-page navigation
markup, styles, JavaScript, preview, and Playwright test. Copy
`jumplinks.html`, `jumplinks.scss`, and `jumplinks.js` into your project;
compile the SCSS with Sass and include the JavaScript as a module.

Update each link's fragment to match a unique section ID on your page, and give
the navigation an appropriate accessible label. When the links no longer fit
their container, they collapse behind a button. The button supports keyboard
activation; Escape closes the list, and choosing a link closes it while keeping
native in-page navigation and moving focus to the destination. Set each target's
ID to match its link fragment. `initJumpLinks(container)` initializes
dynamically added components. The links stick to the top of the viewport while
scrolling; keep their containing block tall enough to cover the page content.
The accordion closes when focus or a pointer moves outside it.

Compile its styles to `dist/jumplinks/jumplinks.css` with `npm run build:css`,
and run its browser test with `npm run test:jumplinks`. To test an integrated
page:

```sh
COMPONENT_TEST_BASE_URL=http://localhost:8080 \
JUMPLINKS_TEST_PATH=/jump-links-preview/ \
npm run test:jumplinks
```

## Tabs

The [tabs folder](./src/tabs/) contains the tabs markup, styles, JavaScript,
preview, and Playwright test. Copy `tabs.html`, `tabs.scss`, and `tabs.js` into
your project; compile the SCSS with Sass and include the JavaScript as a module.
The component uses standard tab, tablist, and tabpanel ARIA roles.

Tabs activate when clicked or when keyboard navigation moves focus. Use the
Left and Right Arrow keys in the horizontal layout. When the tab list no longer
fits its container, it becomes a collapsible list controlled by a button labeled
with the current tab; use Up and Down Arrow keys in that vertical layout. Home
and End move to the first and last tab. Selecting a tab closes the list, and
Escape closes it without changing the selection. Keep each tab, panel, and
tablist ID unique, and make `aria-controls`/`aria-labelledby` reference their
matching IDs.

Compile its styles to `dist/tabs/tabs.css` with `npm run build:css`, and run its
browser test with `npm run test:tabs`. To test an integrated page:

```sh
COMPONENT_TEST_BASE_URL=http://localhost:8080 \
TABS_TEST_PATH=/tabs-preview/ \
npm run test:tabs
```

## Tooltip

The [tooltip folder](./src/tooltip/) contains the tooltip markup, styles,
JavaScript, preview, and Playwright test. Copy `tooltip.html`, `tooltip.scss`,
and `tooltip.js` into your project; compile the SCSS with Sass and include the
JavaScript as a module.

The tooltip appears while its trigger is hovered or focused and can be
dismissed with Escape. It adjusts its placement to stay within the viewport.
Keep its ID unique and make the trigger's `aria-describedby` reference it.
`initTooltips(container)` initializes tooltips added after the module has loaded.

Compile its styles to `dist/tooltip/tooltip.css` with `npm run build:css`, and
run its browser test with `npm run test:tooltip`. To test an integrated page:

```sh
COMPONENT_TEST_BASE_URL=http://localhost:8080 \
TOOLTIP_TEST_PATH=/tooltip-preview/ \
npm run test:tooltip
```

## Table

The [table folder](./src/table/) contains the responsive table markup, styles,
JavaScript, preview, and Playwright test. Copy `table.html`, `table.scss`, and
`table.js` into your project; compile the SCSS with Sass and include the
JavaScript as a module.

The table scrolls horizontally when it exceeds its container. Its named scroll
region becomes keyboard-focusable only while it overflows, and updates when its
size changes. Set the region's `aria-labelledby` to the table caption's unique
ID so the region and table share a descriptive name. Call `initTables(container)`
after adding tables dynamically.

Compile its styles to `dist/table/table.css` with `npm run build:css`, and run
its browser test with `npm run test:table`. To test an integrated page:

```sh
COMPONENT_TEST_BASE_URL=http://localhost:8080 \
TABLE_TEST_PATH=/table-preview/ \
npm run test:table
```

## Tests

Install dependencies and the Playwright browser once:
```sh
npm install
npx playwright install chromium
```

Run browser tests for all components, or just one component:

```sh
npm test
npm run test:accordion
npm run test:jumplinks
npm run test:nav
npm run test:tabs
npm run test:table
npm run test:dialog
npm run test:tooltip
npm run test:combobox
npm run test:alert
```

Tests use local previews by default. Set `COMPONENT_TEST_BASE_URL` and the
component-specific `*_TEST_PATH` variable to run one against WordPress.
