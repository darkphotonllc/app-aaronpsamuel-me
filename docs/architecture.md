# Website architecture

```mermaid
flowchart LR
  subgraph app[app-aaronpsamuel-me]
    src[React + Vite source] --> ci[GitHub Actions]
    chart[Helm chart]
  end
  ci -- OIDC publisher role --> ecr[(ECR)]
  ci -- pull request --> gitops[gitops: digest + chart commit]
  gitops --> argo[Argo CD, manual sync]
  chart --> argo
  argo --> kind[kind]
  argo --> eks[EKS]
  ecr --> kind
  ecr --> eks
  user((Visitor)) --> dns[Route 53] --> alb[Shared ALB: darkphoton-public] --> eks
```

## Request and build flow

The site is a client-rendered React application built by Vite.
[`src/main.tsx`](../src/main.tsx) mounts the app inside `BrowserRouter`;
[`src/App.tsx`](../src/App.tsx) defines the pages (`/`, `/about`, `/projects`,
`/contact` and not-found), navigation, page titles and route focus. Public
profile data lives in [`src/config/site.ts`](../src/config/site.ts). There is no
backend, data store, contact form or runtime configuration; contact uses
`mailto:`. All browser-delivered content is public.

The multi-stage [`Dockerfile`](../Dockerfile) builds with Node and copies `dist/`
into unprivileged Nginx. [`nginx.conf`](../nginx.conf) serves assets, falls back
to `index.html` for client routes, returns 404 for missing assets, provides
`/healthz` and sets security headers with a self-only content policy.

## Deployment boundary

The [Helm chart](../chart/) creates a Deployment and Service, with optional
Ingress. Pods run as UID/GID 101 with a read-only root filesystem, a bounded
`/tmp`, no capabilities and no service-account token.
[`values-eks.yaml`](../chart/values-eks.yaml) enables an internet-facing ALB
with IP targets, HTTPS redirect, and apex and `www` host rules.

The ALB belongs to the `darkphoton-public` ingress group, so one load balancer
serves this site and others, each with its own ACM certificate. This saves the
cost of a second ALB but couples the sites: any Ingress naming the group can add
rules to it, including rules for another site's hostname. Only trusted
operators should be able to create Ingresses.

| Concern | Owner |
| --- | --- |
| Source, image, chart | this repository |
| Selected image digest and chart commit, Argo CD project | `darkphotonllc/gitops` |
| ECR, OIDC publisher roles, ACM certificate, Route 53 records | `darkphotonllc/infrastructure` |
| Cluster, AWS Load Balancer Controller | existing platform |

## Verification

The [Playwright suite](../tests/site.spec.ts) exercises desktop and mobile
routes, navigation, external links and the no-external-request expectation.
[`chart-image.test.sh`](../tests/chart-image.test.sh) checks digest selection.
None of these validate live EKS, DNS, TLS or ALB health.
