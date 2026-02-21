import {
  pgTable,
  uuid,
  text,
  timestamp,
  jsonb,
  boolean,
  unique,
} from 'drizzle-orm/pg-core';

// ---------------------------------------------------------------------------
// users
// ---------------------------------------------------------------------------
export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  name: text('name'),
  plan: text('plan', { enum: ['free', 'pro'] })
    .default('free')
    .notNull(),
  stripeCustomerId: text('stripe_customer_id').unique(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// ---------------------------------------------------------------------------
// brands
// ---------------------------------------------------------------------------
export const brands = pgTable('brands', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  name: text('name').notNull(),
  // Industry/sector: captured at creation modal and in Step 1 (brief)
  industry: text('industry'),
  status: text('status', { enum: ['draft', 'complete'] })
    .default('draft')
    .notNull(),
  currentStep: text('current_step').default('brief').notNull(),
  schemaJson: jsonb('schema_json'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// ---------------------------------------------------------------------------
// brand_steps — modular per-step storage
//
// Column names match the Supabase client queries used throughout the app:
//   step         — wizard step key  (brief | style | colors | …)
//   step_data    — JSONB payload for that step
//   completed_at — timestamp set when the user finishes the step
// ---------------------------------------------------------------------------
export const brandSteps = pgTable(
  'brand_steps',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    brandId: uuid('brand_id')
      .references(() => brands.id, { onDelete: 'cascade' })
      .notNull(),
    step: text('step').notNull(),
    stepData: jsonb('step_data'),
    completedAt: timestamp('completed_at', { withTimezone: true }),
  },
  (t) => ({
    uniq: unique().on(t.brandId, t.step),
  }),
);

// ---------------------------------------------------------------------------
// exports
// ---------------------------------------------------------------------------
export const exports = pgTable('exports', {
  id: uuid('id').primaryKey().defaultRandom(),
  brandId: uuid('brand_id')
    .references(() => brands.id)
    .notNull(),
  userId: uuid('user_id')
    .references(() => users.id)
    .notNull(),
  format: text('format', {
    enum: ['pdf_watermarked', 'pdf_clean', 'docx', 'assets_zip'],
  }).notNull(),
  status: text('status', {
    enum: ['pending', 'processing', 'complete', 'error'],
  })
    .default('pending')
    .notNull(),
  storageUrl: text('storage_url'),
  signedUrl: text('signed_url'),
  signedUrlExpiresAt: timestamp('signed_url_expires_at'),
  planAtExport: text('plan_at_export').notNull(),
  jobId: text('job_id'),
  errorMsg: text('error_msg'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// ---------------------------------------------------------------------------
// subscriptions
// ---------------------------------------------------------------------------
export const subscriptions = pgTable('subscriptions', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id')
    .references(() => users.id)
    .notNull()
    .unique(),
  stripeSubscriptionId: text('stripe_subscription_id').notNull().unique(),
  stripePriceId: text('stripe_price_id').notNull(),
  status: text('status').notNull(),
  currentPeriodEnd: timestamp('current_period_end').notNull(),
  cancelAtPeriodEnd: boolean('cancel_at_period_end').default(false).notNull(),
  stripeCustomerId: text('stripe_customer_id'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
