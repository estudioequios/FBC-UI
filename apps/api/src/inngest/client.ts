import { Inngest } from 'inngest';

export const inngest = new Inngest({
  id: 'fast-brand-creator',
  eventKey: process.env.INNGEST_EVENT_KEY,
});

export type BrandExportEvent = {
  name: 'brand/export.requested';
  data: {
    exportId: string;
    brandId: string;
    userId: string;
    format: 'pdf_watermarked' | 'pdf_clean' | 'docx' | 'assets_zip';
  };
};
