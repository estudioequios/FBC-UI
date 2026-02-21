import { FastifyPluginAsync } from 'fastify';

export const brandRoutes: FastifyPluginAsync = async (fastify) => {
  // POST /brands — Create new brand
  fastify.post('/', {
    schema: {
      body: {
        type: 'object',
        required: ['name', 'industry'],
        properties: {
          name: { type: 'string', minLength: 1 },
          industry: { type: 'string', minLength: 1 },
        },
      },
    },
    handler: async (request, reply) => {
      // TODO: Create brand in DB, initialize brand_schema.json
      return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
    },
  });

  // GET /brands — List user's brands
  fastify.get('/', async (request, reply) => {
    // TODO: Query brands where userId = request.user.id
    return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
  });

  // GET /brands/:id — Get full brand with steps
  fastify.get('/:id', async (request, reply) => {
    // TODO: Query brand + all brand_steps + schemaJson
    return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
  });

  // PATCH /brands/:id/steps/:stepKey — Save step data
  fastify.patch('/:id/steps/:stepKey', {
    schema: {
      body: {
        type: 'object',
        required: ['data', 'completed'],
        properties: {
          data: { type: 'object' },
          completed: { type: 'boolean' },
        },
      },
    },
    handler: async (request, reply) => {
      // TODO: Upsert brand_steps, merge into schemaJson
      return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
    },
  });

  // DELETE /brands/:id — Soft delete
  fastify.delete('/:id', async (request, reply) => {
    // TODO: Set status=deleted (soft delete)
    return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
  });
};
