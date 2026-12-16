import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabase'
import Logo from '../components/Logo'

const DOMAINS = [
  'All',
  'Software Engineering',
  'STEM & Math',
  'Finance & Legal',
  'Multimodal',
  'AI Safety',
]

const PROFILE_DOMAINS = [
  'Software Engineering & SWE Eval',
  'STEM / Math / Physics (PhD)',
  'Finance & Quantitative Analysis',
  'Legal & Policy Reasoning',
  'Healthcare & Biomedical',
  'Multimodal / Voice & Vision',
  'AI Safety & Red-Teaming',
]

const inputClass =
  'w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-900'
const labelClass = 'block text-xs font-medium text-zinc-700 mb-1.5'

const MashLabs = () => {
  const { user, loading, logout, requestProfileDeletion } = useAuth()
  const navigate = useNavigate()

  const [activeTab, setActiveTab] = useState('projects') // 'projects' | 'profile' | 'earnings'
  const [theme, setTheme] = useState(() => window.localStorage.getItem('mashgen-theme-v2') || 'light')
  const [projects, setProjects] = useState([])
  const [appliedIds, setAppliedIds] = useState([])
  const [payouts, setPayouts] = useState([])
  const [paymentRequestStatus, setPaymentRequestStatus] = useState(null)

  const [selectedDomain, setSelectedDomain] = useState('All')
  const [search, setSearch] = useState('')
  const [showAppliedOnly, setShowAppliedOnly] = useState(false)
  const [activeProject, setActiveProject] = useState(null)
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [appForm, setAppForm] = useState({
    name: '',
    email: '',
    profileUrl: '',
    availability: '15–25 hrs/week',
    note: '',
  })

  // Profile state
  const [profileForm, setProfileForm] = useState({
    name: '',
    email: '',
    headline: '',
    country: '',
    timezone: '',
    languages: 'English',
    bio: '',
    domain: PROFILE_DOMAINS[0],
    level: 'Senior / Staff (5+ yrs)',
    years_experience: '',
    availability: '20–30 hrs/week',
    hourly_rate: '',
    skillsText: '',
    education: '',
    linkedin_url: '',
    profile_url: '',
    resume_url: '',
    resume_filename: '',
    payout_method: 'Wise',
    payout_email: '',
  })
  const [profileSaving, setProfileSaving] = useState(false)
  const [profileSavedMsg, setProfileSavedMsg] = useState('')
  const [profileError, setProfileError] = useState('')
  const [resumeUploading, setResumeUploading] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [deleteConfirmText, setDeleteConfirmText] = useState('')
  const [deletingAccount, setDeletingAccount] = useState(false)
  const [deleteError, setDeleteError] = useState('')

  useEffect(() => {
    if (!loading && !user) {
      navigate('/talent/login', { replace: true })
    }
  }, [user, loading, navigate])

  useEffect(() => {
    if (!user) return
    let mounted = true

    const loadData = async () => {
      const [
        { data: dbProjects },
        { data: dbApps },
        { data: dbProfile },
        { data: dbPayouts },
        { data: dbPayReq },
      ] = await Promise.all([
        supabase.from('projects').select('*').eq('is_active', true).order('created_at', { ascending: true }),
        supabase.from('project_applications').select('project_id').eq('user_id', user.id),
        supabase.from('profiles').select('*').eq('id', user.id).maybeSingle(),
        supabase.from('payouts').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
        supabase.from('payment_method_requests').select('status').eq('user_id', user.id).maybeSingle(),
      ])

      if (!mounted) return
      setProjects(dbProjects || [])
      if (dbApps) setAppliedIds(dbApps.map((a) => a.project_id))
      if (dbPayouts) setPayouts(dbPayouts)
      if (dbPayReq?.status) setPaymentRequestStatus(dbPayReq.status)

      const p = dbProfile || {}
      setProfileForm({
        name: p.name || user.name || '',
        email: p.email || user.email || '',
        headline: p.headline || '',
        country: p.country || '',
        timezone: p.timezone || '',
        languages: p.languages || 'English',
        bio: p.bio || '',
        domain: p.domain || user.domain || PROFILE_DOMAINS[0],
        level: p.level || user.level || 'Senior / Staff (5+ yrs)',
        years_experience: p.years_experience || '',
        availability: p.availability || user.availability || '20–30 hrs/week',
        hourly_rate: p.hourly_rate || '',
        skillsText: Array.isArray(p.skills) ? p.skills.join(', ') : '',
        education: p.education || '',
        linkedin_url: p.linkedin_url || '',
        profile_url: p.profile_url || '',
        resume_url: p.resume_url || '',
        resume_filename: p.resume_filename || '',
        payout_method: p.payout_method || 'Wise',
        payout_email: p.payout_email || user.email || '',
      })
    }

    loadData()
    return () => {
      mounted = false
    }
  }, [user])

  const profileCompletion = useMemo(() => {
    const checks = [
      profileForm.name,
      profileForm.headline,
      profileForm.country,
      profileForm.bio,
      profileForm.years_experience,
      profileForm.skillsText,
      profileForm.education,
      profileForm.resume_filename,
    ]
    const filled = checks.filter((v) => v && String(v).trim().length > 0).length
    return Math.round((filled / checks.length) * 100)
  }, [profileForm])

  const earningsStats = useMemo(() => {
    const totalPaid = payouts
      .filter((p) => p.status === 'paid')
      .reduce((sum, p) => sum + Number(p.amount || 0), 0)
    const pending = payouts
      .filter((p) => p.status === 'pending' || p.status === 'processing')
      .reduce((sum, p) => sum + Number(p.amount || 0), 0)
    const totalHours = payouts.reduce((sum, p) => sum + Number(p.hours || 0), 0)
    return { totalPaid, pending, totalHours }
  }, [payouts])

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      if (showAppliedOnly && !appliedIds.includes(p.id)) return false
      if (selectedDomain !== 'All' && p.domain !== selectedDomain) return false
      if (search.trim()) {
        const q = search.toLowerCase()
        const hay = `${p.title} ${p.domain} ${p.summary} ${(p.requirements || []).join(' ')}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [projects, selectedDomain, search, showAppliedOnly, appliedIds])

  const openApplyModal = (project) => {
    setActiveProject(project)
    setSubmitError('')
    setAppForm({
      name: profileForm.name || user?.name || '',
      email: profileForm.email || user?.email || '',
      profileUrl: profileForm.linkedin_url || profileForm.profile_url || '',
      availability: profileForm.availability || '15–25 hrs/week',
      note: '',
    })
  }

  const handleApplySubmit = async (e) => {
    e.preventDefault()
    if (!activeProject || !user) return
    setSubmitting(true)
    setSubmitError('')

    const { error } = await supabase.from('project_applications').insert({
      user_id: user.id,
      project_id: activeProject.id,
      applicant_name: appForm.name.trim(),
      applicant_email: appForm.email.trim(),
      profile_url: appForm.profileUrl.trim(),
      availability: appForm.availability,
      note: appForm.note.trim(),
    })

    setSubmitting(false)

    if (error && error.code !== '23505') {
      setSubmitError(error.message)
      return
    }

    setAppliedIds((prev) => Array.from(new Set([...prev, activeProject.id])))
    setActiveProject(null)
  }

  const handleResumeUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file || !user) return
    setProfileError('')
    setProfileSavedMsg('')

    if (file.size > 5 * 1024 * 1024) {
      setProfileError('Resume file must be under 5 MB.')
      return
    }

    setResumeUploading(true)
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_')
    const storagePath = `${user.id}/${Date.now()}_${safeName}`

    const { error: uploadErr } = await supabase.storage
      .from('resumes')
      .upload(storagePath, file, { upsert: true })

    if (uploadErr) {
      setResumeUploading(false)
      setProfileError(`Resume upload failed: ${uploadErr.message}`)
      return
    }

    const { error: dbErr } = await supabase
      .from('profiles')
      .upsert(
        {
          id: user.id,
          email: user.email,
          name: profileForm.name || user.name,
          resume_url: storagePath,
          resume_filename: file.name,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'id' }
      )

    setResumeUploading(false)
    if (dbErr) {
      setProfileError(dbErr.message)
      return
    }

    setProfileForm((prev) => ({
      ...prev,
      resume_url: storagePath,
      resume_filename: file.name,
    }))
    setProfileSavedMsg('Resume uploaded and saved to your profile.')
  }

  const handleViewResume = async () => {
    if (!profileForm.resume_url) return
    const { data, error } = await supabase.storage
      .from('resumes')
      .createSignedUrl(profileForm.resume_url, 300)
    if (error || !data?.signedUrl) {
      setProfileError(error?.message || 'Could not open resume.')
      return
    }
    window.open(data.signedUrl, '_blank', 'noopener,noreferrer')
  }

  const handleSaveProfile = async (e) => {
    e.preventDefault()
    if (!user) return
    setProfileSaving(true)
    setProfileError('')
    setProfileSavedMsg('')

    const skillsArray = profileForm.skillsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)

    const { error } = await supabase
      .from('profiles')
      .upsert(
        {
          id: user.id,
          email: user.email,
          name: profileForm.name.trim(),
          headline: profileForm.headline.trim(),
          country: profileForm.country.trim(),
          timezone: profileForm.timezone.trim(),
          languages: profileForm.languages.trim(),
          bio: profileForm.bio.trim(),
          domain: profileForm.domain,
          level: profileForm.level,
          years_experience: profileForm.years_experience.trim(),
          availability: profileForm.availability,
          hourly_rate: profileForm.hourly_rate.trim(),
          skills: skillsArray,
          education: profileForm.education.trim(),
          linkedin_url: profileForm.linkedin_url.trim(),
          profile_url: profileForm.profile_url.trim(),
          resume_url: profileForm.resume_url,
          resume_filename: profileForm.resume_filename,
          payout_method: profileForm.payout_method,
          payout_email: profileForm.payout_email.trim(),
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'id' }
      )

    setProfileSaving(false)
    if (error) {
      setProfileError(error.message)
      return
    }
    setProfileSavedMsg('Profile saved to Supabase. Clients and project leads can now match you to roles.')
  }

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.dataset.theme = next
    window.localStorage.setItem('mashgen-theme-v2', next)
  }

  const userInitials = useMemo(() => {
    const src = (profileForm.name || user?.name || user?.email || 'M').trim()
    const parts = src.split(/\s+/)
    return (parts[0]?.[0] || '') + (parts[1]?.[0] || parts[0]?.[1] || '')
  }, [profileForm.name, user])

  const handleSignOut = async () => {
    await logout()
    navigate('/talent/login')
  }

  const handleDeleteAccount = async (e) => {
    e.preventDefault()
    if (deleteConfirmText.trim().toUpperCase() !== 'DELETE') {
      setDeleteError('Please type DELETE to confirm.')
      return
    }
    setDeletingAccount(true)
    setDeleteError('')

    const { error } = await requestProfileDeletion()
    setDeletingAccount(false)
    if (error) {
      setDeleteError(error.message)
      return
    }
    navigate('/talent/login', { replace: true })
  }

  if (loading || !user) {
    return (
      <div className="surface-subtle bg-zinc-50 min-h-screen flex items-center justify-center text-sm text-zinc-500">
        Loading MashLabs...
      </div>
    )
  }

  return (
    <div className="surface-subtle bg-zinc-50 min-h-screen text-zinc-950">
      {/* MashLabs Top Header */}
      <header className="surface-header sticky top-0 z-40 border-b border-zinc-200 hairline bg-white/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2.5">
              <Logo />
              <span className="ink-primary text-base font-semibold tracking-tight text-zinc-950">
                MashLabs
              </span>
            </Link>

            <nav className="surface-card flex items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-100/80 p-1">
              {[
                { id: 'projects', label: 'Projects' },
                { id: 'profile', label: 'Profile', badge: `${profileCompletion}%` },
                { id: 'earnings', label: 'Earnings' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs sm:text-sm font-medium transition-all ${
                    activeTab === tab.id
                      ? 'btn-primary-solid bg-zinc-950 text-white shadow-xs'
                      : 'ink-secondary text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span
                      className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                        activeTab === tab.id
                          ? 'bg-white/15 text-current'
                          : 'surface-subtle bg-white text-zinc-600 border border-zinc-200'
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="btn-secondary-outline rounded-md border border-zinc-200 bg-white p-2 text-zinc-600 hover:text-zinc-950 transition-colors"
            >
              {theme === 'dark' ? (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
            <div className="hidden md:flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-full bg-zinc-950 text-white font-mono text-xs font-semibold flex items-center justify-center uppercase">
                {userInitials}
              </div>
              <div className="flex flex-col leading-tight">
                <span className="ink-primary text-sm font-medium text-zinc-950">
                  {profileForm.name || user.name}
                </span>
                <span className="text-[11px] text-zinc-500">{user.email}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleSignOut}
              className="btn-secondary-outline rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-900 hover:bg-zinc-50 transition-colors"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* PROJECTS TAB */}
        {activeTab === 'projects' && (
          <>
            {profileCompletion < 80 && (
              <div className="surface-card mb-8 rounded-xl border border-zinc-200 bg-white p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex-1 max-w-xl">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="ink-primary text-sm font-semibold text-zinc-950">
                      Complete your profile to unlock priority matching
                    </span>
                    <span className="font-mono text-xs font-semibold text-blue-500">
                      {profileCompletion}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-zinc-200/70 overflow-hidden mb-2">
                    <div
                      className="h-full rounded-full bg-blue-600 transition-all duration-300"
                      style={{ width: `${profileCompletion}%` }}
                    />
                  </div>
                  <p className="ink-secondary text-xs text-zinc-500">
                    Upload your resume and add your domain skills so clients and project leads can match you faster.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('profile')}
                  className="btn-primary-solid shrink-0 rounded-md bg-zinc-950 px-4 py-2.5 text-xs font-medium text-white hover:bg-zinc-800 transition-colors"
                >
                  Set Up Profile →
                </button>
              </div>
            )}

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-zinc-200 hairline">
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-blue-700 mb-2">
                  MashLabs · Open Roles
                </div>
                <h1 className="ink-primary text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-zinc-950">
                  Browse active AI projects &amp; apply.
                </h1>
                <p className="ink-secondary text-sm sm:text-base text-zinc-600 mt-2 max-w-2xl">
                  Welcome, {profileForm.name || user.name}. Select any project below to submit your application. Approved contributors receive onboarding and weekly payouts.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:w-[22rem]">
                <div className="surface-card rounded-xl border border-zinc-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="ink-secondary text-xs font-medium text-zinc-500">Open projects</span>
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  </div>
                  <div className="ink-primary mt-2 text-3xl font-semibold tabular-nums tracking-tight text-zinc-950">
                    {projects.length}
                  </div>
                  <div className="ink-muted mt-1 text-[11px] text-zinc-500">Available to apply now</div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowAppliedOnly((v) => !v)}
                  aria-pressed={showAppliedOnly}
                  className={`rounded-xl border p-4 text-left shadow-xs transition-colors ${
                    showAppliedOnly
                      ? 'btn-primary-solid border-zinc-950 bg-zinc-950 text-white'
                      : 'surface-card border-zinc-200 bg-white text-zinc-950 hover:border-zinc-400'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-medium ${
                        showAppliedOnly ? 'opacity-80' : 'ink-secondary text-zinc-500'
                      }`}
                    >
                      My applications
                    </span>
                    <span
                      className={`text-[11px] font-medium ${
                        showAppliedOnly ? 'opacity-80' : 'text-blue-500'
                      }`}
                    >
                      {showAppliedOnly ? 'Showing' : 'View'}
                    </span>
                  </div>
                  <div
                    className={`mt-2 text-3xl font-semibold tabular-nums tracking-tight ${
                      showAppliedOnly ? '' : 'ink-primary'
                    }`}
                  >
                    {appliedIds.length}
                  </div>
                  <div className={`mt-1 text-[11px] ${showAppliedOnly ? 'opacity-75' : 'ink-muted text-zinc-500'}`}>
                    Submitted by you
                  </div>
                </button>
              </div>
            </div>

            <div className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {DOMAINS.map((domain) => {
                  const active = selectedDomain === domain
                  return (
                    <button
                      key={domain}
                      type="button"
                      onClick={() => setSelectedDomain(domain)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-zinc-950 text-white'
                          : 'surface-card border border-zinc-200 bg-white text-zinc-700 hover:text-zinc-950'
                      }`}
                    >
                      {domain}
                    </button>
                  )
                })}
              </div>

              <div className="w-full md:w-72">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search projects or skills..."
                  className="w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-900"
                />
              </div>
            </div>

            {filteredProjects.length === 0 ? (
              <div className="surface-card rounded-xl border border-zinc-200 bg-white p-10 sm:p-12 text-center shadow-xs">
                <div className="surface-subtle mx-auto mb-4 h-11 w-11 rounded-xl border border-zinc-200 hairline bg-zinc-50 flex items-center justify-center ink-secondary text-zinc-500">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="ink-primary text-lg font-semibold text-zinc-950">
                  {projects.length === 0
                    ? 'No open projects right now'
                    : 'No projects match your current filter'}
                </p>
                {projects.length === 0 ? (
                  <>
                    <p className="text-sm text-zinc-500 mt-1.5 max-w-md mx-auto">
                      New AI training and evaluation cohorts launch regularly. Complete your profile and upload your resume to be matched first.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveTab('profile')}
                        className="btn-primary-solid rounded-md bg-zinc-950 px-5 py-2.5 text-xs font-medium text-white hover:bg-zinc-800 transition-colors"
                      >
                        Complete Profile &amp; Upload Resume
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('earnings')}
                        className="btn-secondary-outline rounded-md border border-zinc-300 bg-white px-5 py-2.5 text-xs font-medium text-zinc-900 hover:bg-zinc-50 transition-colors"
                      >
                        Request Payment Method
                      </button>
                    </div>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDomain('All')
                      setSearch('')
                      setShowAppliedOnly(false)
                    }}
                    className="mt-3 text-sm font-medium text-blue-700 hover:underline"
                  >
                    Reset filters
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredProjects.map((project) => {
                  const isApplied = appliedIds.includes(project.id)
                  return (
                    <div
                      key={project.id}
                      className="surface-card rounded-xl border border-zinc-200 bg-white p-6 flex flex-col justify-between gap-5"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                            {project.domain}
                          </span>
                          <span
                            className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                              project.status === 'Priority'
                                ? 'bg-blue-50 text-blue-700 border border-blue-200'
                                : 'bg-zinc-100 text-zinc-700 border border-zinc-200'
                            }`}
                          >
                            {project.status}
                          </span>
                        </div>

                        <h2 className="ink-primary text-lg font-semibold tracking-tight text-zinc-950 mb-2">
                          {project.title}
                        </h2>
                        <p className="ink-secondary text-sm text-zinc-600 leading-relaxed mb-4">
                          {project.summary}
                        </p>

                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {(project.requirements || []).map((req) => (
                            <span
                              key={req}
                              className="rounded border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs text-zinc-700"
                            >
                              {req}
                            </span>
                          ))}
                        </div>

                        <div className="text-xs text-zinc-500">
                          <span className="font-medium text-zinc-700">Deliverable:</span>{' '}
                          {project.deliverable}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-zinc-200 hairline flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <div className="ink-primary font-mono text-sm font-semibold text-zinc-950">
                            {project.rate}
                          </div>
                          <div className="text-xs text-zinc-500">
                            {project.commitment} · {project.work_type || project.type}
                          </div>
                        </div>

                        {isApplied ? (
                          <span className="inline-flex items-center rounded-md border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-medium text-emerald-700">
                            Application Submitted
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => openApplyModal(project)}
                            className="btn-primary-solid rounded-md bg-zinc-950 px-4 py-2 text-xs font-medium text-white hover:bg-zinc-800 transition-colors"
                          >
                            Apply for Project →
                          </button>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </>
        )}

        {/* PROFILE SETUP TAB */}
        {activeTab === 'profile' && (
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-zinc-200 hairline mb-8">
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-blue-700 mb-2">
                  Contributor Profile
                </div>
                <h1 className="ink-primary text-3xl font-semibold tracking-[-0.03em] text-zinc-950">
                  Personal &amp; professional details.
                </h1>
                <p className="ink-secondary text-sm text-zinc-600 mt-1">
                  Keep your resume and skills up to date so clients can review your background and match you with projects.
                </p>
              </div>
              <div className="surface-card rounded-lg border border-zinc-200 bg-white px-4 py-2.5 shrink-0">
                <div className="ink-secondary text-[11px] uppercase tracking-wider text-zinc-500">
                  Profile Strength
                </div>
                <div className="ink-primary font-mono text-xl font-semibold text-zinc-950">
                  {profileCompletion}%
                </div>
              </div>
            </div>

            {profileError && (
              <div className="mb-5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {profileError}
              </div>
            )}
            {profileSavedMsg && (
              <div className="mb-5 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                {profileSavedMsg}
              </div>
            )}

            {/* Resume Upload Card */}
            <div className="surface-card rounded-xl border border-zinc-200 bg-white p-6 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="ink-primary text-base font-semibold text-zinc-950">Resume / CV</h2>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    Upload PDF, DOC, or DOCX (max 5 MB). Stored securely in Supabase for project matching.
                  </p>
                  {profileForm.resume_filename && (
                    <div className="mt-2 flex items-center gap-3 text-xs">
                      <span className="rounded bg-emerald-50 border border-emerald-200 px-2.5 py-1 font-medium text-emerald-700">
                        Uploaded: {profileForm.resume_filename}
                      </span>
                      <button
                        type="button"
                        onClick={handleViewResume}
                        className="font-medium text-blue-700 hover:underline"
                      >
                        View / Download
                      </button>
                    </div>
                  )}
                </div>

                <label className="btn-primary-solid shrink-0 cursor-pointer rounded-md bg-zinc-950 px-4 py-2.5 text-xs font-medium text-white hover:bg-zinc-800 transition-colors text-center">
                  {resumeUploading
                    ? 'Uploading...'
                    : profileForm.resume_filename
                      ? 'Replace Resume'
                      : 'Upload Resume'}
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleResumeUpload}
                    disabled={resumeUploading}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-6">
              {/* Personal Details */}
              <div className="surface-card rounded-xl border border-zinc-200 bg-white p-6 space-y-4">
                <h2 className="ink-primary text-base font-semibold text-zinc-950 pb-2 border-b border-zinc-100">
                  Personal Details
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Full Name *</label>
                    <input
                      type="text"
                      required
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Email Address</label>
                    <input
                      type="email"
                      disabled
                      value={profileForm.email}
                      className={`${inputClass} bg-zinc-50 text-zinc-500 cursor-not-allowed`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className={labelClass}>Country / Location</label>
                    <input
                      type="text"
                      value={profileForm.country}
                      onChange={(e) => setProfileForm({ ...profileForm, country: e.target.value })}
                      placeholder="e.g. United Arab Emirates"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Timezone</label>
                    <input
                      type="text"
                      value={profileForm.timezone}
                      onChange={(e) => setProfileForm({ ...profileForm, timezone: e.target.value })}
                      placeholder="e.g. UTC+4 / EST"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Languages</label>
                    <input
                      type="text"
                      value={profileForm.languages}
                      onChange={(e) => setProfileForm({ ...profileForm, languages: e.target.value })}
                      placeholder="e.g. English, Arabic, Urdu"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Professional Bio</label>
                  <textarea
                    rows={3}
                    value={profileForm.bio}
                    onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                    placeholder="Summarize your technical background, research areas, or enterprise experience..."
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Professional Details */}
              <div className="surface-card rounded-xl border border-zinc-200 bg-white p-6 space-y-4">
                <h2 className="ink-primary text-base font-semibold text-zinc-950 pb-2 border-b border-zinc-100">
                  Professional Details &amp; Matching
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Professional Headline</label>
                    <input
                      type="text"
                      value={profileForm.headline}
                      onChange={(e) => setProfileForm({ ...profileForm, headline: e.target.value })}
                      placeholder="e.g. Senior Python Engineer · Distributed Systems"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Education / Highest Degree</label>
                    <input
                      type="text"
                      value={profileForm.education}
                      onChange={(e) => setProfileForm({ ...profileForm, education: e.target.value })}
                      placeholder="e.g. MS Computer Science, PhD Physics"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Primary Domain</label>
                    <select
                      value={profileForm.domain}
                      onChange={(e) => setProfileForm({ ...profileForm, domain: e.target.value })}
                      className={inputClass}
                    >
                      {PROFILE_DOMAINS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Experience Level</label>
                    <select
                      value={profileForm.level}
                      onChange={(e) => setProfileForm({ ...profileForm, level: e.target.value })}
                      className={inputClass}
                    >
                      <option>Mid-Level (3–5 yrs)</option>
                      <option>Senior / Staff (5+ yrs)</option>
                      <option>PhD / Academic Researcher</option>
                      <option>Industry Practitioner (MD / JD / CFA)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className={labelClass}>Years of Experience</label>
                    <input
                      type="text"
                      value={profileForm.years_experience}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, years_experience: e.target.value })
                      }
                      placeholder="e.g. 6 years"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Weekly Availability</label>
                    <select
                      value={profileForm.availability}
                      onChange={(e) => setProfileForm({ ...profileForm, availability: e.target.value })}
                      className={inputClass}
                    >
                      <option>10–15 hrs/week</option>
                      <option>20–30 hrs/week</option>
                      <option>30–40 hrs/week (Full-time)</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Expected Hourly Rate (USD)</label>
                    <input
                      type="text"
                      value={profileForm.hourly_rate}
                      onChange={(e) => setProfileForm({ ...profileForm, hourly_rate: e.target.value })}
                      placeholder="e.g. $85/hr"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Key Skills (comma-separated)</label>
                  <input
                    type="text"
                    value={profileForm.skillsText}
                    onChange={(e) => setProfileForm({ ...profileForm, skillsText: e.target.value })}
                    placeholder="Python, PyTorch, SQL, RLHF Rubrics, Docker, TypeScript"
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>LinkedIn URL</label>
                    <input
                      type="url"
                      value={profileForm.linkedin_url}
                      onChange={(e) => setProfileForm({ ...profileForm, linkedin_url: e.target.value })}
                      placeholder="https://linkedin.com/in/..."
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Portfolio / Scholar / Personal Site</label>
                    <input
                      type="url"
                      value={profileForm.profile_url}
                      onChange={(e) => setProfileForm({ ...profileForm, profile_url: e.target.value })}
                      placeholder="https://..."
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={profileSaving}
                  className="btn-primary-solid rounded-md bg-zinc-950 px-6 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60"
                >
                  {profileSaving ? 'Saving Profile...' : 'Save Profile'}
                </button>
              </div>
            </form>

            {/* Danger Zone: Delete Profile */}
            <div className="danger-card mt-10 rounded-xl border border-red-200 bg-red-50/50 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="danger-title text-base font-semibold text-red-900">Delete Profile</h2>
                <p className="danger-text text-xs text-red-700 mt-1 max-w-xl">
                  Request deletion of your MashLabs profile. Your account will be immediately restricted and signed out until an administrator permanently removes it.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowDeleteModal(true)
                  setDeleteConfirmText('')
                  setDeleteError('')
                }}
                className="danger-btn shrink-0 rounded-md border border-red-300 bg-white px-4 py-2 text-xs font-medium text-red-700 hover:bg-red-600 hover:text-white transition-colors"
              >
                Delete Profile
              </button>
            </div>
          </div>
        )}

        {/* EARNINGS TAB */}
        {activeTab === 'earnings' && (
          <div className="max-w-5xl mx-auto">
            <div className="pb-6 border-b border-zinc-200 hairline mb-8">
              <div className="font-mono text-xs uppercase tracking-widest text-blue-700 mb-2">
                MashLabs Payouts
              </div>
              <h1 className="ink-primary text-3xl font-semibold tracking-[-0.03em] text-zinc-950">
                Earnings &amp; payout history.
              </h1>
              <p className="ink-secondary text-sm text-zinc-600 mt-1">
                Verified project hours are settled weekly to your configured payout method.
              </p>
            </div>

            {/* Summary KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <div className="surface-card rounded-xl border border-zinc-200 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-zinc-500">Total paid</span>
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                </div>
                <div className="ink-primary text-3xl font-semibold tabular-nums tracking-tight text-zinc-950 mt-2">
                  ${earningsStats.totalPaid.toFixed(2)}
                </div>
                <div className="text-[11px] text-zinc-500 mt-1">Settled to your payout account</div>
              </div>
              <div className="surface-card rounded-xl border border-zinc-200 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-zinc-500">Pending payout</span>
                  <span className="h-2 w-2 rounded-full bg-amber-500" />
                </div>
                <div className="ink-primary text-3xl font-semibold tabular-nums tracking-tight text-zinc-950 mt-2">
                  ${earningsStats.pending.toFixed(2)}
                </div>
                <div className="text-[11px] text-zinc-500 mt-1">Scheduled for next weekly cycle</div>
              </div>
              <div className="surface-card rounded-xl border border-zinc-200 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-zinc-500">Logged hours</span>
                  <span className="h-2 w-2 rounded-full bg-blue-600" />
                </div>
                <div className="ink-primary text-3xl font-semibold tabular-nums tracking-tight text-zinc-950 mt-2">
                  {earningsStats.totalHours.toFixed(1)} <span className="text-base font-medium text-zinc-500">hrs</span>
                </div>
                <div className="text-[11px] text-zinc-500 mt-1">Verified across active projects</div>
              </div>
            </div>

            {/* Payout Method Setup */}
            <div className="surface-card rounded-xl border border-zinc-200 bg-white p-6 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="ink-primary text-base font-semibold text-zinc-950">Payout Method</h2>
                <p className="text-xs text-zinc-500 mt-1">
                  {paymentRequestStatus === 'approval_waiting'
                    ? 'Your request to add a payment method is awaiting approval. Our finance team will reach out via email to complete payout onboarding.'
                    : paymentRequestStatus === 'approved'
                      ? 'Your payment method has been approved for weekly MashLabs payouts.'
                      : 'Submit a request to add your preferred payment method for weekly MashLabs payouts.'}
                </p>
              </div>

              {paymentRequestStatus === 'approval_waiting' ? (
                <span className="shrink-0 inline-flex items-center rounded-md border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-medium text-amber-800">
                  Approval Waiting
                </span>
              ) : paymentRequestStatus === 'approved' ? (
                <span className="shrink-0 inline-flex items-center rounded-md border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-medium text-emerald-700">
                  Approved
                </span>
              ) : (
                <button
                  type="button"
                  disabled={profileSaving}
                  onClick={async () => {
                    if (!user) return
                    setProfileSaving(true)
                    const { error } = await supabase.from('payment_method_requests').insert({
                      user_id: user.id,
                      user_name: profileForm.name || user.name || '',
                      user_email: user.email,
                      status: 'approval_waiting',
                    })
                    setProfileSaving(false)
                    if (!error || error.code === '23505') {
                      setPaymentRequestStatus('approval_waiting')
                    }
                  }}
                  className="btn-primary-solid shrink-0 rounded-md bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60 transition-colors"
                >
                  {profileSaving ? 'Submitting...' : 'Request to Add Payment Method'}
                </button>
              )}
            </div>

            {/* Payout History Table */}
            <div className="surface-card rounded-xl border border-zinc-200 bg-white overflow-hidden">
              <div className="px-6 py-4 border-b border-zinc-200 hairline">
                <h2 className="ink-primary text-base font-semibold text-zinc-950">Payout History</h2>
              </div>

              {payouts.length === 0 ? (
                <div className="p-10 text-center">
                  <p className="text-sm font-medium text-zinc-900">No payouts recorded yet.</p>
                  <p className="text-xs text-zinc-500 mt-1">
                    Once you are matched to a project and complete verified tasks, your earnings will appear here.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('projects')}
                    className="mt-4 rounded-md border border-zinc-300 bg-white px-4 py-2 text-xs font-medium text-zinc-900 hover:bg-zinc-50"
                  >
                    Browse Open Projects
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-zinc-50 text-xs uppercase tracking-wider text-zinc-500 border-b border-zinc-200">
                      <tr>
                        <th className="px-6 py-3 font-medium">Project</th>
                        <th className="px-6 py-3 font-medium">Period</th>
                        <th className="px-6 py-3 font-medium">Hours</th>
                        <th className="px-6 py-3 font-medium">Amount</th>
                        <th className="px-6 py-3 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200">
                      {payouts.map((row) => (
                        <tr key={row.id}>
                          <td className="px-6 py-3.5 font-medium text-zinc-950">{row.project_title}</td>
                          <td className="px-6 py-3.5 text-zinc-600">{row.period_label || '—'}</td>
                          <td className="px-6 py-3.5 font-mono text-zinc-700">{row.hours} hrs</td>
                          <td className="px-6 py-3.5 font-mono font-medium text-zinc-950">
                            ${Number(row.amount).toFixed(2)}
                          </td>
                          <td className="px-6 py-3.5">
                            <span
                              className={`inline-block rounded px-2 py-0.5 text-xs font-medium capitalize ${
                                row.status === 'paid'
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                  : 'bg-zinc-100 text-zinc-700 border border-zinc-200'
                              }`}
                            >
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Application Modal */}
      {activeProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-xs">
          <div className="surface-card w-full max-w-lg rounded-xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-xl">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-blue-700 mb-1">
                  Apply to MashLabs Project
                </div>
                <h3 className="ink-primary text-xl font-semibold tracking-tight text-zinc-950">
                  {activeProject.title}
                </h3>
                <p className="text-xs text-zinc-500 mt-1">
                  {activeProject.rate} · {activeProject.commitment}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="rounded-md border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-600 hover:text-zinc-950"
              >
                Close
              </button>
            </div>

            {submitError && (
              <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-3.5 py-2 text-xs text-red-700">
                {submitError}
              </div>
            )}

            <form onSubmit={handleApplySubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={appForm.name}
                    onChange={(e) => setAppForm({ ...appForm, name: e.target.value })}
                    className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    value={appForm.email}
                    onChange={(e) => setAppForm({ ...appForm, email: e.target.value })}
                    className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">
                    LinkedIn / Portfolio / CV URL *
                  </label>
                  <input
                    type="url"
                    required
                    value={appForm.profileUrl}
                    onChange={(e) => setAppForm({ ...appForm, profileUrl: e.target.value })}
                    placeholder="https://..."
                    className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">
                    Weekly Availability
                  </label>
                  <select
                    value={appForm.availability}
                    onChange={(e) => setAppForm({ ...appForm, availability: e.target.value })}
                    className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-900"
                  >
                    <option>10–15 hrs/week</option>
                    <option>15–25 hrs/week</option>
                    <option>25–40 hrs/week</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  Relevant Experience &amp; Note *
                </label>
                <textarea
                  rows={3}
                  required
                  value={appForm.note}
                  onChange={(e) => setAppForm({ ...appForm, note: e.target.value })}
                  placeholder="Briefly describe your domain background and relevant work..."
                  className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-900"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="rounded-md border border-zinc-300 bg-white px-4 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary-solid rounded-md bg-zinc-950 px-5 py-2 text-xs font-medium text-white hover:bg-zinc-800 disabled:opacity-60"
                >
                  {submitting ? 'Submitting...' : 'Submit Application'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Delete Account Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-xs">
          <div className="surface-card w-full max-w-md rounded-xl border border-zinc-200 bg-white p-6 shadow-xl">
            <h3 className="ink-primary text-lg font-semibold text-zinc-950 mb-1">
              Delete and restrict profile?
            </h3>
            <p className="ink-secondary text-xs text-zinc-600 leading-relaxed mb-4">
              Your profile will be immediately restricted, signed out, and flagged for administrator removal in Supabase. You will not be able to sign in again.
            </p>

            {deleteError && (
              <div className="mb-3 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                {deleteError}
              </div>
            )}

            <form onSubmit={handleDeleteAccount} className="space-y-4">
              <div>
                <label className="ink-secondary block text-xs font-medium text-zinc-700 mb-1.5">
                  Type <span className="font-mono font-semibold text-red-500">DELETE</span> to confirm
                </label>
                <input
                  type="text"
                  required
                  value={deleteConfirmText}
                  onChange={(e) => setDeleteConfirmText(e.target.value)}
                  placeholder="DELETE"
                  className={inputClass}
                />
              </div>

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowDeleteModal(false)}
                  className="btn-secondary-outline rounded-md border border-zinc-300 bg-white px-4 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={deletingAccount || deleteConfirmText.trim().toUpperCase() !== 'DELETE'}
                  className="rounded-md bg-red-600 px-4 py-2 text-xs font-medium text-white hover:bg-red-700 disabled:opacity-50"
                >
                  {deletingAccount ? 'Deleting...' : 'Delete Permanently'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default MashLabs
