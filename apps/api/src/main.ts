import Fastify from 'fastify';
import cors from '@fastify/cors';
import jwt from '@fastify/jwt';
import { registerAuthModule } from './modules/auth/auth.module.js';
import { registerHealthModule } from './modules/health/health.module.js';
import { registerUsersModule } from './modules/users/users.module.js';

// Erstellt die Fastify-App mit aktiviertem Logger.
// Der Logger hilft bei Observability (Requests, Fehler, Startup-Infos).
const app = Fastify({ logger: true });

// Aktiviert CORS für lokale Entwicklung und flexible Frontend-Anbindung.
// In Produktion sollte `origin` restriktiver konfiguriert werden.
await app.register(cors, {
  origin: true
});

await app.register(jwt, {
  secret: process.env.JWT_SECRET ?? 'dev-super-secret-change-me'
});

// Registriert das Health-Modul unter `/health`.
// Alle Routen des Moduls sind damit sauber gekapselt prefix-basiert erreichbar.
await app.register(registerHealthModule, { prefix: '/health' });
// Registriert das Users-Modul unter `/users`.
await app.register(registerUsersModule, { prefix: '/users' });
// Registriert das Auth-Modul unter `/auth`.
await app.register(registerAuthModule, { prefix: '/auth' });

// Liest den Port aus der Umgebung, mit sinnvollem Default für lokale Entwicklung.
const port = Number(process.env.PORT ?? 3000);

// Startet den HTTP-Server auf allen Interfaces (Docker/Kubernetes-freundlich).
// Fehler beim Start werden geloggt und beenden den Prozess explizit.
app.listen({ port, host: '0.0.0.0' }).catch((error) => {
  app.log.error(error);
  process.exit(1);
});
