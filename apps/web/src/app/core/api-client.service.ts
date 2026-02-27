import { Injectable, inject } from '@angular/core';
import { AuthSession, HealthResponse, LoginRequest, User } from '@shared/contracts';
import { AuthStateService } from './auth-state.service';

// Zentraler HTTP-Zugriffspunkt für das Frontend.
// So bleibt API-Kommunikation gebündelt und Features müssen
// keine direkten Fetch-Details kennen.
@Injectable({ providedIn: 'root' })
export class ApiClientService {
  // Basis-URL der API; kann später über Environment-Konfiguration ersetzt werden.
  private readonly baseUrl = 'http://localhost:3000';
  private readonly authState = inject(AuthStateService);

  // Holt den Healthstatus vom Backend.
  async getHealth(): Promise<HealthResponse> {
    const response = await fetch(`${this.baseUrl}/health`);
    return response.json() as Promise<HealthResponse>;
  }

  // Lädt die User-Liste vom Backend.
  async listUsers(): Promise<User[]> {
    const response = await fetch(`${this.baseUrl}/users`, {
      headers: this.authHeaders()
    });

    if (response.status === 401) {
      this.authState.clearToken();
      return [];
    }

    if (!response.ok) {
      return [];
    }

    return response.json() as Promise<User[]>;
  }

  // Sendet Login-Daten an das Auth-Modul.
  // Bei ungültigen Daten wird `null` zurückgegeben.
  async login(input: LoginRequest): Promise<AuthSession | null> {
    const response = await fetch(`${this.baseUrl}/auth/login`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json'
      },
      body: JSON.stringify(input)
    });

    if (!response.ok) {
      return null;
    }

    const session = (await response.json()) as AuthSession;
    this.authState.setToken(session.token);
    return session;
  }

  clearToken(): void {
    this.authState.clearToken();
  }

  private authHeaders(): HeadersInit {
    const token = this.authState.getValidToken();

    if (!token) {
      return {};
    }

    return {
      authorization: `Bearer ${token}`
    };
  }
}
