import { Injectable } from '@angular/core';

// Zentraler Auth-Zustand für Token-basierte Anmeldung im Frontend.
@Injectable({ providedIn: 'root' })
export class AuthStateService {
  private readonly tokenStorageKey = 'auth_token';

  isAuthenticated(): boolean {
    return this.getValidToken() !== null;
  }

  setToken(token: string): void {
    localStorage.setItem(this.tokenStorageKey, token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenStorageKey);
  }

  getValidToken(): string | null {
    const token = this.getToken();

    if (!token) {
      return null;
    }

    if (this.isTokenExpired(token)) {
      this.clearToken();
      return null;
    }

    return token;
  }

  clearToken(): void {
    localStorage.removeItem(this.tokenStorageKey);
  }

  private isTokenExpired(token: string): boolean {
    const payload = this.parseJwtPayload(token);

    if (!payload || typeof payload.exp !== 'number') {
      return true;
    }

    return payload.exp * 1000 <= Date.now();
  }

  private parseJwtPayload(token: string): { exp?: number } | null {
    const segments = token.split('.');

    if (segments.length !== 3) {
      return null;
    }

    try {
      const base64Url = segments[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const normalized = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=');
      const json = atob(normalized);

      return JSON.parse(json) as { exp?: number };
    } catch {
      return null;
    }
  }
}
