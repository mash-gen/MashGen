import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const checkPasswordRules = (pw) => ({
  length: pw.length > 8,
  upper: /[A-Z]/.test(pw),
  lower: /[a-z]/.test(pw),
  number: /[0-9]/.test(pw),
  special: /[^A-Za-z0-9]/.test(pw),
})

const EyeIcon = ({ open }) =>
  open ? (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18M10.584 10.587a2 2 0 002.828 2.829M9.363 5.365A9.466 9.466 0 0112 5c4.478 0 8.268 2.943 9.543 7a9.97 9.97 0 01-1.563 3.029m-5.858.908a3 3 0 01-4.243-4.243M6.228 6.228A10.45 10.45 0 002.457 12c1.275 4.057 5.065 7 9.543 7 1.61 0 3.133-.38 4.48-1.055" />
    </svg>
  ) : (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  )

const ResetPassword = () => {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const { updatePassword } = useAuth()
  const navigate = useNavigate()

  const rules = checkPasswordRules(password)
  const isStrong = Object.values(rules).every(Boolean)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!isStrong) {
      setError('Password must meet all security requirements below.')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setSubmitting(true)
    const { error: err } = await updatePassword(password)
    setSubmitting(false)

    if (err) {
      setError(err.message)
      return
    }
    setSuccess(true)
    setTimeout(() => navigate('/mashlabs'), 1500)
  }

  return (
    <div className="surface-subtle bg-zinc-50 min-h-[calc(100vh-4rem)] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="surface-card w-full max-w-md rounded-xl border border-zinc-200 bg-white p-8">
        <div className="font-mono text-xs uppercase tracking-widest text-blue-700 mb-2">
          Account Security
        </div>
        <h1 className="ink-primary text-2xl font-semibold tracking-tight text-zinc-950 mb-1">
          Set a new password
        </h1>
        <p className="ink-secondary text-sm text-zinc-600 mb-6">
          Choose a strong password for your MashGen Talent account.
        </p>

        {error && (
          <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
            {error}
          </div>
        )}

        {success ? (
          <div className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-4 text-sm text-emerald-800 space-y-2">
            <div className="font-medium">Password updated successfully.</div>
            <div>Redirecting you to MashLabs...</div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-zinc-700 ink-secondary mb-1.5">
                New Password *
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••"
                  className="w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 pr-10 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-900"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-800"
                >
                  <EyeIcon open={showPassword} />
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 ink-secondary mb-1.5">
                Confirm New Password *
              </label>
              <div className="relative">
                <input
                  type={showConfirm ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••••"
                  className="w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 pr-10 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-900"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((v) => !v)}
                  aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-800"
                >
                  <EyeIcon open={showConfirm} />
                </button>
              </div>
            </div>

            <div className="rounded-md border border-zinc-200 bg-zinc-50 p-3 text-xs space-y-1">
              <div className="font-medium text-zinc-700 mb-1">Password requirements:</div>
              <div className={rules.length ? 'text-emerald-700' : 'text-zinc-500'}>
                {rules.length ? '✓' : '•'} More than 8 characters (9+ chars)
              </div>
              <div className={rules.upper ? 'text-emerald-700' : 'text-zinc-500'}>
                {rules.upper ? '✓' : '•'} At least 1 uppercase letter (A–Z)
              </div>
              <div className={rules.lower ? 'text-emerald-700' : 'text-zinc-500'}>
                {rules.lower ? '✓' : '•'} At least 1 lowercase letter (a–z)
              </div>
              <div className={rules.number ? 'text-emerald-700' : 'text-zinc-500'}>
                {rules.number ? '✓' : '•'} At least 1 number (0–9)
              </div>
              <div className={rules.special ? 'text-emerald-700' : 'text-zinc-500'}>
                {rules.special ? '✓' : '•'} At least 1 special character (!@#$%^&*)
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary-solid w-full rounded-md bg-zinc-950 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60"
            >
              {submitting ? 'Updating...' : 'Update Password'}
            </button>

            <div className="text-center pt-1">
              <Link to="/talent/login" className="text-xs font-medium text-zinc-600 hover:text-zinc-950">
                Back to Sign In
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

export default ResetPassword
