import { FastifyPluginAsync, FastifyRequest } from 'fastify';
import fp from 'fastify-plugin';
import { createClient } from '@supabase/supabase-js';

declare module 'fastify' {
  interface FastifyRequest {
    user: {
      id: string;
      email: string;
      plan: 'free' | 'pro';
    };
  }
}

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

const authPluginFn: FastifyPluginAsync = async (fastify) => {
  fastify.decorateRequest('user', null);

  fastify.addHook('onRequest', async (request: FastifyRequest, reply) => {
    // Skip auth for public routes and pe-export with HMAC token (Phase 2 deep-link)
    if (
      request.url.startsWith('/auth/') ||
      request.url === '/health' ||
      (request.url.includes('/pe-export') && request.url.includes('export_token='))
    ) {
      return;
    }

    const authHeader = request.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      return reply.status(401).send({ error: 'Missing authorization', code: 'UNAUTHORIZED', statusCode: 401 });
    }

    const token = authHeader.slice(7);

    const { data: { user }, error } = await supabase.auth.getUser(token);
    if (error || !user) {
      return reply.status(401).send({ error: 'Invalid token', code: 'UNAUTHORIZED', statusCode: 401 });
    }

    // TODO: Fetch user plan from DB
    request.user = {
      id: user.id,
      email: user.email!,
      plan: 'free',
    };
  });
};

export const authPlugin = fp(authPluginFn, { name: 'auth' });
