import { FastifyPluginAsync } from 'fastify';
import { AuthSession, LoginRequest } from '@shared/contracts';
import { AuthService } from './auth.service.js';
import { requireAuth } from './auth.guard.js';

const authService = new AuthService();

// Fastify-Plugin für Auth-Endpunkte.
export const registerAuthModule: FastifyPluginAsync = async (app) => {
  const expiresInSeconds = 60 * 60;

  // POST /auth/login
  app.post<{ Body: LoginRequest }>('/login', async (request, reply) => {
    const user = authService.validateCredentials(request.body);

    if (!user) {
      return reply.status(401).send({ message: 'Invalid credentials' });
    }

    const token = await reply.jwtSign(authService.toTokenPayload(user), {
      expiresIn: expiresInSeconds
    });

    const session: AuthSession = {
      token,
      expiresAt: new Date(Date.now() + expiresInSeconds * 1000).toISOString(),
      user
    };

    return session;
  });

  // GET /auth/me
  app.get('/me', { preHandler: requireAuth }, async (request) => {
    return request.user;
  });
};
