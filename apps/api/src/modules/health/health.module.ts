import { FastifyPluginAsync } from 'fastify';
import { nowIso } from '@shared/utils';
import { HealthResponse } from '@shared/contracts';

// Fastify-Plugin für den Health-Bereich.
// Kapselt alle Endpunkte, die den Betriebsstatus der API melden.
export const registerHealthModule: FastifyPluginAsync = async (app) => {
  // GET /health
  // Liefert eine minimal stabile Antwort für Monitoring/Readiness.
  app.get('/', async (): Promise<HealthResponse> => {
    return {
      status: 'ok',
      service: 'api',
      // Zeitstempel über shared utility, damit Format konsistent bleibt.
      timestamp: nowIso()
    };
  });
};
