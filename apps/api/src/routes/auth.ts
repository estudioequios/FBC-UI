import { FastifyPluginAsync } from 'fastify';

export const authRoutes: FastifyPluginAsync = async (fastify) => {
  // POST /auth/register
  fastify.post('/register', {
    schema: {
      body: {
        type: 'object',
        required: ['email', 'password', 'name'],
        properties: {
          email: { type: 'string', format: 'email' },
          password: { type: 'string', minLength: 8 },
          name: { type: 'string', minLength: 1 },
        },
      },
    },
    handler: async (request, reply) => {
      // TODO: Supabase auth.signUp + create user in DB
      return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
    },
  });

  // POST /auth/login
  fastify.post('/login', {
    schema: {
      body: {
        type: 'object',
        required: ['email', 'password'],
        properties: {
          email: { type: 'string', format: 'email' },
          password: { type: 'string' },
        },
      },
    },
    handler: async (request, reply) => {
      // TODO: Supabase auth.signInWithPassword
      return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
    },
  });

  // POST /auth/google
  fastify.post('/google', async (request, reply) => {
    // TODO: Google OAuth callback
    return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
  });

  // POST /auth/refresh
  fastify.post('/refresh', async (request, reply) => {
    // TODO: Supabase auth.refreshSession
    return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
  });

  // POST /auth/logout
  fastify.post('/logout', async (request, reply) => {
    // TODO: Supabase auth.signOut
    return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
  });
};
