import { FastifyPluginAsync } from 'fastify';

export const logoRoutes: FastifyPluginAsync = async (fastify) => {
  // POST /brands/:id/logo/upload — Pro only
  fastify.post('/:id/logo/upload', async (request, reply) => {
    // TODO: Check plan === 'pro'
    // TODO: Handle multipart upload (SVG/PNG, max 5MB)
    // TODO: Upload to Supabase Storage
    // TODO: Generate white/black variants
    return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
  });

  // POST /brands/:id/logo/generate — Free logomark
  fastify.post('/:id/logo/generate', {
    schema: {
      body: {
        type: 'object',
        required: ['shape', 'fontWeight'],
        properties: {
          shape: { type: 'string', enum: ['circle', 'square', 'hex'] },
          fontWeight: { type: 'string' },
        },
      },
    },
    handler: async (request, reply) => {
      // TODO: Generate SVG logomark from initials
      // TODO: Create color, white, black variants
      // TODO: Upload to Supabase Storage
      return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
    },
  });
};
