import Link from 'next/link';
import type { Competitor, ComparisonMetric } from '@/data/competitors';
import { testmastersData, getComparisonMetrics } from '@/data/competitors';
import ComparisonTable from './ComparisonTable';
import { Award, CheckCircle, XCircle, TrendingUp, DollarSign, Clock, Users, ArrowRight, AlertTriangle } from 'lucide-react';

interface ComparisonPageProps {
  competitors: Competitor[];
  title: string;
  subtitle: string;
}

function ScoreGauge({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div className="mb-3">
      <div className="flex justify-between text-sm font-body mb-1">
        <span className="font-semibold">{label}</span>
        <span>{value > 0 ? `+${value} pts` : 'None'}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3">
        <div className="h-3 rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}

export default function ComparisonPage({ competitors, title, subtitle }: ComparisonPageProps) {
  const isSingle = competitors.length === 1;

  return (
    <>
      {/* Hero */}
      <section className="tm-hero py-12 md:py-20">
        <div className="container relative z-10">
          <div className="max-w-4xl">
            <div className="tm-badge tm-badge-gold mb-3">SAT Prep Competitive Analysis</div>
            <h1 className="text-3xl md:text-5xl font-bold font-heading text-white mb-4">{title}</h1>
            <p className="text-lg text-white/80 font-body">{subtitle}</p>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-4 bg-amber-50 border-b border-amber-200">
        <div className="container">
          <div className="flex items-start gap-2 text-sm text-amber-800 font-body">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <p>
              <strong>Transparency note:</strong> This comparison uses publicly available information as of early 2026.
              Pricing and features may change. We strive for accuracy but recommend verifying details on each provider&apos;s
              website. Claims like &ldquo;questions closest to the real exam&rdquo; are marketing assertions and
              should be evaluated independently.
            </p>
          </div>
        </div>
      </section>

      {/* Score Guarantee Visualization */}
      <section className="tm-section">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold font-heading text-[var(--tm-navy)] mb-6 text-center">
              Score Increase Guarantees Compared
            </h2>
            <div className="tm-card p-6">
              <ScoreGauge label="TestMasters" value={200} max={200} color="var(--tm-red)" />
              {competitors.map((c) => {
                const val = c.scoreGuarantee.includes('200') ? 200
                  : c.scoreGuarantee.includes('150') ? 150
                  : c.scoreGuarantee.includes('10') && !c.scoreGuarantee.includes('100') ? 10
                  : 0;
                return (
                  <ScoreGauge
                    key={c.slug}
                    label={c.name}
                    value={val}
                    max={200}
                    color={val >= 150 ? '#059669' : val > 0 ? '#d97706' : '#9ca3af'}
                  />
                );
              })}
            </div>
            <p className="text-xs text-[var(--tm-text-light)] font-body mt-2 text-center">
              Based on publicly advertised score increase guarantees. Actual results may vary by student.
            </p>
          </div>
        </div>
      </section>

      {/* Side-by-side Table (single competitor) */}
      {isSingle && (
        <section className="tm-section tm-section-alt">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold font-heading text-[var(--tm-navy)] mb-6 text-center">
                Feature-by-Feature Comparison
              </h2>
              <ComparisonTable
                metrics={getComparisonMetrics(competitors[0])}
                competitorName={competitors[0].name}
              />
            </div>
          </div>
        </section>
      )}

      {/* Multi-competitor table */}
      {!isSingle && (
        <section className="tm-section tm-section-alt">
          <div className="container">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-2xl font-bold font-heading text-[var(--tm-navy)] mb-6 text-center">
                Side-by-Side Comparison
              </h2>
              <div className="overflow-x-auto">
                <table className="tm-comparison-table">
                  <thead>
                    <tr>
                      <th>Feature</th>
                      <th className="highlight-col">TestMasters</th>
                      {competitors.map((c) => <th key={c.slug}>{c.name}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { metric: 'Score Guarantee', key: 'scoreGuarantee' as const },
                      { metric: 'Hours of Instruction', key: 'hoursOfInstruction' as const },
                      { metric: 'Starting Price', key: 'pricing' as const },
                      { metric: 'Practice Tests', key: 'practiceTests' as const },
                      { metric: 'Best For', key: 'bestFor' as const },
                    ].map((row) => (
                      <tr key={row.metric}>
                        <td className="font-semibold font-body">{row.metric}</td>
                        <td className="highlight-col font-body text-sm">{testmastersData[row.key]}</td>
                        {competitors.map((c) => (
                          <td key={c.slug} className="font-body text-sm">{c[row.key]}</td>
                        ))}
                      </tr>
                    ))}
                    <tr>
                      <td className="font-semibold font-body">Free Extra Help</td>
                      <td className="highlight-col font-body text-sm font-bold text-[var(--tm-success)]">
                        Unlimited weekly for 4 months
                      </td>
                      {competitors.map((c) => (
                        <td key={c.slug} className="font-body text-sm text-red-500">
                          {c.name === 'Khan Academy' ? 'N/A (self-paced)' : 'No / Limited'}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="font-semibold font-body">Formats Available</td>
                      <td className="highlight-col font-body text-sm">{testmastersData.format.join(', ')}</td>
                      {competitors.map((c) => (
                        <td key={c.slug} className="font-body text-sm">{c.format.join(', ')}</td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Pros/Cons for each */}
      <section className="tm-section">
        <div className="container">
          <h2 className="text-2xl font-bold font-heading text-[var(--tm-navy)] mb-8 text-center">
            Honest Pros &amp; Cons
          </h2>

          {/* TestMasters */}
          <div className="max-w-4xl mx-auto mb-8">
            <div className="tm-card p-6 border-l-4 border-[var(--tm-red)]">
              <h3 className="text-xl font-bold font-heading text-[var(--tm-navy)] mb-4">TestMasters</h3>
              <p className="text-sm text-[var(--tm-text-light)] font-body mb-4">{testmastersData.description}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-[var(--tm-success)] font-body mb-2 flex items-center gap-1">
                    <CheckCircle className="w-4 h-4" /> Strengths
                  </h4>
                  <ul className="tm-pros space-y-1">
                    {testmastersData.pros.map((p) => <li key={p} className="text-sm font-body">{p}</li>)}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-[var(--tm-red)] font-body mb-2 flex items-center gap-1">
                    <XCircle className="w-4 h-4" /> Limitations
                  </h4>
                  <ul className="tm-cons space-y-1">
                    {testmastersData.cons.map((c) => <li key={c} className="text-sm font-body">{c}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Competitors */}
          {competitors.map((comp) => (
            <div key={comp.slug} className="max-w-4xl mx-auto mb-8">
              <div className="tm-card p-6 border-l-4 border-gray-300">
                <h3 className="text-xl font-bold font-heading text-[var(--tm-navy)] mb-4">{comp.name}</h3>
                <p className="text-sm text-[var(--tm-text-light)] font-body mb-4">{comp.description}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-[var(--tm-success)] font-body mb-2 flex items-center gap-1">
                      <CheckCircle className="w-4 h-4" /> Strengths
                    </h4>
                    <ul className="tm-pros space-y-1">
                      {comp.pros.map((p) => <li key={p} className="text-sm font-body">{p}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-[var(--tm-red)] font-body mb-2 flex items-center gap-1">
                      <XCircle className="w-4 h-4" /> Limitations
                    </h4>
                    <ul className="tm-cons space-y-1">
                      {comp.cons.map((c) => <li key={c} className="text-sm font-body">{c}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Comparison */}
      <section className="tm-section tm-section-alt">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold font-heading text-[var(--tm-navy)] mb-6 text-center">
              Pricing Overview
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-{competitors.length + 1} gap-4">
              {/* TestMasters pricing */}
              <div className="tm-card p-6 border-t-4 border-[var(--tm-red)]">
                <h3 className="font-bold font-heading text-[var(--tm-navy)] mb-3">TestMasters</h3>
                {testmastersData.courses.map((c) => (
                  <div key={c.name} className="flex justify-between py-2 border-b border-gray-100 last:border-0">
                    <span className="text-sm font-body">{c.name}</span>
                    <span className="text-sm font-bold text-[var(--tm-red)] font-body">{c.price}</span>
                  </div>
                ))}
              </div>
              {/* Competitor pricing */}
              {competitors.map((comp) => (
                <div key={comp.slug} className="tm-card p-6">
                  <h3 className="font-bold font-heading text-[var(--tm-navy)] mb-3">{comp.name}</h3>
                  {comp.courses.map((c) => (
                    <div key={c.name} className="flex justify-between py-2 border-b border-gray-100 last:border-0">
                      <span className="text-sm font-body">{c.name}</span>
                      <span className="text-sm font-bold text-[var(--tm-navy)] font-body">{c.price}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Verdict */}
      <section className="tm-section">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="tm-card p-8 text-center border-2 border-[var(--tm-red)]">
              <Award className="w-12 h-12 text-[var(--tm-red)] mx-auto mb-4" />
              <h2 className="text-2xl font-bold font-heading text-[var(--tm-navy)] mb-4">Our Verdict</h2>
              <p className="text-[var(--tm-text-light)] font-body mb-6">
                {isSingle ? (
                  <>
                    While {competitors[0].name} is a {competitors[0].name === 'Khan Academy' ? 'valuable free resource' : 'reputable option'},
                    TestMasters offers a more comprehensive package: higher score guarantee (+200 vs. {competitors[0].scoreGuarantee}),
                    more total instruction hours (100+ vs. {competitors[0].hoursOfInstruction}),
                    and free unlimited extra help for four months.
                    {competitors[0].name === 'Khan Academy' && ' Khan Academy is an excellent supplement, but for students seeking structured, instructor-led preparation with a score guarantee, TestMasters provides significantly more support.'}
                  </>
                ) : (
                  <>
                    Across all competitors compared, TestMasters stands out with the highest score increase guarantee
                    (+200 points), the most total instructional hours (100+), and unique benefits like free unlimited
                    weekly tutorials and exam club sessions for four months. While competitors have their own strengths
                    (Khan Academy is free; Kaplan has flexible pricing; Princeton Review has 365-day access),
                    TestMasters provides the most comprehensive preparation package for serious score improvement.
                  </>
                )}
              </p>
              <Link href="/sat/texas/Houston" className="tm-btn tm-btn-primary text-base px-8">
                Explore TestMasters Courses <ArrowRight className="w-4 h-4 ml-2 inline" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
