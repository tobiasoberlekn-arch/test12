# API Konfigurations-Dokumentation

Diese Datei erklärt die wichtigsten Konfigurationen der Backend-App.

## Dateien

### package.json

- `type: "module"` aktiviert ESM-Syntax im Node-Prozess.
- `scripts.dev` startet den API-Server im Watch-Modus mit `tsx`.
- `scripts.build` kompiliert TypeScript nach `dist`.
- `scripts.start` startet die kompilierte Server-Version.
- `dependencies` enthält Runtime-Pakete (`fastify`, `@fastify/cors`, `@fastify/jwt`, shared Pakete).
- `devDependencies` enthält nur Build-/Entwicklungswerkzeuge.

### tsconfig.json

- `extends` übernimmt zentrale Regeln aus der Root-Config.
- `outDir: "dist"` definiert den Build-Ausgabeordner.
- `include` begrenzt die API-Quellen auf `src/**/*.ts`.

## Laufzeithinweise

- Standard-Port ist `3000` (siehe `src/main.ts`, Env-Override über `PORT`).
- CORS ist aktuell offen (`origin: true`) für einfache lokale Entwicklung.
- Modulregistrierung erfolgt prefix-basiert (`/health`, `/users`, `/auth`).
- Auth-Endpunkt für lokalen Einstieg:
	- `POST /auth/login`
	- Demo-Zugang: `admin@example.com` / `secret123`
- JWT:
	- Secret über `JWT_SECRET` (Fallback nur für lokale Entwicklung)
	- Token-Ablauf: 1 Stunde
	- Geschützte Endpunkte: `GET /users`, `POST /users`, `GET /auth/me`

## Erweiterungsempfehlung

- Für neue Domänen ein neues Modul unter `src/modules/<domain>` anlegen.
- Pro Modul mindestens `*.module.ts` (Routen) und `*.service.ts` (Businesslogik) trennen.

## Deployment auf Fly.io

Benötigte Dateien:

- `fly.toml` im Repository-Root
- `apps/api/Dockerfile`

Einmalige Vorbereitung:

```bash
fly auth login
fly apps create <dein-app-name>
```

Wichtige Secrets setzen:

```bash
fly secrets set JWT_SECRET="<starkes-secret>"
```

Deploy aus dem Repository-Root:

```bash
fly deploy
```

Hinweise:

- In `fly.toml` `app` auf deinen eindeutigen App-Namen setzen.
- `primary_region = "fra"` kannst du auf deine Zielregion anpassen.
- Health-Check läuft auf `GET /health`.
