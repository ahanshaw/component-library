export function initAccordions(root = document) {
  root.querySelectorAll('[data-accordion]').forEach((accordion) => {
    const trigger = accordion.querySelector('[data-accordion-trigger]');
    const panel = accordion.querySelector('[data-accordion-panel]');

    if (!trigger || !panel) {
      throw new Error('Each accordion needs a trigger and a panel.');
    }

    if (!panel.id || trigger.getAttribute('aria-controls') !== panel.id) {
      throw new Error('The accordion trigger aria-controls must match the panel id.');
    }

    const open = trigger.getAttribute('aria-expanded') === 'true';
    panel.hidden = !open;

    trigger.addEventListener('click', () => {
      const open = trigger.getAttribute('aria-expanded') !== 'true';
      trigger.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;

      accordion.dispatchEvent(
        new CustomEvent('accordion-toggle', {
          bubbles: true,
          detail: { open },
        }),
      );
    });
  });
}

initAccordions();
