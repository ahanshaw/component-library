# Jump Links

[Back to the component library](../../README.md)

To view the local preview, run `npm run dev` from the repository root and open
`http://127.0.0.1:5173/src/jumplinks/preview.html`.

Copy `jumplinks.html`, `jumplinks.scss`, and `jumplinks.js` into your project.
Compile the SCSS with Sass and include the JavaScript as a module.

Update each link's fragment to match a unique section ID on your page, and give
the navigation an appropriate accessible label. When the links no longer fit
their container, they collapse behind a button. Escape and outside pointer or
focus movement close the list. Choosing a link keeps native in-page navigation
and moves focus to its destination. `initJumpLinks(container)` initializes
dynamically added components.

The links stick to the top of the viewport while scrolling; keep their
containing block tall enough to cover the page content.

Compile its styles to `dist/jumplinks/jumplinks.css` with `npm run build:css`,
and run its browser test with `npm run test:jumplinks`. To test an integrated
page, replace the example host and path below with your app's URL. The
port-8080 example is for a separate app, not this library's preview server:

```sh
COMPONENT_TEST_BASE_URL=http://localhost:8080 \
JUMPLINKS_TEST_PATH=/jump-links-preview/ \
npm run test:jumplinks
```
