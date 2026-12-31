# aaronpsamuel.me

The personal website of Aaron Samuel: a static React + TypeScript + Vite
application, packaged as an unprivileged Nginx container and Helm chart, and
delivered through GitOps to kind and Amazon EKS. Static public pages and an
invite-only account UI; no application database, analytics, remote fonts or
third-party UI services.

## Project guide

| Area | Starting point |
| --- | --- |
| Architecture | [docs/architecture.md](docs/architecture.md) |
| Content, pages, styles | [src/config/site.ts](src/config/site.ts), [src/App.tsx](src/App.tsx), [src/styles.css](src/styles.css) |
| Browser checks | [tests/site.spec.ts](tests/site.spec.ts) |
| Container and deployment | [Dockerfile](Dockerfile), [nginx.conf](nginx.conf), [chart/](chart/) |
| Agent guidance | [AGENTS.md](AGENTS.md) |

Treat every committed file and browser-delivered asset as public. Never put
credentials or private data in source, `public/`, Helm values, build arguments
or `VITE_` variables. Commands that publish images or change a cluster require
explicit approval.

## Local development

### Account access

`/account` checks same-origin authentication configuration and session identity.
Public pages make no authentication requests. The platform-owned Cognito
gateway handles login/callback, tokens, server-side sessions and POST logout.
Neither secrets nor OAuth tokens are stored in browser JavaScript.
Signup is invitation-only; recovery is on Cognito's managed sign-in screen.
Disabled access and session failures are shown explicitly.

The container returns disabled configuration until platform `/auth` routing
is installed. Its CSP permits only same-origin connections/forms.
Helm's `platformAuth.enabled` defaults to false; coordinated activation uses
the existing shared ALB group. Preview needs trusted localhost TLS on port 9443
and its own pool. See the
[platform gateway runbook](https://github.com/darkphotonllc/cluster-services-config/blob/main/services/website-auth/README.md).

Use Node.js 24 LTS (minimum 22.12).

```sh
npm ci
npm run dev
```

```sh
npm run lint
npm run build
npx playwright install chromium
npm test
helm lint ./chart --strict
helm lint ./chart -f chart/values-eks.yaml --strict
sh tests/chart-image.test.sh
bash tests/kind-ecr-pull-secret.test.sh
```

## Container

```sh
podman build -t aaronpsamuel-me:local .
podman run --rm --read-only --tmpfs /tmp:rw,noexec,nosuid,size=32m \
  --cap-drop=ALL --security-opt=no-new-privileges \
  -p 127.0.0.1:8080:8080 aaronpsamuel-me:local
curl --fail http://127.0.0.1:8080/healthz
PLAYWRIGHT_BASE_URL=http://127.0.0.1:8080 npm test
```

## Delivery

| Branch | Image repository | GitOps target | Cluster |
| --- | --- | --- | --- |
| `staging` | `aaronpsamuel-me-preview` | `clusters/kind/aaronpsamuel-me` on `staging` | kind |
| `main` | `aaronpsamuel-me` | `clusters/darkphoton/aaronpsamuel-me` on `main` | EKS |

The [preview](.github/workflows/preview.yml) and
[production](.github/workflows/production.yml) workflows verify, publish through
the pinned shared workflows, and open a GitOps pull request. Production also
creates a release tag. Nothing syncs automatically.

### Prerequisites before the first push

Items 2, 4 and 5, and the first release tag, can be set with `repo-setup` from
[darkphotonllc/scripts](https://github.com/darkphotonllc/scripts). Review the
dry run, then rerun without `--dry-run`:

```sh
uv run devtools repo-setup darkphotonllc/app-aaronpsamuel-me \
  --staging-key-file /path/to/staging.private-key.pem \
  --production-key-file /path/to/production.private-key.pem \
  --baseline-tag v0.1.0 --dry-run
```

1. `darkphotonllc/app-aaronpsamuel-me` exists with branch protection on `main`
   and trusted writers only.
2. The repository OIDC subject customization is
   `{"use_default":false,"use_immutable_subject":true,"include_claim_keys":["repo","context","job_workflow_ref"]}`.
3. `darkphotonllc/infrastructure` has created the ECR repositories and publisher
   roles for this repository's immutable ID. See its
   [operations runbook](https://github.com/darkphotonllc/infrastructure/blob/main/docs/operations.md).
4. Actions variables `PREVIEW_ECR_ROLE_ARN` and `PROD_ECR_ROLE_ARN` are set, and
   `AWS_PRODUCTION_ACCOUNT_ID` and `AWS_DEFAULT_REGION` are available.
5. Environments `gitops-staging` and `gitops-production` restrict their branches
   and hold `APP_CLIENT_ID` and `APP_PRIVATE_KEY` as environment secrets. The
   shared GitHub App has organization-wide write access, so do not define those
   names as repository secrets.
6. The GitOps Application files are merged, and Argo CD can read this repository.

### kind image pull credential

After the namespace exists, preview and then apply the `ecr-pull` Secret:

```sh
bash scripts/kind-ecr-pull-secret.sh --account-id <12-digit-account-id>
bash scripts/kind-ecr-pull-secret.sh --account-id <12-digit-account-id> --apply
```

`--apply` creates or updates a Secret holding your AWS identity's ECR
permissions; prefer a pull-only identity. ECR tokens expire after 12 hours.

## Kubernetes without GitOps

For a throwaway local test, load a local image into kind and install the chart.
Both commands change the selected cluster:

```sh
podman save aaronpsamuel-me:local -o /tmp/site.tar
kind load image-archive /tmp/site.tar --name kind-cluster
helm --kube-context kind-kind-cluster upgrade --install aaronpsamuel-me ./chart \
  --namespace aaronpsamuel-me --create-namespace \
  --set image.repository=localhost/aaronpsamuel-me --set-string image.tag=local \
  --wait
kubectl --context kind-kind-cluster -n aaronpsamuel-me port-forward service/aaronpsamuel-me 8080:80
```

Uninstall it before registering the Argo CD Application, so only one tool owns
the resources.

## Pages and content

`/` (landing), `/about`, `/projects`, `/contact`, and an in-app not-found page.
Edit profile and project data in [src/config/site.ts](src/config/site.ts).
