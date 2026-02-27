# Contributing Guide

Diese Richtlinien helfen dabei, Beiträge konsistent und wartbar zu halten.

## 1) Entwicklungsablauf

1. Aktuellen Stand holen:

   - `git pull`

2. Feature-Branch erstellen:

   - `feature/<kurzer-name>` für neue Features
   - `fix/<kurzer-name>` für Bugfixes
   - `docs/<kurzer-name>` für Dokumentation

3. Änderungen lokal prüfen:

   - `npm run lint`
   - `npm run build`

4. Pull Request mit Beschreibung und Checkliste erstellen.

Hinweis:

- PR-Template: `.github/pull_request_template.md`
- Issue-Templates: `.github/ISSUE_TEMPLATE/*`
- CI-Workflow: `.github/workflows/ci.yml` (führt `lint`, `build` und `test --if-present` aus)

## 2) Commit-Style

Empfohlenes Format:

- `feat: ...` neue Funktion
- `fix: ...` Fehlerbehebung
- `docs: ...` Dokumentation
- `refactor: ...` interne Umstrukturierung ohne Feature-Änderung
- `chore: ...` Build/Tooling/Meta

Beispiele:

- `feat: add users search endpoint`
- `fix: handle empty users response`
- `docs: explain angular build configuration`

## 3) Modulgrenzen (wichtig)

- Backend-Domänen liegen unter `apps/api/src/modules/<domain>`.
- Frontend-Features liegen unter `apps/web/src/app/features/<feature>`.
- Gemeinsame Datentypen liegen ausschließlich in `packages/shared-contracts`.
- Allgemeine Hilfsfunktionen liegen in `packages/shared-utils`.
- Keine direkte Kopplung zwischen Frontend-Feature und Backend-Implementierungsdetails.

## 4) Architekturprinzipien

- Trenne Transport (HTTP-Routen) von Businesslogik (Services).
- Halte Services klein und fokussiert.
- Erweitere bestehende Module nur, wenn es fachlich wirklich dazu gehört.
- Nutze Shared Contracts für stabile Schnittstellen zwischen Web und API.

## 5) Code-Qualität

- TypeScript strict einhalten.
- Keine ungenutzten Exporte/Imports hinterlassen.
- Öffentliche APIs von Modulen bewusst und minimal halten.
- Änderungen klein schneiden (kleine, klare PRs statt großer Sammeländerungen).

## 6) Dokumentation

Bei Konfigurations- oder Architekturänderungen immer mitpflegen:

- `README.md`
- `docs/configuration-reference.md`
- Bereichs-README in `apps/*` oder `packages/*`
- ggf. Diagramme in `docs/diagrams`

## 7) Pull-Request Checkliste

Vor dem Erstellen eines PR bitte prüfen:

- [ ] Lint läuft lokal ohne Fehler.
- [ ] Build läuft lokal ohne Fehler.
- [ ] Modulgrenzen eingehalten.
- [ ] Dokumentation aktualisiert.
- [ ] Änderung ist klein und verständlich beschrieben.

## 8) Empfohlene Branch Protection

Für `main` (oder `master`) in GitHub Repository Settings:

- Require a pull request before merging.
- Require status checks to pass before merging.
- Als Required Checks mindestens:
   - `lint`
   - `build`
   - `test` (optional, aktuell `--if-present`)
- Require branches to be up to date before merging.
- Optional: Require at least 1 approving review.
