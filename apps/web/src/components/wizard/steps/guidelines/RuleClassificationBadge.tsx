'use client';

import type { GuidelineClassification } from '@fbc/types';

interface Props {
  classification: GuidelineClassification;
}

const CONFIG: Record<GuidelineClassification, { label: string; cls: string; icon: string }> = {
  critica:         { label: 'Crítica',        cls: 'bg-red-50 text-red-700 border-red-200',         icon: '🔴' },
  recomendacion:   { label: 'Recomendación',  cls: 'bg-yellow-50 text-yellow-700 border-yellow-200', icon: '🟡' },
  ajustable:       { label: 'Ajustable',      cls: 'bg-blue-50 text-blue-700 border-blue-200',       icon: '🔵' },
};

export function RuleClassificationBadge({ classification }: Props) {
  const { label, cls, icon } = CONFIG[classification];
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[9px] font-semibold ${cls}`}>
      <span>{icon}</span>
      {label}
    </span>
  );
}
