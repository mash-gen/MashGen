import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const domainOptions = [
  'Software Engineering & SWE Eval',
  'STEM / Math / Physics (PhD)',
  'Finance & Quantitative Analysis',
  'Legal & Policy Reasoning',
  'Healthcare & Biomedical',
  'Multimodal / Voice & Vision',
  'AI Safety & Red-Teaming',
]

const levelOptions = [
  'Mid-Level (3–5 yrs)',
  'Senior / Staff (5+ yrs)',
  'PhD / Academic Researcher',
  'Industry Practitioner (MD / JD / CFA)',
]

const checkPasswordRules = (pw) => ({
  length: pw.length > 8,
  upper: /[A-Z]/.test(pw),
  lower: /[a-z]/.test(pw),
  number: /[0-9]/.test(pw),
  special: /[^A-Za-z0-9]/.test(pw),
})

const RULE_LABELS = {
  length: 'More than 8 characters',
  upper: 'One uppercase letter',
  lower: 'One lowercase letter',
  number: 'One number',
  special: 'One special character',
}

const inputClass =
  'w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-900'

const labelClass = 'ink-secondary block text-xs font-medium text-zinc-700 mb-1.5'

const EyeIcon = ({ open }) =>
  open ? (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 3l18 18M10.584 10.587a2 2 0 002.828 2.829M9.363 5.365A9.466 9.466 0 0112 5c4.478 0 8.268 2.943 9.543 7a9.97 9.97 0 01-1.563 3.029m-5.858.908a3 3 0 01-4.243-4.243M6.228 6.228A10.45 10.45 0 002.457 12c1.275 4.057 5.065 7 9.543 7 1.61 0 3.133-.38 4.48-1.055"
      />
    </svg>
  ) : (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
      />
    </svg>
  )

const PasswordInput = ({ value, onChange, placeholder, show, onToggle, ariaLabel }) => (
  <div className="relative">
    <input
      type={show ? 'text' : 'password'}
      required
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`${inputClass} pr-10`}
    />
    <button
      type="button"
      onClick={onToggle}
      aria-label={show ? `Hide ${ariaLabel}` : `Show ${ariaLabel}`}
      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-800"
    >
      <EyeIcon open={show} />
    </button>
  </div>
)

const BULLETIN_ITEMS = [
  { tag: 'HIRING', text: 'Senior Python & SWE Agent Trajectory Authors · $85–$140/hr · Remote' },
  { tag: 'NEW', text: 'PhD STEM Reasoning & Proof Evaluators (Math / Physics) · $95–$160/hr' },
  { tag: 'PRIORITY', text: 'AI Safety & Adversarial Red-Teaming Analysts · $75–$125/hr' },
  { tag: 'OPEN', text: 'Enterprise Tool-Use & Multi-Turn RLHF Specialists · $70–$115/hr' },
  { tag: 'PAYOUTS', text: 'Weekly Verified Payouts · 100% Remote · Flexible Async Schedule' },
  { tag: 'NEW', text: 'Quantitative Finance & Corporate Legal Reviewers · $90–$155/hr' },
]

const TalentAuth = ({ initialMode = 'login' }) => {
  const [mode, setMode] = useState(initialMode) // 'login' | 'signup' | 'forgot'
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    domain: domainOptions[0],
    level: levelOptions[1],
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const { user, loading, signInTalent, signUpTalent, signInWithOAuth, resetPassword } = useAuth()
  const navigate = useNavigate()

  const passwordRules = checkPasswordRules(form.password)
  const isPasswordStrong = Object.values(passwordRules).every(Boolean)

  useEffect(() => {
    setMode(initialMode)
    setError('')
    setNotice('')
  }, [initialMode])

  useEffect(() => {
    if (!loading && user) {
      navigate('/mashlabs', { replace: true })
    }
  }, [user, loading, navigate])

  const switchMode = (next) => {
    setMode(next)
    setError('')
    setNotice('')
  }

  const handleOAuth = async (provider) => {
    setError('')
    setNotice('')
    const { error: oauthErr } = await signInWithOAuth(provider)
    if (oauthErr) setError(oauthErr.message)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setNotice('')

    if (mode === 'forgot') {
      if (!form.email.trim()) {
        setError('Please enter your email address.')
        return
      }
      setSubmitting(true)
      const { error: resetErr } = await resetPassword(form.email.trim())
      setSubmitting(false)
      if (resetErr) {
        setError(resetErr.message)
      } else {
        setNotice('Password reset link sent. Please check your inbox.')
      }
      return
    }

    if (!form.email.trim() || !form.password) {
      setError('Please enter your email and password.')
      return
    }

    if (mode === 'signup') {
      if (!form.name.trim()) {
        setError('Please enter your full name.')
        return
      }
      if (!isPasswordStrong) {
        setError('Your password does not meet all the requirements below.')
        return
      }
      if (form.password !== form.confirmPassword) {
        setError('Passwords do not match.')
        return
      }
    }

    setSubmitting(true)
    try {
      if (mode === 'signup') {
        const res = await signUpTalent({
          name: form.name.trim(),
          email: form.email.trim(),
          password: form.password,
          domain: form.domain,
          level: form.level,
          availability: '20–30 hrs/week',
          profileUrl: '',
        })
        if (res.error) {
          setError(res.error.message)
        } else if (res.needsEmailConfirmation) {
          setNotice('Account created. Check your email to confirm your address, then sign in.')
        } else {
          navigate('/mashlabs')
        }
      } else {
        const res = await signInTalent({
          email: form.email.trim(),
          password: form.password,
        })
        if (res.error) {
          setError(res.error.message)
        } else {
          navigate('/mashlabs')
        }
      }
    } finally {
      setSubmitting(false)
    }
  }

  const title =
    mode === 'forgot' ? 'Reset your password' : mode === 'login' ? 'Sign in to MashLabs' : 'Create your account'

  const subtitle =
    mode === 'forgot'
      ? 'Enter your email and we will send you a reset link.'
      : mode === 'login'
        ? 'Access open projects and submit your applications.'
        : 'Create an account to browse and apply to projects.'

  const submitLabel = submitting
    ? 'Please wait...'
    : mode === 'forgot'
      ? 'Send reset link'
      : mode === 'login'
        ? 'Sign in'
        : 'Create account'

  return (
    <div className="surface-subtle bg-zinc-50 min-h-[calc(100vh-4rem)] flex flex-col">
      {/* Running News Bulletin Ticker */}
      <div className="w-full overflow-hidden border-b border-zinc-800 bg-zinc-950 text-white">
        <div className="flex items-center">
          <div className="shrink-0 z-10 flex items-center gap-2 bg-blue-700 px-3.5 py-2.5 text-[11px] font-mono font-semibold uppercase tracking-widest text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
            MashLabs Live
          </div>
          <div className="overflow-hidden flex-1 py-2.5">
            <div className="bulletin-track">
              {[...BULLETIN_ITEMS, ...BULLETIN_ITEMS].map((item, idx) => (
                <div
                  key={`${item.tag}-${idx}`}
                  className="flex items-center gap-2.5 px-6 text-xs text-zinc-200 whitespace-nowrap"
                >
                  <span className="rounded bg-zinc-800 border border-zinc-700 px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-zinc-300">
                    {item.tag}
                  </span>
                  <span>{item.text}</span>
                  <span className="text-zinc-600 pl-3">•</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 py-12 px-4 sm:px-6">
        <div className="surface-card mx-auto w-full max-w-md rounded-xl border border-zinc-200 bg-white p-8">
        <div className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-3">MashGen Talent</div>
        <h1 className="ink-primary text-2xl font-semibold tracking-tight text-zinc-950 mb-1">{title}</h1>
        <p className="ink-secondary text-sm text-zinc-600 mb-6">{subtitle}</p>

        {mode !== 'forgot' && (
          <>
            <div className="surface-subtle grid grid-cols-2 gap-1 rounded-md border border-zinc-200 hairline bg-zinc-100 p-1 mb-6">
              <button
                type="button"
                onClick={() => switchMode('login')}
                className={`rounded py-1.5 text-sm font-medium transition-colors ${
                  mode === 'login'
                    ? 'btn-primary-solid bg-zinc-950 text-white shadow-xs'
                    : 'ink-secondary text-zinc-600 hover:text-zinc-950'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => switchMode('signup')}
                className={`rounded py-1.5 text-sm font-medium transition-colors ${
                  mode === 'signup'
                    ? 'btn-primary-solid bg-zinc-950 text-white shadow-xs'
                    : 'ink-secondary text-zinc-600 hover:text-zinc-950'
                }`}
              >
                Create Account
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleOAuth('google')}
              className="btn-secondary-outline flex w-full items-center justify-center gap-2.5 rounded-md border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-50 transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                />
                <path
                  fill="#34A853"
                  d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z"
                />
                <path
                  fill="#EA4335"
                  d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                />
              </svg>
              Continue with Google
            </button>

            <div className="flex items-center gap-3 my-6">
              <div className="h-px flex-1 bg-zinc-200" />
              <span className="text-xs text-zinc-500">or</span>
              <div className="h-px flex-1 bg-zinc-200" />
            </div>
          </>
        )}

        {error && (
          <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
            {error}
          </div>
        )}

        {notice && (
          <div className="mb-4 rounded-md border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-800">
            {notice}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <div>
              <label className={labelClass}>Full name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your full name"
                className={inputClass}
              />
            </div>
          )}

          <div>
            <label className={labelClass}>Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className={inputClass}
            />
          </div>

          {mode !== 'forgot' && (
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="ink-secondary block text-xs font-medium text-zinc-700">Password</label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => switchMode('forgot')}
                    className="text-xs font-medium text-blue-700 hover:underline"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <PasswordInput
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Enter your password"
                show={showPassword}
                onToggle={() => setShowPassword((v) => !v)}
                ariaLabel="password"
              />
            </div>
          )}

          {mode === 'signup' && (
            <>
              <div>
                <label className={labelClass}>Confirm password</label>
                <PasswordInput
                  value={form.confirmPassword}
                  onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                  placeholder="Re-enter your password"
                  show={showConfirmPassword}
                  onToggle={() => setShowConfirmPassword((v) => !v)}
                  ariaLabel="confirm password"
                />
                {form.confirmPassword.length > 0 && form.password !== form.confirmPassword && (
                  <p className="mt-1.5 text-xs text-red-600">Passwords do not match.</p>
                )}
              </div>

              {form.password.length > 0 && (
                <ul className="grid grid-cols-1 gap-1 rounded-md bg-zinc-50 border border-zinc-200 px-3.5 py-3 text-xs">
                  {Object.entries(RULE_LABELS).map(([key, label]) => (
                    <li key={key} className={passwordRules[key] ? 'text-emerald-700' : 'text-zinc-500'}>
                      {passwordRules[key] ? '✓' : '○'} {label}
                    </li>
                  ))}
                </ul>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Primary domain</label>
                  <select
                    value={form.domain}
                    onChange={(e) => setForm({ ...form, domain: e.target.value })}
                    className={inputClass}
                  >
                    {domainOptions.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Experience level</label>
                  <select
                    value={form.level}
                    onChange={(e) => setForm({ ...form, level: e.target.value })}
                    className={inputClass}
                  >
                    {levelOptions.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary-solid w-full rounded-md bg-zinc-950 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60 transition-colors"
          >
            {submitLabel}
          </button>

          {mode === 'forgot' && (
            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => switchMode('login')}
                className="text-xs font-medium text-zinc-600 hover:text-zinc-950"
              >
                Back to sign in
              </button>
            </div>
          )}
        </form>

        <p className="mt-6 text-center text-xs ink-muted text-zinc-500">
          Looking to hire?{' '}
          <Link to="/client" className="ink-primary font-medium text-zinc-900 hover:underline">
            Visit the Client Portal
          </Link>
        </p>
        </div>
      </div>
    </div>
  )
}

export default TalentAuth
