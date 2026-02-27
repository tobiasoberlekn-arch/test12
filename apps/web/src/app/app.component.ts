import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

// Root-Komponente der Angular-App.
// Sie stellt den globalen Shell-Rahmen bereit und rendert über `router-outlet`
// die jeweils aktive Feature-Seite.
@Component({
  // HTML-Tag, mit dem die Root-Komponente im `index.html` eingebunden wird.
  selector: 'app-root',
  // Standalone-Komponente: kein NgModule notwendig.
  standalone: true,
  // Benötigte Angular-Bausteine für das Template.
  imports: [RouterOutlet],
  // Minimaler Shell-Container für Seiteninhalt.
  template: `
    <main class="shell">
      <h1>Modular Angular + Node</h1>
      <router-outlet></router-outlet>
    </main>
  `,
  // Lokale Styles gelten nur für diese Komponente.
  styles: [
    `
      .shell {
        /* Lesbare Content-Breite für Desktop und Laptop */
        max-width: 960px;
        /* Horizontal zentrieren */
        margin: 0 auto;
        /* Innenabstand für angenehme Lesbarkeit */
        padding: 24px;
      }
    `
  ]
})
export class AppComponent {}
