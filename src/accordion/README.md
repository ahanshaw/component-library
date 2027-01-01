# Accordion

[Back to the component library](../../README.md)

Copy `accordion.html`, `accordion.scss`, and `accordion.js` into your project.
The component has no runtime dependencies; compile the SCSS with Sass before
linking its generated CSS.

```html
<link rel="stylesheet" href="./dist/accordion/accordion.css">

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
accordions, call `initAccordions(container)` after adding the markup. Give each
panel a unique `id` and set its trigger's `aria-controls` to match. The
component supports nesting and dispatches an `accordion-toggle` event with the
current state in `event.detail.open`.

Run its browser test with `npm run test:accordion`. To test an integrated page:

```sh
COMPONENT_TEST_BASE_URL=http://localhost:8080 \
ACCORDION_TEST_PATH=/accordion-preview/ \
npm run test:accordion
```
