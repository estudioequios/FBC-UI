interface PreviewPageProps {
  params: { id: string };
}

export default function PreviewPage({ params }: PreviewPageProps) {
  return (
    <main className="min-h-screen bg-fbc-light p-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold text-fbc-dark">Brand Book Preview</h1>
        <p className="mt-2 text-fbc-gray">Brand ID: {params.id}</p>
        {/* TODO: Full brand book paginated preview */}
      </div>
    </main>
  );
}
