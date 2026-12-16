import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Logo from '../components/Logo'

const initialOpportunities = [
  {
    id: 'opp-1',
    title: 'Senior Python & SWE Agent Evaluation',
    domain: 'Coding',
    rate: '$110/hr',
    estHours: '15–30 hrs/wk',
    tier: 'Priority',
    description:
      'Author repo-level debugging prompts, write deterministic pytest verifiers, and grade frontier coding agent patches.',
    applied: true,
  },
  {
    id: 'opp-2',
    title: 'STEM PhD Reasoning & Proof Verification',
    domain: 'STEM',
    rate: '$125/hr',
    estHours: '10–25 hrs/wk',
    tier: 'High Demand',
    description:
      'Create graduate-level math and physics reasoning problems and verify chain-of-thought steps against rubrics.',
    applied: false,
  },
  {
    id: 'opp-3',
    title: 'RLHF Enterprise Tool-Use Preference Ranking',
    domain: 'Enterprise',
    rate: '$75/hr',
    estHours: '10–20 hrs/wk',
    tier: 'Open',
    description:
      'Evaluate multi-turn SQL, CRM, and policy compliance agent trajectories and write detailed preference rationales.',
    applied: false,
  },
  {
    id: 'opp-4',
    title: 'AI Safety & Adversarial Red-Teaming',
    domain: 'Red-Teaming',
    rate: '$95/hr',
    estHours: '15–20 hrs/wk',
    tier: 'Priority',
    description:
      'Probe frontier models for subtle reasoning failures, prompt-injection vulnerabilities, and citation hallucinations.',
    applied: false,
  },
]

const initialTasks = [
  {
    id: 'TSK-4081',
    project: 'SWE-Verify v2 · Python Concurrency',
    type: 'Preference + Rubric',
    payout: '$48.00',
    status: 'In Progress',
    prompt:
      'Fix an asyncio task cancellation leak when a WebSocket client disconnects mid-stream in FastAPI.',
    responseA:
      'Wraps the websocket loop in try/except Exception and cancels tasks using asyncio.all_tasks().',
    responseB:
      'Uses structured concurrency with asyncio.TaskGroup, shields cleanup of DB sessions, and adds a deterministic disconnect regression test.',
  },
  {
    id: 'TSK-4079',
    project: 'SWE-Verify v2 · Rust Lock-Free Queue',
    type: 'Gold Trajectory',
    payout: '$65.00',
    status: 'Under QA Review',
    prompt:
      'Implement bounded MPMC ring buffer with Acquire/Release ordering and loom test coverage.',
    responseA: '',
    responseB: '',
  },
  {
    id: 'TSK-4072',
    project: 'Enterprise SQL & Policy Eval',
    type: 'Rubric Audit',
    payout: '$42.00',
    status: 'Accepted',
    prompt:
      'Reconcile Q3 multi-currency revenue entries against policy clause 4.2 without double counting refunds.',
    responseA: '',
    responseB: '',
  },
]

const assessments = [
  { id: 'a1', name: 'Python & Systems SWE Evaluation', domain: 'Coding', score: '96%', status: 'Verified' },
  { id: 'a2', name: 'Rubric Calibration & Ambiguity QA', domain: 'Quality', score: '98%', status: 'Verified' },
  { id: 'a3', name: 'RLHF Preference Reasoning', domain: 'Alignment', score: '94%', status: 'Verified' },
  { id: 'a4', name: 'Multimodal UI Grounding', domain: 'Multimodal', score: '—', status: 'Available' },
]

const payouts = [
  { id: 'PAY-904', period: 'Dec 08 – Dec 14, 2026', tasks: 18, amount: '$1,420.00', status: 'Scheduled' },
  { id: 'PAY-891', period: 'Dec 01 – Dec 07, 2026', tasks: 22, amount: '$1,790.00', status: 'Paid' },
  { id: 'PAY-874', period: 'Nov 24 – Nov 30, 2026', tasks: 16, amount: '$1,260.00', status: 'Paid' },
]

const TalentDashboard = () => {
  const { user, loginTalent, logout } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('overview')
  const [domainFilter, setDomainFilter] = useState('All')
  const [opportunities, setOpportunities] = useState(initialOpportunities)
  const [tasks, setTasks] = useState(initialTasks)
  const [evaluatingTask, setEvaluatingTask] = useState(null)
  const [selectedChoice, setSelectedChoice] = useState('B')
  const [rubricChecks, setRubricChecks] = useState({ correct: true, edgeCases: true, grounded: true })
  const [rationale, setRationale] = useState('')

  const profile =
    user?.role === 'talent'
      ? user
      : {
          name: 'Ahmad Shahbaz',
          email: 'ahmad@mashgen.ai',
          domain: 'Software Engineering & SWE Eval',
          level: 'Senior / Staff',
          availability: '25 hrs/week',
        }

  const handleApply = (id) => {
    setOpportunities((prev) =>
      prev.map((opp) => (opp.id === id ? { ...opp, applied: true } : opp))
    )
  }

  const handleSubmitEval = (e) => {
    e.preventDefault()
    if (!evaluatingTask) return
    setTasks((prev) =>
      prev.map((t) =>
        t.id === evaluatingTask.id ? { ...t, status: 'Under QA Review' } : t
      )
    )
    setEvaluatingTask(null)
    setRationale('')
  }

  const handleSignOut = () => {
    logout()
    navigate('/talent/login')
  }

  const filteredOpps =
    domainFilter === 'All'
      ? opportunities
      : opportunities.filter((o) => o.domain === domainFilter)

  const navItems = [
    { id: 'overview', label: 'Overview' },
    { id: 'opportunities', label: 'Opportunities' },
    { id: 'tasks', label: 'My Tasks' },
    { id: 'assessments', label: 'Assessments' },
    { id: 'earnings', label: 'Earnings & Payouts' },
  ]

  const completedCount = tasks.filter((t) => t.status !== 'In Progress').length

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950 flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 shrink-0 border-b lg:border-b-0 lg:border-r border-zinc-200 bg-white p-5 flex flex-col justify-between">
        <div>
          <Link to="/" className="flex items-center gap-2.5 mb-7">
            <Logo />
            <div>
              <div className="text-sm font-semibold tracking-tight text-zinc-950">MashGen</div>
              <div className="text-[11px] font-medium text-zinc-500">Talent Workspace</div>
            </div>
          </Link>

          <nav className="flex lg:flex-col gap-1 overflow-x-auto pb-2 lg:pb-0">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`whitespace-nowrap text-left rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  activeTab === item.id
                    ? 'bg-zinc-950 text-white'
                    : 'text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="hidden lg:block pt-5 border-t border-zinc-200 space-y-3">
          <div className="rounded-lg bg-zinc-50 border border-zinc-200 p-3">
            <div className="text-sm font-semibold text-zinc-950 truncate">{profile.name}</div>
            <div className="text-xs text-zinc-500 truncate mt-0.5">{profile.domain}</div>
            <span className="mt-2 inline-block rounded bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
              Verified Expert
            </span>
          </div>
          <div className="flex gap-2">
            <Link
              to="/"
              className="flex-1 text-center rounded-md border border-zinc-300 bg-white py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
            >
              Main Site
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="flex-1 rounded-md border border-zinc-300 bg-white py-1.5 text-xs font-medium text-zinc-700 hover:text-red-700 hover:border-red-300"
            >
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-6xl w-full mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-zinc-200">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-950">
              Welcome back, {profile.name.split(' ')[0]}
            </h1>
            <p className="text-sm text-zinc-500 mt-0.5">
              {profile.domain} · {profile.availability}
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            {!user && (
              <button
                type="button"
                onClick={() => loginTalent()}
                className="rounded-md border border-zinc-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-50"
              >
                Save Demo Session
              </button>
            )}
            <Link
              to="/client/dashboard"
              className="rounded-md border border-zinc-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-50"
            >
              Switch to Client Console →
            </Link>
          </div>
        </div>

        {/* OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-xl border border-zinc-200 bg-white p-5">
                <div className="text-xs font-medium text-zinc-500">Active Projects</div>
                <div className="font-mono tabular-nums text-2xl font-semibold text-zinc-950 mt-2">
                  {opportunities.filter((o) => o.applied).length}
                </div>
                <div className="text-xs text-zinc-500 mt-1">Priority SWE &amp; Eval Queue</div>
              </div>
              <div className="rounded-xl border border-zinc-200 bg-white p-5">
                <div className="text-xs font-medium text-zinc-500">Tasks Submitted</div>
                <div className="font-mono tabular-nums text-2xl font-semibold text-zinc-950 mt-2">
                  {54 + completedCount}
                </div>
                <div className="text-xs text-emerald-700 mt-1">+12 this week</div>
              </div>
              <div className="rounded-xl border border-zinc-200 bg-white p-5">
                <div className="text-xs font-medium text-zinc-500">QA Acceptance</div>
                <div className="font-mono tabular-nums text-2xl font-semibold text-emerald-700 mt-2">
                  97.8%
                </div>
                <div className="text-xs text-zinc-500 mt-1">Senior Reviewer Tier</div>
              </div>
              <div className="rounded-xl border border-zinc-200 bg-white p-5">
                <div className="text-xs font-medium text-zinc-500">Scheduled Payout</div>
                <div className="font-mono tabular-nums text-2xl font-semibold text-zinc-950 mt-2">
                  $1,420.00
                </div>
                <div className="text-xs text-zinc-500 mt-1">Friday · Dec 18, 2026</div>
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-blue-700">
                  Assigned Queue
                </div>
                <h2 className="text-lg font-semibold text-zinc-950 mt-1">
                  TSK-4081 · Python Concurrency Preference &amp; Rubric Evaluation
                </h2>
                <p className="text-sm text-zinc-500 mt-0.5">
                  Estimated 25 min · Payout $48.00 · Senior Reviewer Eligible
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('tasks')
                  setEvaluatingTask(tasks[0])
                }}
                className="shrink-0 rounded-md bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
              >
                Open Evaluator
              </button>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white overflow-hidden">
              <div className="px-5 py-3.5 border-b border-zinc-200 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-zinc-950">Recent Submissions</h3>
                <button
                  type="button"
                  onClick={() => setActiveTab('tasks')}
                  className="text-xs font-medium text-blue-700 hover:underline"
                >
                  View all →
                </button>
              </div>
              <div className="divide-y divide-zinc-200">
                {tasks.map((task) => (
                  <div key={task.id} className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-medium text-zinc-950">
                        <span className="font-mono text-xs text-zinc-500 mr-2">{task.id}</span>
                        {task.project}
                      </div>
                      <div className="text-xs text-zinc-500 mt-0.5">
                        {task.type} · {task.payout}
                      </div>
                    </div>
                    <span
                      className={`rounded px-2.5 py-0.5 text-xs font-medium border ${
                        task.status === 'Accepted'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : task.status === 'Under QA Review'
                            ? 'bg-blue-50 text-blue-700 border-blue-200'
                            : 'bg-zinc-100 text-zinc-700 border-zinc-200'
                      }`}
                    >
                      {task.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* OPPORTUNITIES */}
        {activeTab === 'opportunities' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-semibold text-zinc-950">Available Remote Engagements</h2>
              <div className="flex flex-wrap gap-1.5">
                {['All', 'Coding', 'STEM', 'Enterprise', 'Red-Teaming'].map((dom) => (
                  <button
                    key={dom}
                    type="button"
                    onClick={() => setDomainFilter(dom)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium border transition-colors ${
                      domainFilter === dom
                        ? 'bg-zinc-950 text-white border-zinc-950'
                        : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400'
                    }`}
                  >
                    {dom}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredOpps.map((opp) => (
                <div
                  key={opp.id}
                  className="rounded-xl border border-zinc-200 bg-white p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="rounded bg-zinc-100 border border-zinc-200 px-2 py-0.5 text-xs font-medium text-zinc-700">
                        {opp.domain} · {opp.tier}
                      </span>
                      <span className="font-mono text-sm font-semibold text-zinc-950">{opp.rate}</span>
                    </div>
                    <h3 className="text-base font-semibold text-zinc-950 mb-2">{opp.title}</h3>
                    <p className="text-sm text-zinc-600 leading-relaxed mb-4">{opp.description}</p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-zinc-200">
                    <span className="text-xs text-zinc-500">{opp.estHours}</span>
                    {opp.applied ? (
                      <span className="rounded bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-medium text-emerald-700">
                        Enrolled
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleApply(opp.id)}
                        className="rounded-md bg-zinc-950 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-zinc-800"
                      >
                        Apply &amp; Qualify
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MY TASKS */}
        {activeTab === 'tasks' && (
          <div className="space-y-5">
            <h2 className="text-lg font-semibold text-zinc-950">Task Queue</h2>
            <div className="space-y-3">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className="rounded-xl border border-zinc-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-zinc-500 mb-1">
                      <span className="font-mono font-semibold text-zinc-900">{task.id}</span>
                      <span>· {task.type}</span>
                      <span className="font-mono text-emerald-700">· {task.payout}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-zinc-950">{task.project}</h3>
                    <p className="text-xs text-zinc-600 mt-1 max-w-2xl">{task.prompt}</p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="rounded border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700">
                      {task.status}
                    </span>
                    {task.status === 'In Progress' && (
                      <button
                        type="button"
                        onClick={() => setEvaluatingTask(task)}
                        className="rounded-md bg-zinc-950 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-zinc-800"
                      >
                        Evaluate
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {evaluatingTask && (
              <form
                onSubmit={handleSubmitEval}
                className="rounded-xl border border-zinc-300 bg-white p-6 space-y-5 shadow-sm"
              >
                <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
                  <div>
                    <div className="font-mono text-xs text-blue-700">
                      {evaluatingTask.id} · Rubric &amp; Preference Evaluator
                    </div>
                    <h3 className="text-base font-semibold text-zinc-950 mt-0.5">
                      {evaluatingTask.project}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEvaluatingTask(null)}
                    className="text-xs font-medium text-zinc-500 hover:text-zinc-950"
                  >
                    Close
                  </button>
                </div>

                <div className="rounded-lg bg-zinc-50 border border-zinc-200 p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-1">
                    Prompt
                  </div>
                  <p className="text-sm text-zinc-900">{evaluatingTask.prompt}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {['A', 'B'].map((choice) => {
                    const text = choice === 'A' ? evaluatingTask.responseA : evaluatingTask.responseB
                    const active = selectedChoice === choice
                    return (
                      <button
                        key={choice}
                        type="button"
                        onClick={() => setSelectedChoice(choice)}
                        className={`text-left rounded-lg border p-4 transition-colors ${
                          active
                            ? 'border-zinc-950 bg-zinc-50 ring-1 ring-zinc-950'
                            : 'border-zinc-200 bg-white hover:border-zinc-400'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-mono text-xs font-semibold text-zinc-900">
                            Response {choice}
                          </span>
                          <span className="text-xs font-medium text-blue-700">
                            {active ? 'Selected' : 'Choose'}
                          </span>
                        </div>
                        <p className="text-sm text-zinc-600 leading-relaxed">{text}</p>
                      </button>
                    )
                  })}
                </div>

                <div className="flex flex-wrap gap-5 text-xs text-zinc-700">
                  {[
                    { key: 'correct', label: 'Verified technical correctness' },
                    { key: 'edgeCases', label: 'Handles cancellation & cleanup edge cases' },
                    { key: 'grounded', label: 'Zero fabricated APIs' },
                  ].map((item) => (
                    <label key={item.key} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={rubricChecks[item.key]}
                        onChange={(e) =>
                          setRubricChecks({ ...rubricChecks, [item.key]: e.target.checked })
                        }
                        className="accent-zinc-950"
                      />
                      {item.label}
                    </label>
                  ))}
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                    Preference Rationale
                  </label>
                  <textarea
                    rows={3}
                    value={rationale}
                    onChange={(e) => setRationale(e.target.value)}
                    placeholder="Document why the selected response is superior on correctness, edge cases, and maintainability..."
                    className="w-full rounded-md border border-zinc-300 bg-white p-3 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-900"
                  />
                </div>

                <div className="flex justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setEvaluatingTask(null)}
                    className="rounded-md border border-zinc-300 bg-white px-4 py-2 text-xs font-medium text-zinc-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-md bg-zinc-950 px-5 py-2 text-xs font-medium text-white hover:bg-zinc-800"
                  >
                    Submit to QA
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* ASSESSMENTS */}
        {activeTab === 'assessments' && (
          <div className="space-y-5">
            <h2 className="text-lg font-semibold text-zinc-950">Skill Assessments &amp; Badges</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {assessments.map((a) => (
                <div
                  key={a.id}
                  className="rounded-xl border border-zinc-200 bg-white p-5 flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="text-xs font-medium text-zinc-500">{a.domain}</div>
                    <div className="text-sm font-semibold text-zinc-950 mt-0.5">{a.name}</div>
                    <div className="font-mono text-xs text-zinc-500 mt-1">Score: {a.score}</div>
                  </div>
                  <span
                    className={`rounded px-2.5 py-1 text-xs font-medium border ${
                      a.status === 'Verified'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-zinc-100 text-zinc-700 border-zinc-200'
                    }`}
                  >
                    {a.status === 'Verified' ? 'Verified' : 'Available'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EARNINGS */}
        {activeTab === 'earnings' && (
          <div className="space-y-5">
            <h2 className="text-lg font-semibold text-zinc-950">Weekly Payouts</h2>
            <div className="rounded-xl border border-zinc-200 bg-white overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-zinc-200 bg-zinc-50 text-xs font-medium uppercase tracking-wider text-zinc-500">
                  <tr>
                    <th className="px-5 py-3">Payout ID</th>
                    <th className="px-5 py-3">Period</th>
                    <th className="px-5 py-3">Tasks</th>
                    <th className="px-5 py-3">Amount</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {payouts.map((p) => (
                    <tr key={p.id}>
                      <td className="px-5 py-3.5 font-mono text-xs text-zinc-700">{p.id}</td>
                      <td className="px-5 py-3.5 text-zinc-900">{p.period}</td>
                      <td className="px-5 py-3.5 font-mono tabular-nums text-zinc-700">{p.tasks}</td>
                      <td className="px-5 py-3.5 font-mono tabular-nums font-semibold text-zinc-950">
                        {p.amount}
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`rounded px-2 py-0.5 text-xs font-medium border ${
                            p.status === 'Paid'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-blue-50 text-blue-700 border-blue-200'
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default TalentDashboard
