'use client';

interface Props {
  completedSteps: number;
  totalSteps:     number;
  primaryColor:   string;
}

type Grade = 'A+' | 'A' | 'B' | 'C';

function computeGrade(pct: number): { grade: Grade; color: string; bg: string; desc: string } {
  if (pct >= 90) return { grade: 'A+', color: 'text-green-700',  bg: 'bg-green-50',  desc: 'Identidad completa y coherente' };
  if (pct >= 75) return { grade: 'A',  color: 'text-blue-700',   bg: 'bg-blue-50',   desc: 'Identidad sólida, detalles opcionales' };
  if (pct >= 50) return { grade: 'B',  color: 'text-yellow-700', bg: 'bg-yellow-50', desc: 'Buena base, faltan algunos pasos' };
  return              { grade: 'C',  color: 'text-red-700',    bg: 'bg-red-50',    desc: 'Completa los pasos restantes' };
}

export function QualityScoreCard({ completedSteps, totalSteps, primaryColor }: Props) {
  const pct   = Math.round((completedSteps / totalSteps) * 100);
  const grade = computeGrade(pct);

  return (
    <div className={`flex items-center justify-between rounded-xl border ${grade.bg} px-5 py-4`}>
      <div>
        <p className="text-xs uppercase tracking-wider text-gray-500">Calidad de identidad</p>
        <p className={`text-3xl font-black ${grade.color}`}>{grade.grade}</p>
        <p className={`text-xs font-medium ${grade.color}`}>{grade.desc}</p>
      </div>

      <div className="text-right">
        {/* Progress ring (CSS only) */}
        <div className="relative flex h-16 w-16 items-center justify-center">
          <svg className="absolute inset-0 -rotate-90" viewBox="0 0 56 56">
            <circle cx="28" cy="28" r="24" fill="none" stroke="#e5e7eb" strokeWidth="4" />
            <circle
              cx="28" cy="28" r="24"
              fill="none"
              stroke={primaryColor}
              strokeWidth="4"
              strokeDasharray={`${2 * Math.PI * 24}`}
              strokeDashoffset={`${2 * Math.PI * 24 * (1 - pct / 100)}`}
              strokeLinecap="round"
            />
          </svg>
          <span className="text-sm font-bold text-fbc-dark">{pct}%</span>
        </div>
        <p className="text-[10px] text-fbc-gray">{completedSteps}/{totalSteps} pasos</p>
      </div>
    </div>
  );
}
