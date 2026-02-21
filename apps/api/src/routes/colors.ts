import { FastifyPluginAsync } from 'fastify';

export const colorRoutes: FastifyPluginAsync = async (fastify) => {
  // POST /brands/:id/colors/generate
  fastify.post('/:id/colors/generate', {
    schema: {
      body: {
        type: 'object',
        required: ['primaryHex'],
        properties: {
          primaryHex: { type: 'string', pattern: '^#[A-Fa-f0-9]{6}$' },
        },
      },
    },
    handler: async (request, reply) => {
      // TODO: Call generatePalette() from @fbc/brand-schema
      // TODO: Validate WCAG AA
      // TODO: Save to brand_steps['colors']
      return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
    },
  });
};
