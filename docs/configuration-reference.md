# Konfigurations-Referenz (Workspace)

Diese Referenz erklärt die übergeordneten Konfigurationsdateien im Monorepo.

## Root-Dateien

### package.json

- Definiert NPM Workspaces (`apps/*`, `packages/*`).
- Enthält globale Skripte für Entwicklung, Build und Lint aller Workspaces.
- `engines.node` gibt die erwartete Mindestversion an.

### Umgebungsvariablen

- `JWT_SECRET` (apps/api): Secret für Signatur/Validierung von JWTs.

### angular.json

- Definiert das Angular-Projekt `web`.
- Konfiguriert Build-/Serve-Builder und deren Targets.
- Legt Produktions- und Entwicklungsprofile fest.
- Enthält optionale CLI-Analytics-Einstellung.

### tsconfig.base.json

- Gemeinsame TypeScript-Basis für alle Projekte.
- Enthält Strictness- und Modulregeln.
- Definiert Path-Aliases:
  - `@shared/contracts`
  - `@shared/utils`

## Bereichs-Dokumentation

- API: `apps/api/README.md`
- Web: `apps/web/README.md`
- Shared Contracts: `packages/shared-contracts/README.md`
- Shared Utils: `packages/shared-utils/README.md`

## Hinweis zur Pflege

Bei Änderungen an `package.json`, `angular.json` oder TSConfigs sollte die jeweilige Bereichs-README direkt mit aktualisiert werden, damit Setup und Dokumentation synchron bleiben.
