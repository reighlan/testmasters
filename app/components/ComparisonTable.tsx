import type { ComparisonMetric } from '@/data/competitors';
import { Check, X, Minus } from 'lucide-react';

interface ComparisonTableProps {
  metrics: ComparisonMetric[];
  competitorName: string;
}

export default function ComparisonTable({ metrics, competitorName }: ComparisonTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="tm-comparison-table">
        <thead>
          <tr>
            <th className="w-1/4">Feature</th>
            <th className="highlight-col w-[37.5%]">TestMasters</th>
            <th className="w-[37.5%]">{competitorName}</th>
          </tr>
        </thead>
        <tbody>
          {metrics.map((m, i) => (
            <tr key={i}>
              <td className="font-semibold text-[var(--tm-navy)] font-body">{m.metric}</td>
              <td className="highlight-col">
                <div className="flex items-start gap-2">
                  {m.winner === 'testmasters' && <Check className="w-4 h-4 text-[var(--tm-success)] shrink-0 mt-0.5" />}
                  {m.winner === 'tie' && <Minus className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />}
                  {m.winner === 'competitor' && <X className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />}
                  <div>
                    <span className="font-body text-sm">{m.testmasters}</span>
                    {m.note && m.winner === 'testmasters' && (
                      <p className="text-xs text-[var(--tm-text-light)] mt-0.5">{m.note}</p>
                    )}
                  </div>
                </div>
              </td>
              <td>
                <div className="flex items-start gap-2">
                  {m.winner === 'competitor' && <Check className="w-4 h-4 text-[var(--tm-success)] shrink-0 mt-0.5" />}
                  {m.winner === 'tie' && <Minus className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />}
                  {m.winner === 'testmasters' && <X className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />}
                  <div>
                    <span className="font-body text-sm">{m.competitor}</span>
                    {m.note && m.winner === 'competitor' && (
                      <p className="text-xs text-[var(--tm-text-light)] mt-0.5">{m.note}</p>
                    )}
                  </div>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
