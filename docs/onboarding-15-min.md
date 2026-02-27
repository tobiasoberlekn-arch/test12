# 15-Minuten Onboarding

Dieser Guide führt neue Entwickler schnell durch das Projekt.

## 1) Voraussetzungen (1 Minute)

- Node.js 20+ installiert
- npm verfügbar

Prüfen:

```bash
node -v
npm -v
```

## 2) Installation (2 Minuten)

Im Repository-Root ausführen:

```bash
npm install
```

## 3) Projektstruktur verstehen (3 Minuten)

- `apps/web` → Angular Frontend
- `apps/api` → Node.js/Fastify Backend
- `packages/shared-contracts` → gemeinsame Typverträge
- `packages/shared-utils` → gemeinsame Hilfsfunktionen
- `docs/diagrams` → Architekturdiagramme (draw.io)

## 4) API lokal starten (2 Minuten)

```bash
npm run dev:api
```

Erwartung:

- API läuft auf Port `3000`
- Health erreichbar unter `http://localhost:3000/health`

## 5) Web lokal starten (2 Minuten)

In einem zweiten Terminal:

```bash
npm run dev:web
```

Erwartung:

- Angular Dev-Server startet
- Dashboard ruft Health + Users vom API-Service ab

## 6) Schnellprüfung (2 Minuten)

Im Root:

```bash
npm run lint
npm run build
```

Beide Befehle sollten ohne Fehler durchlaufen.

## 7) Erste Änderung sinnvoll platzieren (3 Minuten)

- Neue Backend-Domäne: `apps/api/src/modules/<domain>`
- Neue Frontend-Seite: `apps/web/src/app/features/<feature>`
- Neue Shared-Typen: `packages/shared-contracts/src/index.ts`

Regel:

- Verträge zwischen Frontend und Backend immer in `shared-contracts` pflegen.

## Nützliche Doku

- Konfigurationsreferenz: `docs/configuration-reference.md`
- API Konfiguration: `apps/api/README.md`
- Web Konfiguration: `apps/web/README.md`
- Diagramme: `docs/diagrams/README.md`
