# Web Konfigurations-Dokumentation

Diese Datei beschreibt die zentrale Konfiguration der Angular-App.

## Dateien

### package.json

- `scripts.start` startet den Angular Dev-Server.
- `scripts.build` erstellt den Production-Build.
- `scripts.lint` führt den TypeScript-Check der App aus.
- `dependencies` enthält Angular-Runtime plus `@shared/contracts`.
- `devDependencies` enthält CLI, Builder und Compiler.

### tsconfig.json

- `extends` bindet die gemeinsame Root-TSConfig ein.
- `strict: true` erzwingt striktes TypeScript.
- `types: []` hält globale Typen bewusst minimal.

### tsconfig.app.json

- Spezifische Build-Config für die App.
- `outDir` zeigt auf den Angular-Compiler-Ausgabeordner.
- `files` startet explizit bei `src/main.ts`.

## Bezug zu angular.json

- Projektname ist `web`.
- `build.options` definiert Entry-Dateien (`index`, `main`, `styles`, `polyfills`).
- `serve` referenziert die Build-Targets für `development` und `production`.
- Assets kommen aus `apps/web/public`.

## Erweiterungsempfehlung

- Neue Seiten unter `src/app/features/<feature>` anlegen.
- API-Zugriffe zentral in `src/app/core` halten.
- Wiederverwendbare UI-Bausteine in `src/app/shared` sammeln.

## Aktuelle Feature-Routen

- `/` → Dashboard
- `/login` → Auth-Login-Seite (spricht `POST /auth/login` an)
