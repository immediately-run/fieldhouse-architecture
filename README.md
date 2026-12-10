# Fieldhouse + Baton — architecture

An interactive architecture diagram of [Fieldhouse](https://github.com/immediately-run/fieldhouse),
the agent software factory, and [Baton](https://github.com/immediately-run/baton), the coordinator
it runs on. It opens on ten units (People, the Baton server, the host's runners, forge gate,
inference, support and sandbox, GitHub, the model providers and push delivery). A unit opens to
show its components. Selecting a component reveals what it links to in every unit, and its panel
gives what it does, its security role, the spec rules that govern it, and its code on GitHub. Below the diagram: the design goals, the product values
(Fieldhouse's axioms and practices, Baton's values) and the security guarantees the design provides.

**Open it:** <https://immediately.run/present/github/immediately-run/fieldhouse-architecture/main/files/src/App.tsx>

It is an [immediately.run](https://immediately.run) app: React + TypeScript, transpiled in the
browser from this repository.

## Sources

The content is condensed from Fieldhouse's `spec/FIELDHOUSE_SPEC.md` and
`docs/context/product.mdx` (the Fieldhouse repository is private, so links into it open only for
organisation members), and from Baton's `spec/BATON_SPEC/`, `docs/context/values.mdx`,
`docs/context/architecture.mdx` and `docs/security-model.mdx`. Where this page and a spec differ,
the spec wins. Statuses (built, partly built, designed) are as of 2026-12-10.

## Layout

| Path | What |
|---|---|
| `src/data/units.ts` | the units (what opens) and the containers (tailnet, host), on a 1600 × 1200 canvas |
| `src/data/components.ts` | every component: its unit, icon, position, status, description, rules, links |
| `src/data/edges.ts` | the paths between components (dashed = planned) |
| `src/lib/visibility.ts` | what is drawn: open units, the selection and its links; edges merged to closed units |
| `src/data/principles.ts` | goals, axioms, practices, Baton values, security guarantees |
| `src/components/` | the diagram, the detail panel, the index and the principle grids |

## Develop

```sh
npm ci
npm run dev     # local preview
npm run build   # type-check and build
npm run lint
```
