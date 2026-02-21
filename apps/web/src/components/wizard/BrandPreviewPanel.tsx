'use client';

import { useWizardStore } from '@/store/wizard';

export function BrandPreviewPanel() {
  const { steps } = useWizardStore();

  const briefData = steps.brief?.data;
  const colorsData = steps.colors?.data;
  const typographyData = steps.typography?.data;

  return (
    <div className="flex flex-col gap-6 p-4">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-fbc-gray">
        Preview
      </h3>

      {/* Company name */}
      {briefData && 'name' in briefData && (
        <div className="text-2xl font-bold text-fbc-dark">
          {(briefData as { name: string }).name}
        </div>
      )}

      {/* Color palette swatches */}
      {colorsData && 'primaryHex' in colorsData && (
        <div className="flex gap-2">
          <div
            className="h-8 w-8 rounded-full"
            style={{ backgroundColor: (colorsData as { primaryHex: string }).primaryHex }}
          />
          {/* TODO: Show full palette */}
        </div>
      )}

      {/* Typography preview */}
      {typographyData && 'headingFont' in typographyData && (
        <div className="text-sm text-fbc-gray">
          {(typographyData as { headingFont: string }).headingFont} +{' '}
          {(typographyData as { bodyFont: string }).bodyFont}
        </div>
      )}
    </div>
  );
}
