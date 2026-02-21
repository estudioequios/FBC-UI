import { WizardProgressSidebar } from '@/components/wizard/WizardProgressSidebar';
import { BrandPreviewPanel } from '@/components/wizard/BrandPreviewPanel';

interface WizardLayoutProps {
  children: React.ReactNode;
  params: { id: string };
}

export default function WizardLayout({ children, params }: WizardLayoutProps) {
  const { id: brandId } = params;

  return (
    <div className="flex h-screen overflow-hidden bg-fbc-light">
      {/* Left sidebar — step list */}
      <div className="hidden h-full lg:block">
        <WizardProgressSidebar brandId={brandId} />
      </div>

      {/* Main content — scrollable */}
      <main className="flex-1 overflow-y-auto">
        <div className="min-h-full px-6 py-10 sm:px-10">
          {children}
        </div>
      </main>

      {/* Right panel — live preview */}
      <div className="hidden h-full xl:block">
        <BrandPreviewPanel />
      </div>
    </div>
  );
}
