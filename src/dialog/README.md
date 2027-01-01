# Dialog

[Back to the component library](../../README.md)

To view the local preview, run `npm run dev` from the repository root and open
`http://127.0.0.1:5173/src/dialog/preview.html`.

Copy `dialog.html`, `dialog.scss`, and `dialog.js` into your project. Compile
the SCSS with Sass and include the JavaScript as a module.

The component uses the native HTML `<dialog>` element for modal behavior, focus
handling, and Escape-key handling. Close buttons and the backdrop also close
the dialog. Keep the dialog ID unique and make each opener's `aria-controls`
match it. `initDialogs(container)` initializes dialogs added after the module
has loaded.

Compile its styles to `dist/dialog/dialog.css` with `npm run build:css`, and run
its browser test with `npm run test:dialog`. To test an integrated page,
replace the example host and path below with your app's URL. The port-8080
example is for a separate app, not this library's preview server:

```sh
COMPONENT_TEST_BASE_URL=http://localhost:8080 \
DIALOG_TEST_PATH=/dialog-preview/ \
npm run test:dialog
```
