---
applyTo: "{chart/**,Dockerfile,nginx.conf,.dockerignore}"
---

# Container and chart changes

- These files govern a potentially live service. Do not push images or run
  mutating Helm, Kubernetes or AWS commands without explicit approval of the
  specific operation. Read-only rendering and linting are appropriate.
- Preserve unprivileged Nginx on 8080, the read-only root filesystem and bounded
  writable `/tmp`, dropped capabilities, no service-account token, and probe
  behavior unless the task explicitly requires a reviewed change.
- Preserve SPA deep-link fallback, missing-asset 404s, `/healthz`, cache
  behavior and security headers when changing Nginx.
- Ingress is disabled by default; `chart/values-eks.yaml` exposes an
  internet-facing ALB in the shared `darkphoton-public` ingress group. Changing
  the group name moves this site to a different load balancer and requires a
  coordinated DNS change in `darkphotonllc/infrastructure`.
- The image repository and digest are selected by GitOps; do not hardcode an
  account ID or digest in chart values.
- Run `helm lint` with and without `chart/values-eks.yaml` using `--strict`,
  and `sh tests/chart-image.test.sh`. Update the README and architecture
  documentation when deployment behavior changes.
