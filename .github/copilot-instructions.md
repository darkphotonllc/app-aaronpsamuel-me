# aaronpsamuel.me — contributor and agent guide

Inspect the current files and Git status before editing, preserve existing work,
and do not assume Git can recover uncommitted changes. Keep changes focused; do
not modify generated `dist/`, `node_modules/` or `test-results/` as source.

## What this project is

The personal website of Aaron Samuel: a static React 18 + TypeScript + Vite
application with React Router client-side routing. `src/main.tsx` mounts the
app; `src/App.tsx` owns routes, pages and navigation; `src/config/site.ts` holds
public profile and project data; `src/styles.css` and `src/components/Icon.tsx`
provide local styling and icons. Public pages are static; `/account` checks
same-origin platform authentication endpoints. Cognito and server-side sessions
are platform-owned. There is no application database, analytics or contact form. Read `README.md` and
`docs/architecture.md` for current behavior and deployment boundaries.

It is a sibling of the Darkphoton site: the same design system and delivery
model, with its own amber accent and hero art.

## Safety and privacy

- Never print, commit, hardcode or publish credentials or private configuration;
  `.envrc` is local and may contain secrets. Do not copy it into images or docs.
- This is a personal site. Publish only facts the owner has chosen to make
  public; do not add employer, location detail, contact details or history
  without explicit confirmation.
- Treat browser-delivered assets and Vite client environment variables as
  public. Ignore rules are not secret scanners and do not protect Git history.
- Do not push images, deploy, upgrade, delete or otherwise mutate AWS,
  Kubernetes, Helm or other remote resources without explicit approval for the
  specific operation. Examples in the README are not authorization.
- Preserve the static, self-contained privacy model unless a change is
  explicitly requested. External requests, APIs, trackers, fonts or contact
  collection would change both the privacy model and Nginx's CSP.
- Changes to the chart, ingress, security context or Nginx policy can affect
  live service availability or exposure. The EKS overlay shares an ALB with
  other sites through an ingress group; review changes to it carefully.

## Working conventions

- Use Node >=22.12; the development and container baseline is Node 24. Install
  from the lockfile with `npm ci`, and keep `package.json` and
  `package-lock.json` consistent.
- Preserve routes, `mailto:` behavior, responsive layouts and accessibility
  unless the task explicitly changes them.
- Content changes belong in `src/config/site.ts` where possible.
- The Nginx SPA fallback supports direct client-route refreshes; missing static
  assets must still return 404. `/healthz` is used by pod and ALB probes.
- GitOps state lives in `darkphotonllc/gitops` and AWS resources in
  `darkphotonllc/infrastructure`. Do not duplicate them here.
- Update relevant documentation when behavior, configuration or operations
  change. Follow the more specific files in `.github/instructions/`.
- Keep this file and `.github/copilot-instructions.md` identical.
- Use conventional commit messages.

## Validation

```sh
npm run lint
npm run build
npm test
helm lint ./chart --strict
helm lint ./chart -f chart/values-eks.yaml --strict
sh tests/chart-image.test.sh
bash tests/kind-ecr-pull-secret.test.sh
```

`npm test` uses Playwright desktop and mobile Chromium against the already-built
`dist/`, so run `npm run build` first. With `PLAYWRIGHT_BASE_URL`, tests target
a running server instead. Local checks do not verify an ALB, certificate, DNS,
registry or cluster.
