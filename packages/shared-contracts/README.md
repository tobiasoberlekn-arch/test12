# Shared Contracts Konfigurations-Dokumentation

Dieses Paket definiert gemeinsame Datentypen zwischen Frontend und Backend.

## Dateien

### package.json

- Paketname `@shared/contracts` wird über Workspace intern aufgelöst.
- `main`/`types` zeigen auf Build-Artefakte in `dist`.
- `scripts.build` erzeugt JavaScript + Typdefinitionen.
- `scripts.lint` prüft rein statisch ohne Output.

### tsconfig.json

- Erbt Basiseinstellungen aus der Root-TSConfig.
- `rootDir: "src"` hält den Quellbereich klar abgegrenzt.
- `outDir: "dist"` trennt Build-Ergebnisse vom Source-Code.
- `declaration: true` erzeugt `.d.ts` Dateien für Consumer.

## Richtlinien

- Nur Interfaces/Typen/DTOs exportieren.
- Keine Infrastrukturabhängigkeiten (DB, HTTP, Frameworks) einführen.
- Änderungen an Contracts als Breaking Change behandeln.
