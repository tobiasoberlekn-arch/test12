import { CreateUserRequest, User } from '@shared/contracts';

// Einfache In-Memory-Ablage für Demo/MVP.
// In produktiven Szenarien würde hier ein Repository/DB-Layer stehen.
const usersStore: User[] = [];

// Kapselt die User-Businesslogik getrennt von HTTP-Routen.
export class UsersService {
  // Liefert alle User aus dem aktuellen Store.
  findAll(): User[] {
    return usersStore;
  }

  // Erstellt einen neuen User und speichert ihn im Store.
  create(input: CreateUserRequest): User {
    // `crypto.randomUUID()` erzeugt eine kollisionsarme technische ID.
    const user: User = {
      id: crypto.randomUUID(),
      email: input.email,
      name: input.name
    };

    // Persistiert den User in der In-Memory-Liste.
    usersStore.push(user);
    // Gibt den erzeugten Datensatz direkt zurück (typisches POST-Verhalten).
    return user;
  }
}
