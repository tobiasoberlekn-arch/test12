import { FastifyPluginAsync } from 'fastify';
import { CreateUserRequest } from '@shared/contracts';
import { requireAuth } from '../auth/auth.guard.js';
import { UsersService } from './users.service.js';

// Service-Instanz für dieses Modul.
// Für spätere Erweiterungen kann hier auf DI/Factory umgestellt werden.
const usersService = new UsersService();

// Fastify-Plugin für alle User-Endpunkte.
export const registerUsersModule: FastifyPluginAsync = async (app) => {
  // GET /users
  // Gibt alle aktuell bekannten User zurück.
  app.get('/', { preHandler: requireAuth }, async () => {
    return usersService.findAll();
  });

  // POST /users
  // Erstellt einen neuen User anhand des Request-Bodys.
  // Der Body-Typ wird über `CreateUserRequest` abgesichert.
  app.post<{ Body: CreateUserRequest }>('/', { preHandler: requireAuth }, async (request) => {
    return usersService.create(request.body);
  });
};
