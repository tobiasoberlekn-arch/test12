import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ApiClientService } from '../../core/api-client.service';
import { HealthResponse, User } from '@shared/contracts';

// Feature-Komponente für die Startseite.
// Sie zeigt den aktuellen API-Healthstatus und die User-Liste an.
@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  // `CommonModule` wird für strukturelle Direktiven wie `*ngIf` und `*ngFor` benötigt.
  imports: [CommonModule],
  template: `
    <section>
      <h2>Systemstatus</h2>
      <!-- Health wird nur angezeigt, wenn die Daten geladen wurden -->
      <p *ngIf="health() as h">{{ h.service }}: {{ h.status }} ({{ h.timestamp }})</p>
      <h3>Users</h3>
      <ul>
        <!-- Rendert alle User aus dem Signal-State -->
        <li *ngFor="let user of users()">{{ user.name }} - {{ user.email }}</li>
      </ul>
    </section>
  `
})
export class DashboardPageComponent implements OnInit {
  // Dependency Injection im modernen Standalone-Stil.
  private readonly api = inject(ApiClientService);

  // Reaktiver Zustand für Healthdaten.
  readonly health = signal<HealthResponse | null>(null);
  // Reaktiver Zustand für Userliste.
  readonly users = signal<User[]>([]);

  // Lädt initial die Daten vom Backend und schreibt sie in den UI-State.
  async ngOnInit(): Promise<void> {
    this.health.set(await this.api.getHealth());
    this.users.set(await this.api.listUsers());
  }
}
