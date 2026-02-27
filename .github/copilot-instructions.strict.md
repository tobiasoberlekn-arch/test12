# Copilot Instructions (Strict Team Rules)

Diese Datei ergänzt `.github/copilot-instructions.md` um striktere Teamvorgaben.

## Architektur-Verbote (Hard Rules)

- Keine direkte Datenbank-/Repository-Logik in Route-Handlern.
- Keine Businesslogik in `main.ts` oder Bootstrap-Dateien.
- Keine Feature-übergreifenden Direktimporte zwischen Domänenmodulen.
- Keine Framework- oder Infrastrukturabhängigkeiten in `packages/shared-*`.

## Backend-Strict Rules

- Pro Domäne mindestens:
  - `<domain>.module.ts` (Transport/Routing)
  - `<domain>.service.ts` (Businesslogik)
- Route-Handler bleiben dünn:
  - Validierung/Mapping erlaubt
  - Fachentscheidungen ausschließlich im Service
- Neue Endpunkte müssen Contracts aus `@shared/contracts` verwenden.
- Fehlerbehandlung konsistent und explizit; keine stillen Catch-Blöcke.

## Frontend-Strict Rules

- Features nur unter `apps/web/src/app/features/<feature>` erweitern.
- API-Zugriffe nur über `apps/web/src/app/core` Services.
- Keine Fetch-/HTTP-Calls direkt in Komponenten, wenn bereits ein Core-Service existiert.
- Wiederverwendbare UI nicht in Features duplizieren, sondern unter `shared` ablegen.

## Vertrags- und Typdisziplin

- Änderungen an DTOs/Interfaces sind bewusst zu versionieren (Breaking Changes benennen).
- Keine `any`-Einführung ohne dokumentierte Begründung.
- Keine Umgehung von `strict` über globale TS-Config-Aufweichungen.

## Dependency-Policy

- Neue Dependencies nur bei klarem Mehrwert und nach Prüfung bestehender Mittel.
- Kein Einführen redundanter Libraries für bereits gelöste Standardprobleme.
- Dev-Dependencies nur dort, wo sie tatsächlich verwendet werden.

## Qualitäts-Gates vor Abschluss

- Lokal mindestens ausführen:
  - `npm run lint`
  - `npm run build`
- Bei vorhandenen Tests zusätzlich:
  - `npm run test --workspaces --if-present`
- Bei Konfigurationsänderungen muss Doku im selben Change aktualisiert werden.

## PR-Disziplin

- Ein PR = ein Thema.
- Keine Misch-PRs mit Refactor + Feature + Doku ohne klaren Grund.
- PR-Beschreibung muss enthalten:
  - Ziel/Problem
  - betroffene Module
  - Validierungsschritte
  - ggf. Breaking-Change-Hinweis
