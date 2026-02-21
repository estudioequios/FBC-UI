'use client';

import { WizardProgressSidebar } from '@/components/wizard/WizardProgressSidebar';
import { BrandPreviewPanel }      from '@/components/wizard/BrandPreviewPanel';
import { WizardHydrator }         from '@/components/wizard/WizardHydrator';
import { useWizardStore }         from '@/store/wizard';

interface WizardLayoutProps {
  children: React.ReactNode;
  params:   { id: string };
}

export default function WizardLayout({ children, params }: WizardLayoutProps) {
  const { id: brandId } = params;

  // Read brand name directly from store (populated by WizardHydrator)
  const brandName = useWizardStore((s) => s.brandName);

  return (
    <div className="flex h-screen overflow-hidden bg-fbc-light">

      {/* Invisible hydrator — loads brand data into Zustand on mount */}
      <WizardHydrator brandId={brandId} />

      {/* Left sidebar — step list */}
      <div className="hidden h-full lg:block">
        <WizardProgressSidebar brandId={brandId} brandName={brandName} />
      </div>

      {/* Main content — scrollable */}
      <main className="flex-1 overflow-y-auto">
        <div className="min-h-full px-6 py-10 sm:px-10">
          {children}
        </div>
      </main>

      {/* Right panel — live brand preview */}
      <div className="hidden h-full xl:block">
        <BrandPreviewPanel />
      </div>
    </div>
  );
}
