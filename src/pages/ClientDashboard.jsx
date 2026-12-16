import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Logo from '../components/Logo'

const initialProjects = [
  {
    id: 'PRJ-204',
    name: 'Frontier Coding Agent SFT Pack',
    taskType: 'SFT & Reasoning',
    domain: 'Software Engineering',
    totalTasks: 5000,
    completedTasks: 4120,
    qaRate: '98.7%',
    taxonomy: 'v2.4 (Published)',
    batches: [
      { name: 'Batch-09 · Rust & Go Concurrency', labeled: 1200, total: 1200, accepted: 1184, fixed: 14, rejected: 2 },
      { name: 'Batch-10 · FastAPI & Distributed SQL', labeled: 920, total: 1000, accepted: 906, fixed: 12, rejected: 2 },
      { name: 'Batch-11 · Terminal & CI Debugging', labeled: 0, total: 800, accepted: 0, fixed: 0, rejected: 0 },
    ],
    samples: [
      {
        id: 'SMP-9901',
        prompt: 'Refactor a blocking Redis rate-limiter middleware into an atomic Lua sliding-window implementation.',
        rubricScore: '5.0 / 5.0',
        verifier: 'pytest + redis-mock (18/18 passed)',
        status: 'Accepted',
      },
      {
        id: 'SMP-9902',
        prompt: 'Diagnose a deadlocking PostgreSQL advisory lock during concurrent batch migrations.',
        rubricScore: '4.9 / 5.0',
        verifier: 'pg-sandbox deterministic check passed',
        status: 'Accepted',
      },
    ],
  },
  {
    id: 'PRJ-198',
    name: 'Enterprise Finance RLHF Preference Suite',
    taskType: 'RLHF / DPO',
    domain: 'Finance & Legal',
    totalTasks: 3000,
    completedTasks: 2850,
    qaRate: '98.2%',
    taxonomy: 'v1.8 (Published)',
    batches: [
      { name: 'Batch-05 · 10-K Covenant Extraction', labeled: 1500, total: 1500, accepted: 1471, fixed: 25, rejected: 4 },
      { name: 'Batch-06 · Redline Policy Conflicts', labeled: 1350, total: 1500, accepted: 1326, fixed: 21, rejected: 3 },
    ],
    samples: [
      {
        id: 'SMP-8410',
        prompt: 'Extract change-of-control triggers from attached credit agreement footnotes and rank Model A vs B.',
        rubricScore: '5.0 / 5.0',
        verifier: '3/3 Senior Analyst Consensus',
        status: 'Accepted',
      },
    ],
  },
]

const evalLeaderboard = [
  { checkpoint: 'ClientModel-v2.4-RLVR (w/ MashGen Data)', swe: 74.8, stem: 79.2, enterprise: 82.6, safety: 96.4, highlight: true },
  { checkpoint: 'ClientModel-v2.2-SFT', swe: 66.1, stem: 71.5, enterprise: 74.0, safety: 93.8, highlight: false },
  { checkpoint: 'ClientModel-v2.0-Base', swe: 56.4, stem: 63.5, enterprise: 61.5, safety: 88.2, highlight: false },
]

const catalogPacks = [
  {
    id: 'pack-1',
    name: 'SWE-Verify Reasoning & Patch Pack',
    size: '15,000 verified tasks',
    format: 'JSONL + Dockerfiles',
    domain: 'Software Engineering',
    requested: false,
  },
  {
    id: 'pack-2',
    name: 'PhD STEM Multi-Step Reasoning',
    size: '10,000 verified traces',
    format: 'JSONL / Parquet',
    domain: 'Math, Physics, Chem, Bio',
    requested: false,
  },
  {
    id: 'pack-3',
    name: 'Enterprise Agentic Tool-Use Gym',
    size: '1,200 stateful environments',
    format: 'MCP / Gymnasium + Verifiers',
    domain: 'CRM, SQL, Support, Finance',
    requested: false,
  },
  {
    id: 'pack-4',
    name: 'Multimodal UI & Voice Grounding',
    size: '25,000 annotated items',
    format: 'Parquet + Media Manifest',
    domain: 'Vision & Audio',
    requested: false,
  },
]

const ClientDashboard = () => {
  const { user, loginClient, logout } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('overview')
  const [projects, setProjects] = useState(initialProjects)
  const [selectedProjectId, setSelectedProjectId] = useState(initialProjects[0].id)
  const [projectSubTab, setProjectSubTab] = useState('batches')
  const [catalog, setCatalog] = useState(catalogPacks)
  const [showNewModal, setShowNewModal] = useState(false)
  const [newProj, setNewProj] = useState({
    name: '',
    taskType: 'SFT & Reasoning',
    domain: 'Software Engineering',
    totalTasks: 2500,
  })
  const [copiedKey, setCopiedKey] = useState(false)

  const profile =
    user?.role === 'client'
      ? user
      : {
          name: 'Elena Vance',
          email: 'elena@frontierlab.ai',
          company: 'Frontier AI Research',
        }

  const selectedProject = projects.find((p) => p.id === selectedProjectId) || projects[0]

  const handleCreateProject = (e) => {
    e.preventDefault()
    if (!newProj.name.trim()) return
    const created = {
      id: `PRJ-${Math.floor(210 + Math.random() * 700)}`,
      name: newProj.name.trim(),
      taskType: newProj.taskType,
      domain: newProj.domain,
      totalTasks: Number(newProj.totalTasks) || 1000,
      completedTasks: 0,
      qaRate: 'Calibrating',
      taxonomy: 'v1.0 (Draft)',
      batches: [
        {
          name: 'Batch-01 · Pilot Calibration',
          labeled: 0,
          total: Math.min(250, Number(newProj.totalTasks) || 250),
          accepted: 0,
          fixed: 0,
          rejected: 0,
        },
      ],
      samples: [],
    }
    setProjects((prev) => [created, ...prev])
    setSelectedProjectId(created.id)
    setActiveTab('projects')
    setShowNewModal(false)
    setNewProj({ name: '', taskType: 'SFT & Reasoning', domain: 'Software Engineering', totalTasks: 2500 })
  }

  const handleExportJsonl = (project) => {
    const lines = (project.samples.length ? project.samples : [{ id: 'PILOT-001', project: project.name, status: 'Calibrating' }])
      .map((row) => JSON.stringify(row))
      .join('\n')
    const blob = new Blob([lines], { type: 'application/jsonl' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${project.id.toLowerCase()}-samples.jsonl`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleRequestPack = (id) => {
    setCatalog((prev) => prev.map((p) => (p.id === id ? { ...p, requested: true } : p)))
  }

  const handleSignOut = () => {
    logout()
    navigate('/client/login')
  }

  const totalVerified = projects.reduce((sum, p) => sum + p.completedTasks, 0)

  const navItems = [
    { id: 'overview', label: 'Overview' },
    { id: 'projects', label: 'Projects & Batches' },
    { id: 'evaluations', label: 'Model Evaluations' },
    { id: 'catalog', label: 'Data Pack Catalog' },
    { id: 'settings', label: 'API & Compliance' },
  ]

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950 flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 shrink-0 border-b lg:border-b-0 lg:border-r border-zinc-200 bg-white p-5 flex flex-col justify-between">
        <div>
          <Link to="/" className="flex items-center gap-2.5 mb-6">
            <Logo />
            <div>
              <div className="text-sm font-semibold tracking-tight text-zinc-950">MashGen</div>
              <div className="text-[11px] font-medium text-zinc-500">Client Data Engine</div>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setShowNewModal(true)}
            className="w-full mb-5 rounded-md bg-zinc-950 py-2 text-xs font-medium text-white hover:bg-zinc-800 transition-colors"
          >
            + New Dataset / Eval Project
          </button>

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
            <div className="text-sm font-semibold text-zinc-950 truncate">{profile.company}</div>
            <div className="text-xs text-zinc-500 truncate mt-0.5">{profile.email}</div>
            <span className="mt-2 inline-block rounded bg-blue-50 border border-blue-200 px-2 py-0.5 text-[11px] font-medium text-blue-700">
              Enterprise NDA Active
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
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-950">{profile.company}</h1>
            <p className="text-sm text-zinc-500 mt-0.5">
              Data Engine Workspace · Managed by {profile.name}
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            {!user && (
              <button
                type="button"
                onClick={() => loginClient()}
                className="rounded-md border border-zinc-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-50"
              >
                Save Demo Session
              </button>
            )}
            <Link
              to="/talent/dashboard"
              className="rounded-md border border-zinc-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-50"
            >
              Switch to Talent Workspace →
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
                  {projects.length}
                </div>
                <div className="text-xs text-zinc-500 mt-1">SFT, RLHF &amp; Private Evals</div>
              </div>
              <div className="rounded-xl border border-zinc-200 bg-white p-5">
                <div className="text-xs font-medium text-zinc-500">Verified Samples</div>
                <div className="font-mono tabular-nums text-2xl font-semibold text-zinc-950 mt-2">
                  {totalVerified.toLocaleString()}
                </div>
                <div className="text-xs text-emerald-700 mt-1">Ready for JSONL / Parquet</div>
              </div>
              <div className="rounded-xl border border-zinc-200 bg-white p-5">
                <div className="text-xs font-medium text-zinc-500">Avg. QA Acceptance</div>
                <div className="font-mono tabular-nums text-2xl font-semibold text-emerald-700 mt-2">
                  98.5%
                </div>
                <div className="text-xs text-zinc-500 mt-1">3-stage reviewer consensus</div>
              </div>
              <div className="rounded-xl border border-zinc-200 bg-white p-5">
                <div className="text-xs font-medium text-zinc-500">Latest Eval Lift</div>
                <div className="font-mono tabular-nums text-2xl font-semibold text-blue-700 mt-2">
                  +18.4%
                </div>
                <div className="text-xs text-zinc-500 mt-1">On SWE-Verify v2 suite</div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-zinc-950">Active Engagements</h2>
                <button
                  type="button"
                  onClick={() => setActiveTab('projects')}
                  className="text-xs font-medium text-blue-700 hover:underline"
                >
                  Open Batch Inspector →
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {projects.map((proj) => {
                  const pct = Math.round((proj.completedTasks / proj.totalTasks) * 100)
                  return (
                    <div
                      key={proj.id}
                      onClick={() => {
                        setSelectedProjectId(proj.id)
                        setActiveTab('projects')
                      }}
                      className="cursor-pointer rounded-xl border border-zinc-200 bg-white p-6 hover:border-zinc-400 transition-colors"
                    >
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="font-mono text-zinc-500">{proj.id}</span>
                        <span className="rounded bg-zinc-100 border border-zinc-200 px-2 py-0.5 font-medium text-zinc-700">
                          {proj.taskType}
                        </span>
                      </div>
                      <h3 className="text-base font-semibold text-zinc-950 mb-1">{proj.name}</h3>
                      <p className="text-xs text-zinc-500 mb-4">
                        {proj.domain} · Taxonomy {proj.taxonomy}
                      </p>
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="font-mono text-zinc-600">
                          {proj.completedTasks.toLocaleString()} / {proj.totalTasks.toLocaleString()} tasks
                        </span>
                        <span className="font-mono font-semibold text-zinc-950">{pct}%</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-zinc-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-blue-700"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {/* PROJECTS & BATCHES */}
        {activeTab === 'projects' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {projects.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedProjectId(p.id)}
                    className={`rounded-md px-3.5 py-2 text-xs font-medium border transition-colors ${
                      p.id === selectedProject.id
                        ? 'bg-zinc-950 text-white border-zinc-950'
                        : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400'
                    }`}
                  >
                    {p.id} · {p.name}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => handleExportJsonl(selectedProject)}
                className="rounded-md border border-zinc-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-900 hover:bg-zinc-50"
              >
                Export JSONL
              </button>
            </div>

            <div className="flex gap-2 border-b border-zinc-200 pb-3">
              {['batches', 'samples'].map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setProjectSubTab(sub)}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-medium ${
                    projectSubTab === sub
                      ? 'bg-zinc-950 text-white'
                      : 'text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100'
                  }`}
                >
                  {sub === 'batches' ? 'Batches & Audit QA' : 'Sample Inspector'}
                </button>
              ))}
            </div>

            {projectSubTab === 'batches' ? (
              <div className="rounded-xl border border-zinc-200 bg-white overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-zinc-200 bg-zinc-50 text-xs font-medium uppercase tracking-wider text-zinc-500">
                    <tr>
                      <th className="px-5 py-3">Batch Name</th>
                      <th className="px-5 py-3">Progress</th>
                      <th className="px-5 py-3">Accepted</th>
                      <th className="px-5 py-3">Fixed</th>
                      <th className="px-5 py-3">Rejected</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200">
                    {selectedProject.batches.map((b) => (
                      <tr key={b.name}>
                        <td className="px-5 py-3.5 font-medium text-zinc-950">{b.name}</td>
                        <td className="px-5 py-3.5 font-mono text-xs text-zinc-700">
                          {b.labeled} / {b.total} ({Math.round((b.labeled / b.total) * 100)}%)
                        </td>
                        <td className="px-5 py-3.5 font-mono text-emerald-700 font-medium">{b.accepted}</td>
                        <td className="px-5 py-3.5 font-mono text-blue-700 font-medium">{b.fixed}</td>
                        <td className="px-5 py-3.5 font-mono text-zinc-500">{b.rejected}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="space-y-3">
                {selectedProject.samples.length === 0 ? (
                  <div className="rounded-xl border border-zinc-200 bg-white p-8 text-center text-sm text-zinc-500">
                    Pilot calibration batch is initializing. Verified samples will appear here within 72 hours.
                  </div>
                ) : (
                  selectedProject.samples.map((s) => (
                    <div key={s.id} className="rounded-xl border border-zinc-200 bg-white p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-xs font-semibold text-zinc-900">{s.id}</span>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="rounded bg-zinc-100 border border-zinc-200 px-2 py-0.5 text-zinc-700">
                            Rubric: {s.rubricScore}
                          </span>
                          <span className="rounded bg-emerald-50 border border-emerald-200 px-2 py-0.5 font-medium text-emerald-700">
                            {s.status}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-zinc-900 mb-2">{s.prompt}</p>
                      <div className="font-mono text-xs text-zinc-500">Verifier: {s.verifier}</div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}

        {/* MODEL EVALUATIONS */}
        {activeTab === 'evaluations' && (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-zinc-950">Private Benchmark Leaderboard</h2>
              <p className="text-sm text-zinc-500 mt-0.5">
                Compare model checkpoints across contamination-free MashGen evaluation suites.
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-zinc-200 bg-zinc-50 text-xs font-medium uppercase tracking-wider text-zinc-500">
                  <tr>
                    <th className="px-5 py-3">Model Checkpoint</th>
                    <th className="px-5 py-3">SWE-Verify</th>
                    <th className="px-5 py-3">Frontier-STEM</th>
                    <th className="px-5 py-3">Ops-Bench</th>
                    <th className="px-5 py-3">Safety QA</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {evalLeaderboard.map((row) => (
                    <tr key={row.checkpoint} className={row.highlight ? 'bg-blue-50/40' : ''}>
                      <td className={`px-5 py-3.5 font-medium ${row.highlight ? 'text-blue-700 font-semibold' : 'text-zinc-900'}`}>
                        {row.checkpoint}
                      </td>
                      <td className="px-5 py-3.5 font-mono tabular-nums text-zinc-900">{row.swe}%</td>
                      <td className="px-5 py-3.5 font-mono tabular-nums text-zinc-900">{row.stem}%</td>
                      <td className="px-5 py-3.5 font-mono tabular-nums text-zinc-900">{row.enterprise}%</td>
                      <td className="px-5 py-3.5 font-mono tabular-nums text-emerald-700 font-medium">
                        {row.safety}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* DATA CATALOG */}
        {activeTab === 'catalog' && (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-zinc-950">Off-the-Shelf Data Packs</h2>
              <p className="text-sm text-zinc-500 mt-0.5">
                Ready-to-license frontier datasets and RL environments available for immediate delivery.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {catalog.map((pack) => (
                <div
                  key={pack.id}
                  className="rounded-xl border border-zinc-200 bg-white p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs font-medium text-blue-700">{pack.domain}</div>
                    <h3 className="text-base font-semibold text-zinc-950 mt-1 mb-2">{pack.name}</h3>
                    <div className="text-xs text-zinc-500 space-y-1 mb-5">
                      <div>Volume: {pack.size}</div>
                      <div>Format: {pack.format}</div>
                    </div>
                  </div>
                  {pack.requested ? (
                    <span className="inline-block text-center rounded-md bg-emerald-50 border border-emerald-200 py-2 text-xs font-medium text-emerald-700">
                      Sample Access Requested
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleRequestPack(pack.id)}
                      className="rounded-md bg-zinc-950 py-2 text-xs font-medium text-white hover:bg-zinc-800"
                    >
                      Request Sample &amp; Licensing
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* API & COMPLIANCE */}
        {activeTab === 'settings' && (
          <div className="space-y-5 max-w-2xl">
            <h2 className="text-lg font-semibold text-zinc-950">API Access &amp; Data Security</h2>
            <div className="rounded-xl border border-zinc-200 bg-white p-6 space-y-4">
              <div>
                <div className="text-xs font-medium text-zinc-500 mb-1.5">
                  Data Engine API Key (Demo)
                </div>
                <div className="flex items-center gap-2">
                  <code className="flex-1 rounded-md bg-zinc-50 border border-zinc-200 px-3.5 py-2 text-xs text-zinc-800 font-mono">
                    mg_live_98f2a4c7e1b04d318a9c5e2100f4b8a2
                  </code>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText('mg_live_98f2a4c7e1b04d318a9c5e2100f4b8a2')
                      setCopiedKey(true)
                      setTimeout(() => setCopiedKey(false), 2000)
                    }}
                    className="rounded-md border border-zinc-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-50"
                  >
                    {copiedKey ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>
              <div className="pt-3 border-t border-zinc-200 text-xs text-zinc-600 space-y-1.5">
                <div>• Strict Zero-Reuse Policy: All custom datasets are exclusively owned by {profile.company}.</div>
                <div>• Automated PII scrubbing and NDA-bound vetted contributors.</div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Request New Project Modal */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 bg-zinc-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateProject}
            className="w-full max-w-lg rounded-xl border border-zinc-200 bg-white p-6 space-y-4 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
              <h3 className="text-base font-semibold text-zinc-950">New Dataset / Eval Project</h3>
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                className="text-xs font-medium text-zinc-500 hover:text-zinc-950"
              >
                Close
              </button>
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1.5">Project Name</label>
              <input
                type="text"
                required
                value={newProj.name}
                onChange={(e) => setNewProj({ ...newProj, name: e.target.value })}
                placeholder="e.g. TypeScript Full-Stack Agent Eval Suite"
                className="w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-950"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1.5">Task Type</label>
                <select
                  value={newProj.taskType}
                  onChange={(e) => setNewProj({ ...newProj, taskType: e.target.value })}
                  className="w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-950"
                >
                  <option>SFT &amp; Reasoning</option>
                  <option>RLHF / DPO</option>
                  <option>Private Eval Benchmark</option>
                  <option>RL Environment</option>
                  <option>Red-Teaming</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                  Target Volume (Tasks)
                </label>
                <input
                  type="number"
                  min={100}
                  value={newProj.totalTasks}
                  onChange={(e) => setNewProj({ ...newProj, totalTasks: e.target.value })}
                  className="w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-950"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1.5">Domain</label>
              <input
                type="text"
                value={newProj.domain}
                onChange={(e) => setNewProj({ ...newProj, domain: e.target.value })}
                className="w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-950"
              />
            </div>
            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                className="rounded-md border border-zinc-300 bg-white px-4 py-2 text-xs font-medium text-zinc-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-md bg-zinc-950 px-4 py-2 text-xs font-medium text-white hover:bg-zinc-800"
              >
                Create Project
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

export default ClientDashboard
