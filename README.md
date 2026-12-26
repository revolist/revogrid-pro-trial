# RevoGrid Pro Trial Examples

A polished Vite + TypeScript starter for exploring the split RevoGrid trial packages in a small, readable codebase.

The app ships with four professional examples behind one top-level switch:

| Example   | What it shows                                                                                                                 | Good first file                |
| --------- | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| Tree      | Hierarchical rows, row selection, row ordering, advanced filters, and Pro dropdown owner/status columns with polished styling | `src/examples/tree.ts`         |
| Pivot     | Client-side pivot dimensions, rows, columns, values, subtotals, grand totals, and row grouping                                | `src/examples/pivot.config.ts` |
| Gantt     | Task hierarchy, dependencies, progress, timeline toolbar, resizing, and tooltips                                              | `src/examples/gantt.ts`        |
| Scheduler | Full-week event scheduling with bookings, working hours, availability, conflict markers, and local callbacks                  | `src/examples/scheduler.ts`    |

## About the trial packages

This starter uses trial packages through npm aliases. Imports such as
`@revolist/pivot` resolve to their trial equivalents, as defined in
`package.json`.

Trial packages include code obfuscation and use different packaging from
licensed distributions. These differences can affect runtime performance,
build time, memory usage, bundle optimization, and debugging. Trial protection
may also trigger `eval`-related Content Security Policy (CSP) restrictions or
Electron security warnings.

Use this starter to explore features and integration. Validate final performance
and security requirements with the licensed package version you intend to use.

[Read the trial build limitations](https://pro.rv-grid.com/legal/trial/#trial-build-limitations)
or [contact us](mailto:info@rv-grid.com) if these differences block your evaluation.

## Quick Start

Follow the [RevoGrid Pro trial installation guide](https://pro.rv-grid.com/guides/installation-npm-trial/)
for the current public registry setup, package names, CSS imports, and clean
installation steps.

Prerequisites:

- Node.js 22.12 through 26.x. Node.js 24 LTS is used by release verification.
- Corepack, or pnpm 10.5.2 or newer in the pnpm 10 line. pnpm 11 is not
  supported by this starter.

Clone the public repository and use the exact pnpm version declared in
`package.json` through Corepack (no global shim changes required):

```bash
git clone https://github.com/revolist/revogrid-pro-trial.git
cd revogrid-pro-trial
corepack pnpm install --frozen-lockfile
corepack pnpm dev
```

If Corepack is unavailable, install a compatible pnpm 10 release using the
[official pnpm installation instructions](https://pnpm.io/installation).
Check `pnpm --version` before using `pnpm install --frozen-lockfile` and
`pnpm dev` directly. Do not upgrade to pnpm 11 for this starter.

Open the Vite URL, usually:

```text
http://127.0.0.1:5173/
```

The Tree example opens first. Click **Collapse all** and confirm the child task
"API contracts" disappears; click **Expand all** and confirm it returns. This
checks a working Pro feature, rather than only loading the core grid.

Use the top switch to move between `Tree`, `Pivot`, `Gantt`, and `Scheduler`.

## Scripts

Run these commands through Corepack to use the pinned version. If you have a
compatible pnpm 10 installed directly, omit the `corepack` prefix.

| Command                          | Purpose                                              |
| -------------------------------- | ---------------------------------------------------- |
| `corepack pnpm dev`              | Start the local Vite dev server                      |
| `corepack pnpm build`            | Type-check and build the production bundle           |
| `corepack pnpm test:e2e:install` | Install the Chromium browser used by the smoke tests |
| `corepack pnpm test:e2e`         | Run Playwright smoke tests for the trial examples    |
| `corepack pnpm preview`          | Preview the production build locally                 |

## Project Layout

```text
src/
  main.ts                     App shell, top switch, URL hash, and cleanup
  styles.css                  Shared professional UI styling
  shared/
    grid.ts                   Reusable RevoGrid defaults and column types
    ui.ts                     Plain DOM helpers for panels, buttons, toggles
    types.ts                  Shared example contracts
  examples/
    index.ts                  Example registry used by the top switch
    tree.ts                   Tree grid setup and Pro owner/status dropdowns
    tree.data.ts              Tree row data
    pivot.ts                  Pivot grid setup and row-grouping toggle
    pivot.config.ts           Pivot dimensions, rows, columns, values, totals
    pivot.data.ts             Pivot row data
    gantt.ts                  Gantt grid, toolbar, plugins, and columns
    gantt.data.ts             Project config, tasks, dependencies, calendar
    scheduler.ts              Event Scheduler grid, plugin, and callbacks
    scheduler.data.ts         Scheduler week config, owners, events, availability
tests/
  e2e/pro-trial.spec.ts       Simple Playwright checks for all examples
docs/
  features/pro-trial-examples.md
```

## Example Highlights

For broader hosted examples and visual references, compare this local starter with:

```text
https://demo.rv-grid.com
```

### Tree

The Tree example is the best starting point for new users. It keeps the data flat with `id` and `parentId`, then lets `TreeDataPlugin` build the hierarchy.

Professional touches included:

- Expand and collapse toolbar actions.
- Row selection and row ordering.
- Advanced selection filters.
- Editable Pro `ColumnDropdown` owner and status fields.
- User chips and status badges rendered consistently in cells and dropdown menus.

### Pivot

The Pivot example separates configuration from runtime mounting:

- `pivot.config.ts` explains the pivot model.
- `pivot.data.ts` keeps the dataset easy to inspect.
- `pivot.ts` shows the minimum plugin setup and row-grouping toggle.

### Gantt

The Gantt example is intentionally simple:

- Tasks and parent-child relationships.
- Finish-to-start dependencies.
- Working calendar.
- Progress percentages.
- Gantt toolbar with search, zoom, tree, and dependency visibility.
- No smart blocking, critical-path warnings, resource planning, or task editor flow.

### Scheduler

The Scheduler example demonstrates local Event Scheduler usage:

- Full-week view starting on Sunday.
- Scheduled events across day columns and hourly slots.
- Working hours, blocked availability, and breaks.
- Overlap conflict marking.
- Local create, move, resize, update, delete, and selection callbacks.
- No remote persistence or optimistic rollback flow.

## E2E Tests

The e2e suite is intentionally simple and beginner-friendly:

```bash
corepack pnpm test:e2e:install # once on a new machine
corepack pnpm test:e2e
```

It starts an isolated Vite server on `127.0.0.1:41738`, opens each example,
checks the top switch, verifies grids render, exercises Tree collapse and
expand, and confirms the Tree owner/status dropdowns display styled menu options. The fixed port is strict and Playwright
never reuses an existing server, so an unrelated local app cannot produce a
false-positive result.

## Customization Guide

| Goal                                    | Edit                                        |
| --------------------------------------- | ------------------------------------------- |
| Add a new example tab                   | `src/examples/index.ts`                     |
| Change base grid defaults               | `src/shared/grid.ts`                        |
| Change the app look and feel            | `src/styles.css`                            |
| Add Tree rows                           | `src/examples/tree.data.ts`                 |
| Change Tree columns or dropdown styling | `src/examples/tree.ts` and `src/styles.css` |
| Change Pivot fields or aggregations     | `src/examples/pivot.config.ts`              |
| Change Gantt project data               | `src/examples/gantt.data.ts`                |
| Change Scheduler owners or bookings     | `src/examples/scheduler.data.ts`            |
| Extend smoke coverage                   | `tests/e2e/pro-trial.spec.ts`               |

## Dependencies

- `@revolist/revogrid-pro` → `@revolist/rv-pro-trial@4.13.4`
- `@revolist/pivot` → `@revolist/pivot-trial@4.13.4`
- `@revolist/gantt` → `@revolist/gantt-trial@4.13.4`
- `@revolist/scheduler` → `@revolist/scheduler-trial@4.13.4`
- `@revolist/revogrid@4.32.6`
- `typescript`
- `vite`
- `@playwright/test`

## Trial Notes

This project installs from the public trial registry configured in `.npmrc`. No authentication token, npm login, licence key, form submission, or approval email is required for installation.

The trial builds in this starter (4.13.4) show a watermark after a short
delay. The watermark is not a countdown, and continued editing does not extend
the evaluation period. The [RevoGrid Pro License Agreement](https://rv-grid.com/pro/policies/license)
governs the evaluation period and permitted use. Trial builds are for evaluation
only, not for production use or redistribution.

The main Pro trial package exposes the same Pro plugin modules as the full Pro
package. Pivot, Gantt, Scheduler, and Kanban use separate trial packages. This
starter demonstrates Tree, Pivot, Gantt, and Scheduler; Kanban is available but
is not mounted in this starter. Collaborative Editing is also distributed as a
separate package, `@revolist/revogrid-collaborative-editing-trial`, and is not
mounted in this starter.

See the [trial package and feature inventory](https://pro.rv-grid.com/legal/trial/)
before assuming that a separately distributed package is part of the public
trial.

## Upgrade to Paid Packages

This starter uses npm aliases so its TypeScript imports already use the paid
package names. After purchasing, replace each trial alias in `package.json` with
the matching paid package version:

```json
{
  "dependencies": {
    "@revolist/revogrid-pro": "<paid-version>",
    "@revolist/pivot": "<paid-version>",
    "@revolist/gantt": "<paid-version>",
    "@revolist/scheduler": "<paid-version>"
  }
}
```

Then configure paid registry access as described in the [paid installation
guide](https://pro.rv-grid.com/guides/installation/) and run
`corepack pnpm install` (or `pnpm install` with a compatible pnpm 10).
The existing imports, including
`import '@revolist/revogrid-pro/styles.css'`, do not need to change.

## Resources

- Trial installation guide: https://pro.rv-grid.com/guides/installation-npm-trial/
- RevoGrid documentation: https://rv-grid.com
- Hosted demos: https://demo.rv-grid.com
- Pro trial details: https://pro.rv-grid.com
