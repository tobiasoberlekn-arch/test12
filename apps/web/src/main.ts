import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app/app.component';
import { appRoutes } from './app/app.routes';

// Einstiegspunkt der Angular-Anwendung.
// Hier wird die Root-Komponente gebootstrapped und das Routing global registriert.
// Dadurch bleibt die Initialisierung zentral und später leicht erweiterbar
// (z. B. für globale Provider wie HTTP-Interceptors, i18n oder Logging).
bootstrapApplication(AppComponent, {
  // `provideRouter` bindet die Route-Definitionen aus `app.routes.ts` ein.
  providers: [provideRouter(appRoutes)]
  // Fehler beim Bootstrap werden bewusst zentral geloggt,
  // um Startprobleme in Entwicklung und Deployment sichtbar zu machen.
}).catch((error) => console.error(error));
