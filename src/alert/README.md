# Alert

[Back to the component library](../../README.md)

To view the local preview, run `npm run dev` from the repository root and open
`http://127.0.0.1:5173/src/alert/preview.html`.

Copy `alert.html`, `alert.scss`, and `alert.js` into your project. Compile the
SCSS with Sass and include the JavaScript as a module.

The banner uses `role="status"` for routine, non-interrupting announcements.
For dynamically inserted alerts that require immediate attention, consider
whether `role="alert"` is more appropriate. Dismissal is remembered in
`sessionStorage` for the current tab session. Give each banner a unique, stable
`data-alert-key`. `initAlerts(container)` initializes dynamically added
alerts.

If the browser blocks storage, the alert still dismisses for the current page
and a warning is logged; that dismissal cannot persist across reloads.

Compile its styles to `dist/alert/alert.css` with `npm run build:css`, and run
its browser test with `npm run test:alert`. To test an integrated page, replace
the example host and path below with your app's URL. The port-8080 example is
for a separate app, not this library's preview server:

```sh
COMPONENT_TEST_BASE_URL=http://localhost:8080 \
ALERT_TEST_PATH=/alert-preview/ \
npm run test:alert
```
