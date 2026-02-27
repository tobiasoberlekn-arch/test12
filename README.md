# Modular Angular + Node.js Workspace

Dieses Repository ist als **wiederverwendbares Monorepo-Template** aufgebaut.

## Struktur

- `apps/web` → Angular Frontend (modular nach Feature)
- `apps/api` → Node.js Backend (modular nach Domäne)
- `packages/shared-contracts` → DTOs / Interfaces zwischen Frontend und Backend
- `packages/shared-utils` → gemeinsame Utility-Funktionen
- `docs/diagrams` → draw.io Diagramme (Architektur, Modul-Schnitt, Deployment)

## Schnellstart

```bash
npm install
npm run dev:api
npm run dev:web
```

Demo-Login für den Auth-Startpunkt:

- Route im Web: `/login`
- Zugangsdaten: `admin@example.com` / `secret123`
- Session: JWT mit 1h Ablaufzeit

Für produktionsnahe Umgebungen setzen:

- `JWT_SECRET` als sicheres Environment-Secret

## Modularitätsprinzip

- Jede Domäne als eigenes Modul
- Gemeinsame Typen in `shared-contracts`
- Kein direkter Import zwischen Modulen, nur über Exporte
- Infrastruktur (DB, Auth, Logging) getrennt von Business-Logik

## Konfigurationsdokumentation

- Onboarding (15 Minuten): `docs/onboarding-15-min.md`
- Workspace-Referenz: `docs/configuration-reference.md`
- Hosting + DB Preise: `docs/hosting-pricing.md`
- API-Konfiguration: `apps/api/README.md`
- Web-Konfiguration: `apps/web/README.md`
- Shared Contracts: `packages/shared-contracts/README.md`
- Shared Utils: `packages/shared-utils/README.md`
- Contributing Guide: `CONTRIBUTING.md`

## Deployment

- Fly.io Setup (API): `apps/api/README.md` (Abschnitt "Deployment auf Fly.io")
