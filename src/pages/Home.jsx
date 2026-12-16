import { Link } from 'react-router-dom'
import DatasetPipelinePreview from '../components/DatasetPipelinePreview'
import BenchmarkShowcase from '../components/BenchmarkShowcase'

const capabilities = [
  {
    num: '01',
    category: 'Training Data Packs',
    title: 'SFT, RLHF & Reasoning Datasets',
    description:
      'Expert-authored prompts, verified chain-of-thought traces, preference rankings (DPO/PPO), and domain instruction sets engineered to improve model accuracy.',
    points: [
      'Software engineering, STEM, finance, legal, healthcare & multimodal',
      '3-stage rubric QA with inter-annotator agreement tracking',
      'Delivered in JSONL, Parquet, or direct API sync',
    ],
  },
  {
    num: '02',
    category: 'Model Evaluations',
    title: 'Private Benchmarks & Red-Teaming',
    description:
      'Contamination-free evaluation suites and adversarial stress tests designed to surface reasoning and tool-use failure modes before deployment.',
    points: [
      'Calibrated against frontier baselines to avoid saturation',
      'Deterministic pass@k test harnesses + structured human rubrics',
      'Failure taxonomy reports across safety, grounding & logic',
    ],
  },
  {
    num: '03',
    category: 'Agentic Training',
    title: 'Stateful RL Environments & Gyms',
    description:
      'Interactive, containerized sandboxes with real tools, databases, and verifiable reward functions for training autonomous coding and enterprise agents.',
    points: [
      'Terminal coding gyms, browser-use & enterprise API simulations',
      'Full trajectory capture with deterministic outcome verifiers',
      'Dense step-level reward signals ready for RLVR & GRPO loops',
    ],
  },
]

const workflowSteps = [
  {
    step: '01',
    title: 'Scope & Taxonomy',
    detail: 'Define target capabilities, model failure modes, data schema, and exact grading rubrics.',
  },
  {
    step: '02',
    title: 'Expert Matching',
    detail: 'Assign vetted software engineers, PhDs, and domain reviewers screened via live assessments.',
  },
  {
    step: '03',
    title: 'Author & Simulate',
    detail: 'Produce prompts, gold solutions, preference pairs, or multi-step RL environment trajectories.',
  },
  {
    step: '04',
    title: 'Multi-Stage QA',
    detail: 'Run automated verifiers, senior reviewer audits, ambiguity checks, and drift detection.',
  },
  {
    step: '05',
    title: 'Deliver & Verify Lift',
    detail: 'Export versioned datasets and verify post-training gains on private evaluation suites.',
  },
]

const metrics = [
  { value: '500K+', label: 'Verified training & eval samples' },
  { value: '98.4%', label: 'Average QA acceptance rate' },
  { value: '40+', label: 'STEM, code & enterprise domains' },
  { value: '< 72h', label: 'Pilot calibration turnaround' },
]

const Home = () => {
  return (
    <div className="surface-canvas bg-white text-zinc-950">
      {/* Hero */}
      <section className="editorial-grid border-b border-zinc-200 hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-md border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700 surface-card">
                <span className="font-mono text-blue-700">DATA ENGINE</span>
                <span className="text-zinc-300">/</span>
                <span>Post-Training · Evaluations · RL Environments</span>
              </div>

              <h1 className="ink-primary text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-[-0.035em] leading-[1.06] text-zinc-950">
                High-signal datasets and evaluations for frontier AI.
              </h1>

              <p className="ink-secondary text-base sm:text-lg text-zinc-600 leading-relaxed max-w-xl">
                MashGen builds expert-authored training datasets, contamination-free evaluation benchmarks, and reinforcement learning environments — powered by a vetted global network of software engineers and domain PhDs.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/client/signup"
                  className="btn-primary-solid rounded-md bg-zinc-950 px-5 py-3 text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
                >
                  Request Dataset Samples
                </Link>
                <Link
                  to="/talent/signup"
                  className="btn-secondary-outline rounded-md border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-900 hover:bg-zinc-50 transition-colors"
                >
                  Join Expert Network
                </Link>
              </div>

              <div className="pt-4 border-t border-zinc-200 hairline grid grid-cols-3 gap-4 max-w-lg text-xs">
                <div>
                  <div className="ink-primary font-semibold text-zinc-900">Strict NDA</div>
                  <div className="ink-muted text-zinc-500 mt-0.5">Zero client data reuse</div>
                </div>
                <div>
                  <div className="ink-primary font-semibold text-zinc-900">Vetted Experts</div>
                  <div className="ink-muted text-zinc-500 mt-0.5">SWEs, PhDs &amp; analysts</div>
                </div>
                <div>
                  <div className="ink-primary font-semibold text-zinc-900">Verifiable QA</div>
                  <div className="ink-muted text-zinc-500 mt-0.5">Rubric + code harnesses</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <DatasetPipelinePreview />
            </div>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section id="datasets" className="surface-canvas bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <div className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-3">
              Capabilities
            </div>
            <h2 className="ink-primary text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-zinc-950 mb-4">
              End-to-end post-training data infrastructure.
            </h2>
            <p className="ink-secondary text-base text-zinc-600 leading-relaxed">
              Every engagement combines domain-expert authoring, deterministic verification, and structured QA so your team spends time training models rather than cleaning data.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {capabilities.map((cap) => (
              <div
                key={cap.num}
                className="surface-card rounded-xl border border-zinc-200 bg-white p-7 flex flex-col justify-between hover:border-zinc-400 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-5">
                    <span className="font-mono text-zinc-400">{cap.num}</span>
                    <span className="font-medium text-blue-700">{cap.category}</span>
                  </div>
                  <h3 className="ink-primary text-xl font-semibold text-zinc-950 mb-3">
                    {cap.title}
                  </h3>
                  <p className="ink-secondary text-sm text-zinc-600 leading-relaxed mb-6">
                    {cap.description}
                  </p>
                  <ul className="space-y-2.5 border-t border-zinc-200 hairline pt-5">
                    {cap.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm ink-secondary text-zinc-700">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-900" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4 border-t border-zinc-200 hairline">
                  <Link
                    to="/client/signup"
                    className="text-sm font-medium text-zinc-950 ink-primary hover:text-blue-700 transition-colors"
                  >
                    Scope a pilot batch →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Benchmark Showcase */}
      <BenchmarkShowcase />

      {/* 5-Step Process */}
      <section className="surface-canvas bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <div className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-3">
              Methodology
            </div>
            <h2 className="ink-primary text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-zinc-950 mb-4">
              A repeatable five-stage pipeline from taxonomy to lift.
            </h2>
            <p className="ink-secondary text-base text-zinc-600">
              Every batch is auditable down to the individual prompt, contributor, verifier log, and senior QA sign-off.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-zinc-200 hairline rounded-xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-zinc-200">
            {workflowSteps.map((item) => (
              <div key={item.step} className="surface-card bg-white p-6">
                <div className="font-mono text-xs font-semibold text-blue-700 mb-3">
                  STEP {item.step}
                </div>
                <h3 className="ink-primary text-base font-semibold text-zinc-950 mb-2">
                  {item.title}
                </h3>
                <p className="ink-secondary text-sm text-zinc-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics Bar */}
      <section className="bg-zinc-950 text-white py-14 border-y border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {metrics.map((m) => (
              <div key={m.label}>
                <div className="font-mono tabular-nums text-3xl sm:text-4xl font-semibold text-white">
                  {m.value}
                </div>
                <div className="text-sm text-zinc-400 mt-1.5">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dual Portal Gateway */}
      <section className="surface-canvas bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-3">
              Dedicated Workspaces
            </div>
            <h2 className="ink-primary text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-zinc-950">
              Two purpose-built portals for AI labs and domain experts.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Client Portal Card */}
            <div className="rounded-xl border border-zinc-900 bg-zinc-950 p-8 sm:p-10 text-white flex flex-col justify-between">
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-4">
                  For AI Labs &amp; Enterprise Teams
                </div>
                <h3 className="text-2xl font-semibold tracking-tight mb-3">
                  Client Data Engine
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed mb-6">
                  Commission custom SFT, RLHF, or private evaluation projects. Track batch acceptance rates in real time, inspect individual trajectories, and export JSONL/Parquet directly.
                </p>
                <ul className="space-y-2 text-sm text-zinc-300 mb-8 border-t border-zinc-800 pt-5">
                  <li>• Batch-level QA audit transparency (Accepted / Fixed / Rejected)</li>
                  <li>• Private benchmark leaderboards across model checkpoints</li>
                  <li>• Off-the-shelf frontier data packs &amp; custom RL environments</li>
                </ul>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/client/signup"
                  className="rounded-md bg-white px-5 py-2.5 text-sm font-medium text-zinc-950 hover:bg-zinc-200 transition-colors"
                >
                  Create Client Account
                </Link>
                <Link
                  to="/client/login"
                  className="rounded-md border border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-200 hover:bg-zinc-900 transition-colors"
                >
                  Client Login
                </Link>
              </div>
            </div>

            {/* Talent Portal Card */}
            <div className="surface-card rounded-xl border border-zinc-200 bg-zinc-50 p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-blue-700 mb-4">
                  For Engineers, PhDs &amp; Domain Specialists
                </div>
                <h3 className="ink-primary text-2xl font-semibold tracking-tight text-zinc-950 mb-3">
                  Talent Workspace
                </h3>
                <p className="ink-secondary text-sm text-zinc-600 leading-relaxed mb-6">
                  Apply your engineering or research background to train and evaluate frontier AI models remotely. Complete verified skill assessments, claim domain tasks, and receive weekly payouts.
                </p>
                <ul className="space-y-2 text-sm ink-secondary text-zinc-700 mb-8 border-t border-zinc-200 hairline pt-5">
                  <li>• Flexible remote engagements ($45–$180/hr by specialty)</li>
                  <li>• Verified domain badges &amp; priority project invitations</li>
                  <li>• Clear grading rubrics, reviewer feedback &amp; weekly payouts</li>
                </ul>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/talent/signup"
                  className="btn-primary-solid rounded-md bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
                >
                  Apply as Talent
                </Link>
                <Link
                  to="/talent/login"
                  className="btn-secondary-outline rounded-md border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-100 transition-colors"
                >
                  Talent Login
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
