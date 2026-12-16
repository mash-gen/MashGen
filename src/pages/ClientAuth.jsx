import { useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

const needOptions = [
  'SFT & Reasoning Datasets',
  'RLHF / DPO Preference Data',
  'Private Model Evaluation & Benchmarks',
  'Reinforcement Learning Environments',
  'AI Safety & Red-Teaming',
  'Multimodal & Voice Datasets',
  'AI Automation & Call AI Agents',
  'Custom Enterprise AI Engagement',
]

const ClientAuth = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    organization: '',
    role: '',
    need: needOptions[0],
    comments: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setSubmitError('')

    const { error } = await supabase.from('client_inquiries').insert({
      source: 'client_portal',
      name: form.name.trim(),
      email: form.email.trim(),
      organization: form.organization.trim(),
      role_title: form.role.trim(),
      need: form.need,
      comments: form.comments.trim(),
    })

    setSubmitting(false)
    if (error) {
      setSubmitError(error.message)
      return
    }
    setSubmitted(true)
  }

  return (
    <div className="surface-subtle bg-zinc-50 min-h-[calc(100vh-4rem)] py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Editorial Panel */}
        <div className="lg:col-span-5 rounded-xl border border-zinc-800 bg-zinc-950 p-8 sm:p-10 text-white flex flex-col justify-between">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-5">
              MashGen Client Portal
            </div>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-tight mb-4">
              Tell us what you need for your AI models.
            </h1>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-8">
              Select your dataset, evaluation, or engineering requirement and share your details. Our research and delivery team will respond within 24 hours with sample packs and a tailored proposal.
            </p>

            <div className="space-y-4 border-t border-zinc-800 pt-6 text-sm">
              <div>
                <div className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                  Direct Email
                </div>
                <a
                  href="mailto:mashgen4315@gmail.com"
                  className="text-white hover:underline mt-0.5 block"
                >
                  mashgen4315@gmail.com
                </a>
              </div>
              <div>
                <div className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                  Pilot Turnaround
                </div>
                <div className="font-mono text-zinc-200 mt-0.5">&lt; 72 Hours · Strict NDA</div>
              </div>
            </div>
          </div>

          <div className="pt-6 mt-8 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
            <span>Zero Data Reuse · Contamination-Free QA</span>
            <Link to="/talent/login" className="font-medium text-white hover:underline">
              Talent Portal →
            </Link>
          </div>
        </div>

        {/* Right Contact Us Form Card */}
        <div className="surface-card lg:col-span-7 rounded-xl border border-zinc-200 bg-white p-8 sm:p-10">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="inline-block rounded bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-medium text-emerald-700">
                Request Submitted
              </div>
              <h2 className="ink-primary text-2xl font-semibold text-zinc-950">
                Thank you, {form.name}.
              </h2>
              <p className="ink-secondary text-sm text-zinc-600 max-w-md mx-auto leading-relaxed">
                We have received your request from <strong>{form.organization}</strong> regarding{' '}
                <strong>{form.need}</strong>. Our team will reach out to{' '}
                <strong>{form.email}</strong> within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false)
                  setForm({
                    name: '',
                    email: '',
                    organization: '',
                    role: '',
                    need: needOptions[0],
                    comments: '',
                  })
                }}
                className="btn-secondary-outline mt-2 rounded-md border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="mb-6">
                <h2 className="ink-primary text-2xl font-semibold tracking-tight text-zinc-950 mb-1">
                  Contact Us — Client Inquiry
                </h2>
                <p className="ink-secondary text-sm text-zinc-600">
                  Choose what you need below and provide your organization details.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 ink-secondary mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-700 ink-secondary mb-1.5">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@organization.com"
                    className="w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 ink-secondary mb-1.5">
                    Organization / Company *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.organization}
                    onChange={(e) => setForm({ ...form, organization: e.target.value })}
                    placeholder="Company or AI Lab name"
                    className="w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-700 ink-secondary mb-1.5">
                    Role / Title (Optional)
                  </label>
                  <input
                    type="text"
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    placeholder="e.g. Head of Post-Training, CTO"
                    className="w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 ink-secondary mb-1.5">
                  What Do You Need? *
                </label>
                <select
                  required
                  value={form.need}
                  onChange={(e) => setForm({ ...form, need: e.target.value })}
                  className="w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-900"
                >
                  {needOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 ink-secondary mb-1.5">
                  Comments &amp; Project Details *
                </label>
                <textarea
                  rows={5}
                  required
                  value={form.comments}
                  onChange={(e) => setForm({ ...form, comments: e.target.value })}
                  placeholder="Share your target domains, dataset volume, evaluation goals, or timeline..."
                  className="w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-900"
                />
              </div>

              {submitError && (
                <div className="rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
                  {submitError}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary-solid w-full rounded-md bg-zinc-950 py-3 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60 transition-colors"
              >
                {submitting ? 'Submitting...' : 'Submit Client Inquiry'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default ClientAuth
