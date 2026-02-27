# Plattform-Workflow: GitHub und GitLab parallel

Dieses Projekt ist für beide Plattformen vorbereitet:

- GitHub nutzt:
  - `.github/workflows/ci.yml`
  - `.github/pull_request_template.md`
  - `.github/ISSUE_TEMPLATE/*`

- GitLab nutzt:
  - `.gitlab-ci.yml`
  - `.gitlab/merge_request_templates/Default.md`
  - `.gitlab/issue_templates/*`

## Gemeinsame Teamregeln

- Kein Direkt-Push auf `main`
- Merge nur über PR/MR
- CI muss grün sein
- Commits nach Conventional Commits

## Branching

- `main`: stabil
- `feature/<name>`: Features
- `fix/<name>`: Bugfixes

## Lokale Qualitätsprüfung vor Push

```bash
npm ci
npm run lint
npm run build
npm run test --workspaces --if-present
```
