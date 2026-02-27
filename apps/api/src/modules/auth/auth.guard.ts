import { FastifyReply, FastifyRequest } from 'fastify';

// Schützt Endpunkte per JWT-Validierung.
export async function requireAuth(request: FastifyRequest, reply: FastifyReply): Promise<void> {
  try {
    await request.jwtVerify();
  } catch {
    await reply.status(401).send({ message: 'Unauthorized' });
  }
}
