# Draw.io Diagramme

Öffne die Dateien in [draw.io / diagrams.net](https://app.diagrams.net/) über **File → Open From → Device**.

## Enthaltene Diagramme

- `architecture-overview.drawio` — Gesamtarchitektur (Web, API, Shared)
- `module-boundaries.drawio` — modulare Schnittgrenzen in Frontend/Backend
- `deployment.drawio` — einfaches Deployment- und Laufzeitbild

## Anpassung

- Module duplizieren für neue Domänen (`billing`, `orders`, `auth`)
- Nur über definierte Contracts kommunizieren
- Shared-Pakete ohne Infrastrukturabhängigkeiten halten
