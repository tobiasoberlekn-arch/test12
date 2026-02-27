import { AuthTokenPayload, LoginRequest, User } from '@shared/contracts';

// In-Memory-Basismenge für Demo-Login.
// In produktiven Systemen werden User/Passwörter aus einer sicheren Persistenz geladen.
const authUsers: Array<User & { password: string }> = [
  {
    id: 'u-admin',
    email: 'admin@example.com',
    name: 'Admin User',
    password: 'secret123'
  }
];

// Kapselt Auth-Logik getrennt von HTTP-Transport.
export class AuthService {
  validateCredentials(input: LoginRequest): User | null {
    const match = authUsers.find((entry) => entry.email === input.email && entry.password === input.password);

    if (!match) {
      return null;
    }

    return {
      id: match.id,
      email: match.email,
      name: match.name
    };
  }

  toTokenPayload(user: User): AuthTokenPayload {
    return {
      sub: user.id,
      email: user.email,
      name: user.name
    };
  }
}
