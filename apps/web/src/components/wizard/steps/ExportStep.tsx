'use client';

export function ExportStep() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-fbc-dark">Exportar Brand Book</h2>
        <p className="mt-1 text-fbc-gray">
          Descarga tu Brand Book en el formato que prefieras.
        </p>
      </div>
      {/* TODO: Free: PDF with watermark. Pro: PDF clean + DOCX + ZIP assets. Upsell modal. */}
    </div>
  );
}
