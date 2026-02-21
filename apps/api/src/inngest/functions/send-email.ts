import { inngest } from '../client';

export const sendRetentionEmail = inngest.createFunction(
  { id: 'send-retention-email' },
  { event: 'brand/export.completed' },
  async ({ event, step }) => {
    const { userId, brandId, userEmail, userPlan } = event.data;

    // Email 0h: Brand Book attached
    await step.run('send-immediate-email', async () => {
      // TODO: Send via Resend — Brand Book PDF + download link
    });

    // Email 24h: Education + upsell
    await step.sleep('wait-24h', '24h');
    await step.run('send-24h-email', async () => {
      // TODO: Send education email with pitch deck tips
    });

    // Email 72h: Only for Free users
    if (userPlan === 'free') {
      await step.sleep('wait-48h-more', '48h');
      await step.run('send-72h-email', async () => {
        // TODO: Send upsell email with 20% discount for 48h
      });
    }
  },
);
