import { FastifyPluginAsync } from 'fastify';

export const exportRoutes: FastifyPluginAsync = async (fastify) => {
  // POST /brands/:id/exports — Create export job
  fastify.post('/:id/exports', {
    schema: {
      body: {
        type: 'object',
        required: ['format'],
        properties: {
          format: { type: 'string', enum: ['pdf_watermarked', 'pdf_clean', 'docx', 'assets_zip'] },
        },
      },
    },
    handler: async (request, reply) => {
      // TODO: Validate plan vs format (clean/docx/zip = Pro only)
      // TODO: Create export record in DB
      // TODO: Dispatch Inngest job
      return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
    },
  });

  // GET /brands/:id/exports/:exportId — Check status
  fastify.get('/:id/exports/:exportId', async (request, reply) => {
    // TODO: Query export by id, return status
    return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
  });

  // GET /brands/:id/exports/:exportId/url — Get signed download URL
  fastify.get('/:id/exports/:exportId/url', async (request, reply) => {
    // TODO: Return signed URL if status=complete
    return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
  });
};
