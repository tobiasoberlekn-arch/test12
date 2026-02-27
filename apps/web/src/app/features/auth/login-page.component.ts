import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthSession } from '@shared/contracts';
import { ApiClientService } from '../../core/api-client.service';

// Einfache Login-Seite für den modularen Starter.
@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section>
      <h2>Login</h2>

      <form (ngSubmit)="submit()">
        <label>
          E-Mail
          <input type="email" [(ngModel)]="email" name="email" required />
        </label>

        <label>
          Passwort
          <input type="password" [(ngModel)]="password" name="password" required />
        </label>

        <button type="submit">Einloggen</button>
      </form>

      <p *ngIf="error()" style="color: #b00020">{{ error() }}</p>

      <div *ngIf="session() as s">
        <h3>Session</h3>
        <p>User: {{ s.user.name }} ({{ s.user.email }})</p>
        <p>Token: {{ s.token }}</p>
        <p>Ablauf: {{ s.expiresAt }}</p>
        <button type="button" (click)="logout()">Logout</button>
      </div>
    </section>
  `
})
export class LoginPageComponent {
  private readonly api = inject(ApiClientService);

  email = 'admin@example.com';
  password = 'secret123';

  readonly session = signal<AuthSession | null>(null);
  readonly error = signal<string | null>(null);

  async submit(): Promise<void> {
    this.error.set(null);

    const result = await this.api.login({
      email: this.email,
      password: this.password
    });

    if (!result) {
      this.session.set(null);
      this.error.set('Login fehlgeschlagen. Bitte Zugangsdaten prüfen.');
      return;
    }

    this.session.set(result);
  }

  logout(): void {
    this.api.clearToken();
    this.session.set(null);
  }
}
