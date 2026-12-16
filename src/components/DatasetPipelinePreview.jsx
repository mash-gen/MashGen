import { useState } from 'react'

const tabs = [
  {
    id: 'sft',
    label: 'SFT & Reasoning',
    schema: 'sft_trajectory_v2.jsonl',
    metric: '98.4% QA Acceptance',
    prompt:
      'Refactor a lock-free ring buffer in Rust to prevent ABA under relaxed memory ordering and provide a minimal loom concurrency proof.',
    checks: [
      { stage: 'Authoring', detail: 'Staff Systems Engineer (verified)', status: 'Complete' },
      { stage: 'Verification', detail: 'cargo test + loom suite (14/14 passed)', status: 'Verified' },
      { stage: 'Rubric QA', detail: '3-stage independent peer audit', status: 'Accepted' },
    ],
    output: 'JSONL · Parquet · 12,400 verified trajectories',
  },
  {
    id: 'rlhf',
    label: 'RLHF / DPO',
    schema: 'preference_pairs_v3.parquet',
    metric: '96.9% Inter-Annotator Agreement',
    prompt:
      'Compare Model A and Model B on multi-document SEC 10-K covenant extraction when footnote addenda contradict summary tables.',
    checks: [
      { stage: 'Axis Scoring', detail: 'Factuality 5/5 · Grounding 5/5 · Precision 4/5', status: 'Scored' },
      { stage: 'Preference Pair', detail: 'Chosen (B) > Rejected (A) · Margin +2.4', status: 'Locked' },
      { stage: 'Drift Audit', detail: '0 rubric discrepancies across 3 reviewers', status: 'Approved' },
    ],
    output: 'DPO / PPO Preference Pairs · Full Attribution',
  },
  {
    id: 'eval',
    label: 'Eval Benchmark',
    schema: 'private_eval_harness.yaml',
    metric: '0% Public Contamination',
    prompt:
      'Private 1,200-task software and enterprise benchmark calibrated so frontier base models score below 45% Pass@1.',
    checks: [
      { stage: 'Calibration', detail: 'Adversarial filtering against SOTA baselines', status: 'Calibrated' },
      { stage: 'Execution', detail: 'Dockerized deterministic test harness', status: 'Automated' },
      { stage: 'Taxonomy', detail: 'Failure breakdown by reasoning & tool error', status: 'Delivered' },
    ],
    output: 'Private Harness · Pass@k Reproducible Report',
  },
  {
    id: 'rl',
    label: 'RL Environment',
    schema: 'agent_gym_spec.json',
    metric: '100% Deterministic Verifiers',
    prompt:
      'Stateful enterprise operations & SQL remediation sandbox with live DB mutations, API mocks, and step-level reward shaping.',
    checks: [
      { stage: 'Environment', detail: 'Containerized Postgres + REST API + CLI tools', status: 'Isolated' },
      { stage: 'Trajectories', detail: 'Full tool-call traces, diffs & state snapshots', status: 'Captured' },
      { stage: 'Reward Logic', detail: 'Binary outcome verifier + dense sub-goals', status: 'Verified' },
    ],
    output: 'Gymnasium / MCP Compatible · Trace-Level Audit',
  },
]

const DatasetPipelinePreview = () => {
  const [activeId, setActiveId] = useState('sft')
  const active = tabs.find((t) => t.id === activeId) || tabs[0]

  return (
    <div className="surface-card rounded-xl border border-zinc-200 bg-white shadow-sm overflow-hidden">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3 px-5 py-3 border-b border-zinc-200 hairline bg-zinc-50 surface-subtle">
        <span className="font-mono text-xs text-zinc-600 ink-secondary">{active.schema}</span>
        <span className="font-mono text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded">
          {active.metric}
        </span>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-zinc-200 hairline">
        {tabs.map((tab) => {
          const selected = tab.id === active.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveId(tab.id)}
              className={`px-3 py-2.5 text-xs font-medium border-b-2 transition-colors ${
                selected
                  ? 'border-zinc-950 ink-primary text-zinc-950 bg-zinc-50/70'
                  : 'border-transparent ink-secondary text-zinc-500 hover:text-zinc-900'
              }`}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Body */}
      <div className="p-5 space-y-4">
        <div className="rounded-lg border border-zinc-200 hairline bg-zinc-50 surface-subtle p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">
            Sample Task Specification
          </div>
          <p className="font-mono text-xs sm:text-[13px] text-zinc-800 ink-primary leading-relaxed">
            {active.prompt}
          </p>
        </div>

        <div className="divide-y divide-zinc-200 hairline border border-zinc-200 rounded-lg overflow-hidden">
          {active.checks.map((row, idx) => (
            <div key={row.stage} className="flex items-center justify-between gap-3 px-4 py-3 text-xs">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-zinc-400">0{idx + 1}</span>
                  <span className="font-semibold text-zinc-900 ink-primary">{row.stage}</span>
                </div>
                <p className="text-zinc-600 ink-secondary mt-0.5 truncate">{row.detail}</p>
              </div>
              <span className="shrink-0 font-mono text-[11px] font-medium text-zinc-700 bg-zinc-100 border border-zinc-200 px-2 py-0.5 rounded">
                {row.status}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-1 text-xs text-zinc-500 ink-muted">
          <span className="font-mono">{active.output}</span>
          <span className="font-medium text-blue-700">Pilot in &lt; 72h</span>
        </div>
      </div>
    </div>
  )
}

export default DatasetPipelinePreview
