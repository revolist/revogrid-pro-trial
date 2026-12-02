import { controlAttributes, createControl } from '@revolist/ui';
import '@revolist/ui/styles.css';
/**
 * Application entry point for the RevoGrid Pro Trial examples.
 *
 * Responsibilities:
 * - Register the RevoGrid custom element once.
 * - Render the shared examples shell.
 * - Keep the top switch and URL hash in sync.
 * - Mount exactly one example at a time and clean it up before switching.
 */
import { defineCustomElements } from '@revolist/revogrid/loader';
import '@revolist/revogrid-pro/styles.css';
import '@revolist/pivot/styles.css';
import '@revolist/gantt/styles.css';
import '@revolist/scheduler/styles.css';
import './styles.css';

import { examples } from './examples';
import type { ExampleId, MountCleanup } from './shared/types';

defineCustomElements();

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
  throw new Error('Missing #app mount element');
}

app.innerHTML = `
  <div class="app-shell">
    <section class="app-frame">
      <header class="app-header">
        <div class="title-block">
          <p class="eyebrow">RevoGrid Pro Trial</p>
          <h1>Examples</h1>
        </div>
        <nav class="example-switch rv-segmented-switch" aria-label="Example switch"></nav>
      </header>
      <p class="trial-build-notice">
        <strong>Trial build:</strong> These examples use obfuscated evaluation packages.
        Performance, build resources, and CSP compatibility may differ from licensed packages.
        <a href="https://pro.rv-grid.com/legal/trial/#trial-build-limitations">View trial limitations.</a>
      </p>
      <main class="app-main">
        <section class="example-panel" id="example-panel"></section>
      </main>
    </section>
  </div>
`;

const switcher = app.querySelector<HTMLElement>('.example-switch');
const panel = app.querySelector<HTMLElement>('#example-panel');

if (!switcher || !panel) {
  throw new Error('Example shell failed to initialize');
}

const switcherEl = switcher;
const panelEl = panel;
let cleanup: MountCleanup | undefined;

examples.forEach((example) => {
  const button = createControl(document, 'button', { type: 'button' });
  button.type = 'button';
  button.className = controlAttributes('button', {
    class: 'switch-button',
  }).class;
  button.textContent = example.label;
  button.dataset.example = example.id;
  button.setAttribute('role', 'tab');
  button.addEventListener('click', () => setActiveExample(example.id));
  switcherEl.appendChild(button);
});

window.addEventListener('hashchange', () => {
  setActiveExample(readExampleFromHash());
});

setActiveExample(readExampleFromHash());

/**
 * Mount an example by id and update the selected tab state.
 *
 * @param id - Stable example id from `src/examples/index.ts`.
 */
function setActiveExample(id: ExampleId) {
  const example = examples.find((item) => item.id === id) ?? examples[0];

  if (window.location.hash !== `#${example.id}`) {
    history.replaceState(null, '', `#${example.id}`);
  }

  switcherEl
    .querySelectorAll<HTMLButtonElement>('.switch-button')
    .forEach((button) => {
      button.classList.add('rv-segmented-switch-item');
      button.setAttribute(
        'aria-selected',
        String(button.dataset.example === example.id),
      );
      button.classList.toggle(
        'on',
        button.getAttribute('aria-selected') === 'true',
      );
    });

  cleanup?.();
  panelEl.replaceChildren();
  cleanup = example.mount(panelEl, example.title, example.description);
}

/**
 * Read the current example from the URL hash.
 *
 * Unknown hashes intentionally fall back to `tree`, the simplest example.
 */
function readExampleFromHash(): ExampleId {
  const id = window.location.hash.replace('#', '');
  return examples.some((example) => example.id === id)
    ? (id as ExampleId)
    : 'tree';
}
