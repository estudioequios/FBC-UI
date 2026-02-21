import { FastifyPluginAsync } from 'fastify';

export const billingRoutes: FastifyPluginAsync = async (fastify) => {
  // POST /billing/checkout — Create Stripe Checkout Session
  fastify.post('/checkout', {
    schema: {
      body: {
        type: 'object',
        required: ['priceId', 'successUrl', 'cancelUrl'],
        properties: {
          priceId: { type: 'string' },
          successUrl: { type: 'string', format: 'uri' },
          cancelUrl: { type: 'string', format: 'uri' },
        },
      },
    },
    handler: async (request, reply) => {
      // TODO: Create Stripe Checkout Session
      return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
    },
  });

  // POST /billing/portal — Stripe Customer Portal
  fastify.post('/portal', async (request, reply) => {
    // TODO: Create Stripe Customer Portal session
    return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
  });

  // POST /billing/webhook — Stripe Webhooks
  fastify.post('/webhook', {
    config: { rawBody: true },
    handler: async (request, reply) => {
      // TODO: Validate Stripe signature
      // TODO: Handle: checkout.session.completed, customer.subscription.deleted,
      //       customer.subscription.updated, invoice.payment_failed
      return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
    },
  });
};
