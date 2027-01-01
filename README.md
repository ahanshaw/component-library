# Copy-and-paste component library

Each component lives in its own folder with markup, SCSS, JavaScript, a browser
test, a local preview, and component-specific instructions. Copy the runtime
files you need into your project; previews and tests are development-only.

## Components

- [Accordion](./src/accordion/README.md)
- [Alert](./src/alert/README.md)
- [Banner Video](./src/bannervideo/README.md)
- [Combobox](./src/combobox/README.md)
- [Dialog](./src/dialog/README.md)
- [Jump Links](./src/jumplinks/README.md)
- [Navigation](./src/nav/README.md)
- [Tabs](./src/tabs/README.md)
- [Table](./src/table/README.md)
- [Tooltip](./src/tooltip/README.md)

## Local development

Install dependencies and start the Vite server:

```sh
npm install
npm run dev
```

Open the URL it prints (usually `http://localhost:5173/`) and select a
component preview. When adding a component, add its preview link to
`index.html` and its preview page to the inputs in `vite.config.js`.

Shared index and preview-page styles live in
[preview.scss](./styles/preview.scss); component styles remain in their own
SCSS files.

## Build CSS for another project

Compile all component Sass files with:

```sh
npm run build:css
```

The generated stylesheets are written to `dist/<component>/<component>.css`.
See each component's README for its stylesheet path and copy-and-paste usage.

## Deploy on Netlify

The Netlify configuration builds the library with Vite and publishes the
`build/` directory. It includes the main index and all component previews.
Standalone Sass stylesheets generated in `dist/` are separate from the hosted
preview site.

## Tests

Install the Playwright browser once:

```sh
npx playwright install chromium
```

Run the browser tests for all components with:

```sh
npm test
```

Each component README documents its individual test command and the optional
environment variables for testing against an integrated page.
