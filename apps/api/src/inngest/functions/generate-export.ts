import { inngest } from '../client';

export const generateBrandBookExport = inngest.createFunction(
  { id: 'generate-brand-book-export' },
  { event: 'brand/export.requested' },
  async ({ event, step }) => {
    const { exportId, brandId, format } = event.data;

    // Step 1: Fetch brand with schema
    const brand = await step.run('fetch-brand', async () => {
      // TODO: getBrandWithSchema(brandId)
      return null;
    });

    // Step 2: Render HTML
    const html = await step.run('render-html', async () => {
      // TODO: renderBrandBookHtml(brand.schemaJson)
      return '';
    });

    // Step 3: Generate PDF with Puppeteer
    const pdfBuffer = await step.run('generate-pdf', async () => {
      // TODO: htmlToPdf(html, { format })
      return Buffer.from('');
    });

    // Step 4: If DOCX required (Pro)
    if (format === 'docx') {
      await step.run('generate-docx', async () => {
        // TODO: brandBookToDocx(brand.schemaJson)
      });
    }

    // Step 5: Upload to Supabase Storage
    const url = await step.run('upload', async () => {
      // TODO: uploadToStorage(pdfBuffer, exportId)
      return '';
    });

    // Step 6: Generate signed URL (7 days)
    const signedUrl = await step.run('sign-url', async () => {
      // TODO: getSignedUrl(url, 7 days)
      return '';
    });

    // Step 7: Update export in DB
    await step.run('update-db', async () => {
      // TODO: updateExport(exportId, { status: 'complete', signedUrl })
    });

    // Step 8: Send email
    await step.run('send-email', async () => {
      // TODO: sendExportEmail(brand.user.email, signedUrl, brand)
    });
  },
);
