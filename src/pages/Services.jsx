import { Link } from 'react-router-dom'

const offerings = [
  {
    code: '01',
    category: 'Post-Training Data',
    title: 'SFT, RLHF & Reasoning Datasets',
    summary:
      'Expert-authored instruction data, step-by-step reasoning traces, and preference pairs engineered to improve model accuracy across complex technical and enterprise domains.',
    features: [
      'Multi-turn SFT trajectories authored by verified engineers and domain PhDs',
      'DPO / PPO preference rankings with axis-level scoring and written rationales',
      '3-stage rubric QA, drift detection, and inter-annotator agreement reporting',
      'Clean delivery in JSONL, Parquet, or automated API sync',
    ],
  },
  {
    code: '02',
    category: 'Evaluations',
    title: 'Private Model Benchmarks & Red-Teaming',
    summary:
      'Contamination-free evaluation suites and adversarial stress tests calibrated against frontier baselines so you measure real capability progress.',
    features: [
      'Private, non-public task banks across code, STEM, finance, legal, and ops',
      'Deterministic pass@k harnesses inside isolated Docker environments',
      'Adversarial red-teaming for safety, hallucinations, and tool-use failure modes',
      'Actionable error taxonomy reports tied directly to post-training priorities',
    ],
  },
  {
    code: '03',
    category: 'Agentic Training',
    title: 'Reinforcement Learning Environments',
    summary:
      'Stateful, reproducible agent gyms with live tools, databases, and deterministic outcome verifiers for RLVR and GRPO post-training loops.',
    features: [
      'Containerized SWE terminal, browser-use, and enterprise API sandboxes',
      'Full trajectory capture with state snapshots, diffs, and tool-call logs',
      'Binary outcome verifiers combined with dense step-level reward signals',
      'Compatible with Gymnasium, MCP, and custom lab training stacks',
    ],
  },
  {
    code: '04',
    category: 'Applied AI',
    title: 'AI Automation, Call AI Agents & Model Engineering',
    summary:
      'Production AI engineering for enterprises deploying voice agents, customer support automation, custom fine-tuned models, and full-stack AI applications.',
    features: [
      'Call AI Agents, automated support triage, SEO, and marketing workflows',
      'Custom model fine-tuning, RAG architectures, and evaluation pipelines',
      'Production web and mobile platforms built around your internal workflows',
      'End-to-end deployment, observability, and continuous quality monitoring',
    ],
  },
]

const Services = () => {
  return (
    <div className="surface-canvas bg-white text-zinc-950">
      {/* Header */}
      <section className="editorial-grid border-b border-zinc-200 hairline py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-3">
              Capabilities
            </div>
            <h1 className="ink-primary text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-zinc-950 mb-5">
              Post-training data, model evaluations, and applied AI systems.
            </h1>
            <p className="ink-secondary text-base sm:text-lg text-zinc-600 leading-relaxed">
              Whether you are training frontier reasoning models or deploying production AI agents, MashGen supplies the datasets, verifiers, and engineering execution required for measurable performance.
            </p>
          </div>
        </div>
      </section>

      {/* Offerings Grid */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {offerings.map((item) => (
              <div
                key={item.code}
                className="surface-card rounded-xl border border-zinc-200 bg-white p-8 flex flex-col justify-between hover:border-zinc-400 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-5">
                    <span className="font-mono text-zinc-400">{item.code}</span>
                    <span className="font-medium text-blue-700">{item.category}</span>
                  </div>
                  <h2 className="ink-primary text-2xl font-semibold tracking-tight text-zinc-950 mb-3">
                    {item.title}
                  </h2>
                  <p className="ink-secondary text-sm text-zinc-600 leading-relaxed mb-6">
                    {item.summary}
                  </p>
                  <ul className="space-y-2.5 border-t border-zinc-200 hairline pt-5">
                    {item.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm ink-secondary text-zinc-700">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-900" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-zinc-200 hairline flex items-center justify-between">
                  <Link
                    to="/client/signup"
                    className="text-sm font-medium text-zinc-950 ink-primary hover:text-blue-700 transition-colors"
                  >
                    Request sample pack →
                  </Link>
                  <Link
                    to="/contact"
                    className="text-xs font-medium text-zinc-500 hover:text-zinc-900"
                  >
                    Talk to research team
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="surface-subtle bg-zinc-50 border-t border-zinc-200 hairline py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="ink-primary text-2xl font-semibold text-zinc-950">
              Need a custom dataset or private benchmark?
            </h2>
            <p className="ink-secondary text-sm text-zinc-600 mt-1">
              Start with a calibrated pilot batch delivered in under 72 hours.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/client/signup"
              className="btn-primary-solid rounded-md bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
            >
              Open Client Portal
            </Link>
            <Link
              to="/contact"
              className="btn-secondary-outline rounded-md border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-50 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services
