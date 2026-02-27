# Shared Utils Konfigurations-Dokumentation

Dieses Paket enthält framework-unabhängige Hilfsfunktionen.

## Dateien

### package.json

- Paketname `@shared/utils` wird intern per Workspace genutzt.
- `main` und `types` referenzieren den Build-Output.
- Build/Lint erfolgen über TypeScript-Skripte.

### tsconfig.json

- Erbt globale Compiler-Regeln.
- `rootDir` ist auf `src` begrenzt.
- `outDir` schreibt Artefakte in `dist`.
- `declaration: true` ermöglicht typisierte Verwendung in anderen Paketen.

## Richtlinien

- Utilities deterministisch und seiteneffektarm halten.
- Keine app-spezifische Businesslogik in dieses Paket legen.
- Exporte klein und stabil halten, um Wiederverwendung zu erleichtern.
