import Fastify from 'fastify';
import cors from '@fastify/cors';
import rateLimit from '@fastify/rate-limit';
import multipart from '@fastify/multipart';
import { authRoutes } from './routes/auth';
import { brandRoutes } from './routes/brands';
import { aiRoutes } from './routes/ai';
import { colorRoutes } from './routes/colors';
import { logoRoutes } from './routes/logo';
import { exportRoutes } from './routes/exports';
import { billingRoutes } from './routes/billing';
import { authPlugin } from './plugins/auth';

const server = Fastify({
  logger: true,
});

async function start() {
  // Plugins
  await server.register(cors, {
    // Equios Suite: allow both FBC web and P&E web origins
    origin: [
      process.env.APP_URL || 'http://localhost:3000',
      process.env.PE_APP_URL || 'http://localhost:3002',
    ],
    credentials: true,
  });

  await server.register(rateLimit, {
    max: 100,
    timeWindow: '1 minute',
  });

  await server.register(multipart, {
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  });

  await server.register(authPlugin);

  // Routes
  await server.register(authRoutes, { prefix: '/auth' });
  await server.register(brandRoutes, { prefix: '/brands' });
  await server.register(aiRoutes, { prefix: '/brands' });
  await server.register(colorRoutes, { prefix: '/brands' });
  await server.register(logoRoutes, { prefix: '/brands' });
  await server.register(exportRoutes, { prefix: '/brands' });
  await server.register(billingRoutes, { prefix: '/billing' });

  // Health check
  server.get('/health', async () => ({ status: 'ok', service: 'fast-brand-creator-api' }));

  // Start
  const port = Number(process.env.PORT) || 3001;
  const host = process.env.HOST || '0.0.0.0';

  await server.listen({ port, host });
  console.log(`Fast-Brand Creator API running on ${host}:${port}`);
}

start().catch((err) => {
  server.log.error(err);
  process.exit(1);
});
