# Hosting + DB Preisübersicht

Stand: 27.02.2026

> Hinweis: Preise können sich jederzeit ändern. Diese Übersicht ist eine kompakte Orientierung für dein Angular + Node.js Projekt mit Datenbank.

## Schnellvergleich (Einstieg)

| Anbieter | Hosting | DB | Einstiegspreis (ca.) | Geeignet für |
|---|---|---|---:|---|
| Railway | App-Hosting integriert | PostgreSQL integrierbar | Free: $0 (Trial), Hobby: $5 Mindestumsatz, Pro: $20 Mindestumsatz | Side-Projects, schnelle Deploys |
| Render | Web/API + Managed Postgres | Render Postgres | Web: ab $7/Monat, Postgres: ab $6/Monat | Einfacher Full-Stack Betrieb |
| Supabase | Backend/DB-first (Postgres + Auth + Storage) | Inklusive Postgres | Free: $0, Pro: ab $25/Monat | Schneller Produktstart mit viel Backend out-of-the-box |
| Neon | Serverless Postgres | Postgres spezialisiert | Free: $0, Launch: usage-basiert (typisch ab ~$15/Monat) | Moderne Postgres-Workloads, Branching |
| Fly.io | App-Hosting + Managed Postgres möglich | Managed Postgres / Volumes | Shared VM grob ab ~$1.94/Monat (256MB) + Nutzung | Multi-Region, mehr Kontrolle |
| Hetzner Cloud | VM/IaaS (self-managed) | DB selbst betreiben oder extern | ab €3.49/Monat (Server) + Storage | Sehr gutes Preis/Leistung, mehr Eigenbetrieb |

## Anbieter im Detail

### 1) Railway
Quelle: https://railway.com/pricing

- Free: $0/Monat, Start mit Trial-Credits (laut Seite $5 Trial, danach $1/Monat auf Free)
- Hobby: $5 Mindestumsatz/Monat (inkl. $5 Usage-Credits)
- Pro: $20 Mindestumsatz/Monat (inkl. $20 Usage-Credits)
- Usage-Rates (laut Seite):
  - CPU: $0.00000772 pro vCPU-Sekunde
  - RAM: $0.00000386 pro GB-Sekunde
  - Volume: $0.00000006 pro GB-Sekunde
  - Egress: $0.05 pro GB

### 2) Render
Quelle: https://render.com/pricing

- Workspace Plan:
  - Hobby: $0 pro User/Monat (+ Compute)
  - Professional: $19 pro User/Monat (+ Compute)
  - Organization: $29 pro User/Monat (+ Compute)
- Web Services:
  - Starter: $7/Monat
  - Standard: $25/Monat
- Managed Postgres:
  - Free: $0 (30 Tage Limit)
  - Basic-256MB: $6/Monat
  - Basic-1GB: $19/Monat
  - Pro-4GB: $55/Monat
- Zusatzstorage Postgres: laut Seite kostenpflichtig (z. B. $0.30/GB)

### 3) Supabase
Quelle: https://supabase.com/pricing

- Free: $0/Monat
  - 500MB DB, 50k MAU, 5GB Egress
- Pro: ab $25/Monat
  - inkl. $10 Compute Credits
  - 8GB Disk inkl., danach $0.125/GB
- Team: ab $599/Monat
- Compute Add-ons laut Seite z. B. Micro $10, Small $15, Medium $60

### 4) Neon
Quelle: https://neon.com/pricing

- Free: $0/Monat
  - 100 Projekte, 100 CU-hours/Projekt, 0.5GB/Projekt
- Launch: usage-basiert (typische Anzeige: ~$15/Monat)
  - $0.106 pro CU-hour
  - $0.35 pro GB-Monat Storage
- Scale: usage-basiert (typische Anzeige: ~$701/Monat bei High-Load-Referenz)
  - $0.222 pro CU-hour
  - $0.35 pro GB-Monat Storage

### 5) Fly.io
Quelle: https://fly.io/docs/about/pricing/

- Compute ist usage-basiert; Beispiel shared-cpu-1x:
  - 256MB: ~ $1.94/Monat
  - 512MB: ~ $3.19/Monat
  - 1GB: ~ $5.70/Monat
- Volumes: $0.15/GB/Monat
- Managed Postgres: separat, planabhängig (siehe Fly MPG pricing)

### 6) Hetzner Cloud
Quelle: https://www.hetzner.com/cloud/

- Shared Cost-Optimized ab €3.49/Monat
- Shared Regular ab €4.99/Monat
- Dedicated General Purpose ab €12.49/Monat
- Volumes: €0.044 pro GB/Monat
- Backups: 20% des Instanzpreises

## Meine Empfehlung für dein aktuelles Projekt

- **Einfach + schnell (inkl. DB):** Railway oder Render
- **DB-first + schnell skalierend:** Supabase oder Neon
- **Günstig mit mehr Eigenbetrieb:** Hetzner + self-managed Postgres (oder Neon/Supabase extern)

## Update-Notiz

Wenn du "update hosting preise" schreibst, aktualisiere ich diese Datei mit den neuesten öffentlich verfügbaren Preisen und passe den Stand oben an.
