import { FastifyPluginAsync } from 'fastify';

export const aiRoutes: FastifyPluginAsync = async (fastify) => {
  // POST /brands/:id/ai/taglines — Generate 3 taglines
  fastify.post('/:id/ai/taglines', async (request, reply) => {
    // TODO: Validate steps brief, style, voice completed
    // TODO: Check rate limit (Free: 3/brand, Pro: unlimited)
    // TODO: Call Claude API with tagline prompt
    // TODO: Parse XML response
    return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
  });

  // POST /brands/:id/ai/voice — Generate voice profile
  fastify.post('/:id/ai/voice', {
    schema: {
      body: {
        type: 'object',
        required: ['quizAnswers'],
        properties: {
          quizAnswers: { type: 'array', items: { type: 'string' }, minItems: 5, maxItems: 5 },
        },
      },
    },
    handler: async (request, reply) => {
      // TODO: Check rate limit (Free: 1/brand, Pro: 3/brand)
      // TODO: Call Claude API with voice prompt
      // TODO: Parse XML response
      return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
    },
  });

  // POST /brands/:id/ai/taglines/:index/select — Select a tagline
  fastify.post('/:id/ai/taglines/:index/select', async (request, reply) => {
    // TODO: Save selected tagline to brand_steps['tagline']
    return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
  });
};
