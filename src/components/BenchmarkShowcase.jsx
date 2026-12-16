import { useState } from 'react'
import { Link } from 'react-router-dom'

const domains = [
  {
    id: 'swe',
    label: 'Software Engineering',
    benchmarkName: 'MashGen SWE-Verify v2',
    volume: '2,400 container-verified tasks',
    summary:
      'Multi-file repository patches, terminal debugging, and infrastructure tasks authored by Staff engineers and graded inside deterministic Docker harnesses.',
    specs: [
      'Private repositories with zero public benchmark leakage',
      'Automated pytest, cargo, and go test verifiers',
      'Python, TypeScript, Rust, Go, and Kubernetes coverage',
    ],
    results: [
      { model: 'Post-Trained w/ MashGen Pack', score: 74.8, delta: '+18.4%', highlight: true },
      { model: 'Frontier Model A (Base)', score: 56.4, delta: 'Baseline', highlight: false },
      { model: 'Frontier Model B (Base)', score: 52.1, delta: 'Baseline', highlight: false },
      { model: 'Open-Weight 70B (Base)', score: 38.9, delta: 'Baseline', highlight: false },
    ],
  },
  {
    id: 'stem',
    label: 'STEM & Reasoning',
    benchmarkName: 'MashGen Frontier-STEM',
    volume: '1,850 PhD-authored problems',
    summary:
      'Graduate-to-PhD reasoning tasks across mathematics, physics, biology, and chemistry with symbolic verification and ambiguity audits.',
    specs: [
      'Authored and peer-reviewed by verified PhDs',
      'Step-level reward annotations for reasoning traces',
      'Calibrated against frontier models to avoid saturation',
    ],
    results: [
      { model: 'Post-Trained w/ MashGen Pack', score: 79.2, delta: '+15.7%', highlight: true },
      { model: 'Frontier Model A (Base)', score: 63.5, delta: 'Baseline', highlight: false },
      { model: 'Frontier Model B (Base)', score: 59.8, delta: 'Baseline', highlight: false },
      { model: 'Open-Weight 70B (Base)', score: 41.2, delta: 'Baseline', highlight: false },
    ],
  },
  {
    id: 'enterprise',
    label: 'Enterprise & Tool Use',
    benchmarkName: 'MashGen Ops-Bench',
    volume: '1,500 stateful workflows',
    summary:
      'Financial, legal, and operations workflows spanning spreadsheets, policy documents, CRM APIs, and multi-turn tool execution.',
    specs: [
      'Graded on real backend state outcomes, not text overlap',
      'SQL reconciliation, redlining, and policy compliance',
      'Adversarial edge cases and conflicting policy clauses',
    ],
    results: [
      { model: 'Post-Trained w/ MashGen Pack', score: 82.6, delta: '+21.1%', highlight: true },
      { model: 'Frontier Model A (Base)', score: 61.5, delta: 'Baseline', highlight: false },
      { model: 'Frontier Model B (Base)', score: 57.3, delta: 'Baseline', highlight: false },
      { model: 'Open-Weight 70B (Base)', score: 44.0, delta: 'Baseline', highlight: false },
    ],
  },
  {
    id: 'multimodal',
    label: 'Multimodal & Voice',
    benchmarkName: 'MashGen Omni-Eval',
    volume: '3,100 vision & audio tasks',
    summary:
      'Multi-image charts, GUI grounding, dense OCR documents, and live voice-agent turn-taking datasets built for deployment reliability.',
    specs: [
      'Cross-evidence grounding across multi-panel screens',
      'Voice latency, interruption, and accent robustness',
      'Bounding-box and action-trajectory annotations',
    ],
    results: [
      { model: 'Post-Trained w/ MashGen Pack', score: 77.4, delta: '+16.9%', highlight: true },
      { model: 'Frontier Model A (Base)', score: 60.5, delta: 'Baseline', highlight: false },
      { model: 'Frontier Model B (Base)', score: 55.2, delta: 'Baseline', highlight: false },
      { model: 'Open-Weight 70B (Base)', score: 39.6, delta: 'Baseline', highlight: false },
    ],
  },
]

const BenchmarkShowcase = () => {
  const [selectedId, setSelectedId] = useState('swe')
  const domain = domains.find((d) => d.id === selectedId) || domains[0]

  return (
    <section id="evaluations" className="surface-subtle bg-zinc-50 border-y border-zinc-200 hairline py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <div className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-3">
            Model Evaluations
          </div>
          <h2 className="ink-primary text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-zinc-950 mb-4">
            Private benchmarks calibrated to real-world reasoning.
          </h2>
          <p className="ink-secondary text-base text-zinc-600 leading-relaxed">
            Public benchmarks saturate quickly. MashGen constructs private, contamination-free evaluation suites and matching post-training data packs so labs can measure genuine capability lift.
          </p>
        </div>

        {/* Domain Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {domains.map((d) => {
            const active = d.id === domain.id
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedId(d.id)}
                className={`px-4 py-2 rounded-md text-sm font-medium border transition-colors ${
                  active
                    ? 'btn-primary-solid bg-zinc-950 text-white border-zinc-950'
                    : 'btn-secondary-outline bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400'
                }`}
              >
                {d.label}
              </button>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Spec Card */}
          <div className="surface-card lg:col-span-5 rounded-xl border border-zinc-200 bg-white p-7 flex flex-col justify-between">
            <div>
              <div className="font-mono text-xs text-zinc-500 mb-2">{domain.volume}</div>
              <h3 className="ink-primary text-xl font-semibold text-zinc-950 mb-3">
                {domain.benchmarkName}
              </h3>
              <p className="ink-secondary text-sm text-zinc-600 leading-relaxed mb-6">
                {domain.summary}
              </p>
              <ul className="space-y-2.5 border-t border-zinc-200 hairline pt-5">
                {domain.specs.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm ink-secondary text-zinc-700">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-900" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-zinc-200 hairline flex flex-wrap gap-3">
              <Link
                to="/client/signup"
                className="btn-primary-solid rounded-md bg-zinc-950 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
              >
                Request Sample Pack
              </Link>
              <Link
                to="/talent/signup"
                className="btn-secondary-outline rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50 transition-colors"
              >
                Apply as Reviewer
              </Link>
            </div>
          </div>

          {/* Right Leaderboard Card */}
          <div className="surface-card lg:col-span-7 rounded-xl border border-zinc-200 bg-white p-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-zinc-200 hairline">
                <div>
                  <div className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                    Illustrative Pass@1 Accuracy
                  </div>
                  <h4 className="ink-primary text-lg font-semibold text-zinc-950 mt-0.5">
                    {domain.benchmarkName}
                  </h4>
                </div>
                <span className="font-mono text-xs text-zinc-600 bg-zinc-100 border border-zinc-200 px-2.5 py-1 rounded">
                  Deterministic Eval · 0% Leakage
                </span>
              </div>

              <div className="space-y-5">
                {domain.results.map((row) => (
                  <div key={row.model} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={
                            row.highlight
                              ? 'ink-primary font-semibold text-zinc-950'
                              : 'ink-secondary font-medium text-zinc-600'
                          }
                        >
                          {row.model}
                        </span>
                        {row.highlight && (
                          <span className="font-mono text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                            {row.delta}
                          </span>
                        )}
                      </div>
                      <span
                        className={`font-mono tabular-nums text-sm ${
                          row.highlight
                            ? 'ink-primary font-semibold text-zinc-950'
                            : 'ink-secondary text-zinc-600'
                        }`}
                      >
                        {row.score.toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-zinc-100 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500 bg-blue-700"
                        style={{ width: `${row.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 pt-5 border-t border-zinc-200 hairline">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-zinc-500">QA Process</div>
                <div className="ink-primary text-sm font-semibold text-zinc-950 mt-0.5">3-Stage Rubric</div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-zinc-500">Format</div>
                <div className="ink-primary text-sm font-semibold text-zinc-950 mt-0.5">JSONL / Parquet</div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-zinc-500">Pilot Batch</div>
                <div className="ink-primary text-sm font-semibold text-zinc-950 mt-0.5">&lt; 72 Hours</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BenchmarkShowcase
