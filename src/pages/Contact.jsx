import { useState } from 'react'
import { supabase } from '../lib/supabase'

const OFFICE_EMAIL = 'mashgen4315@gmail.com'
const OFFICE_ADDRESS_LINE = "672J+W42 - Zaa'beel Second - Za'abeel"
const OFFICE_ADDRESS_CITY = 'Dubai - United Arab Emirates'
const OFFICE_ADDRESS_FULL = `${OFFICE_ADDRESS_LINE} - ${OFFICE_ADDRESS_CITY}`
const OFFICE_MAP_EMBED =
  "https://maps.google.com/maps?q=672J%2BW42%20Zaa'beel%20Second%20Za'abeel%20Dubai%20United%20Arab%20Emirates&z=16&output=embed"
const OFFICE_MAP_DIRECTIONS =
  "https://www.google.com/maps/search/?api=1&query=672J%2BW42+Zaa'beel+Second+Za'abeel+Dubai+United+Arab+Emirates"

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    inquiryType: 'Post-Training Dataset Pack',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setSubmitError('')

    const { error } = await supabase.from('client_inquiries').insert({
      source: 'contact_page',
      name: formData.name.trim(),
      email: formData.email.trim(),
      organization: formData.company.trim() || 'Not specified',
      role_title: '',
      need: formData.inquiryType,
      comments: formData.message.trim(),
    })

    setSubmitting(false)
    if (error) {
      setSubmitError(error.message)
      return
    }
    setSubmitted(true)
  }

  return (
    <div className="surface-canvas bg-white text-zinc-950">
      {/* Header */}
      <section className="editorial-grid border-b border-zinc-200 hairline py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-3">
              Contact
            </div>
            <h1 className="ink-primary text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-zinc-950 mb-4">
              Tell us what your model needs to improve.
            </h1>
            <p className="ink-secondary text-base sm:text-lg text-zinc-600 leading-relaxed">
              Share your target capabilities, evaluation requirements, or AI engineering scope. Our research and delivery leads respond within 24 hours with sample tasks and a proposal.
            </p>
          </div>
        </div>
      </section>

      {/* Form + Details */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="surface-card rounded-xl border border-zinc-200 bg-zinc-50 p-6 space-y-5">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Email</div>
                <a
                  href={`mailto:${OFFICE_EMAIL}`}
                  className="ink-primary text-base font-medium text-zinc-950 hover:text-blue-700 mt-1 block"
                >
                  {OFFICE_EMAIL}
                </a>
              </div>
              <div className="border-t border-zinc-200 hairline pt-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Office</div>
                <p className="ink-primary text-sm font-medium text-zinc-900 mt-1">{OFFICE_ADDRESS_LINE}</p>
                <p className="ink-secondary text-sm text-zinc-600">{OFFICE_ADDRESS_CITY}</p>
                <a
                  href={OFFICE_MAP_DIRECTIONS}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block mt-2 text-xs font-medium text-blue-700 hover:underline"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>

            {/* Embedded Map */}
            <div className="rounded-xl overflow-hidden border border-zinc-200 hairline bg-zinc-100">
              <iframe
                title={OFFICE_ADDRESS_FULL}
                src={OFFICE_MAP_EMBED}
                className="w-full h-64 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="surface-card rounded-xl border border-zinc-200 bg-white p-7 sm:p-9">
              {submitted ? (
                <div className="py-10 text-center space-y-3">
                  <div className="inline-block rounded bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-medium text-emerald-700">
                    Inquiry Received
                  </div>
                  <h2 className="ink-primary text-2xl font-semibold text-zinc-950">
                    Thank you, {formData.name || 'team'}.
                  </h2>
                  <p className="ink-secondary text-sm text-zinc-600 max-w-md mx-auto">
                    We have received your request regarding <strong>{formData.inquiryType}</strong> and will reply to {formData.email} within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false)
                      setFormData({
                        name: '',
                        email: '',
                        company: '',
                        inquiryType: 'Post-Training Dataset Pack',
                        message: '',
                      })
                    }}
                    className="btn-secondary-outline mt-4 rounded-md border border-zinc-300 bg-white px-4 py-2 text-xs font-medium text-zinc-900"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h2 className="ink-primary text-xl font-semibold text-zinc-950 mb-1">
                    Project &amp; Dataset Inquiry
                  </h2>
                  <p className="ink-secondary text-sm text-zinc-600 mb-5">
                    Provide brief technical context and we will follow up with relevant samples.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-zinc-700 ink-secondary mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-900"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-zinc-700 ink-secondary mb-1.5">
                        Work Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.ai"
                        className="w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-zinc-700 ink-secondary mb-1.5">
                        Organization / AI Lab
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Company name"
                        className="w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-900"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-zinc-700 ink-secondary mb-1.5">
                        Engagement Type
                      </label>
                      <select
                        value={formData.inquiryType}
                        onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                        className="w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-900"
                      >
                        <option>Post-Training Dataset Pack</option>
                        <option>Private Model Evaluation / Benchmark</option>
                        <option>Reinforcement Learning Environment</option>
                        <option>RLHF / Preference Data &amp; Red-Teaming</option>
                        <option>AI Automation / Applied Engineering</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-700 ink-secondary mb-1.5">
                      Technical Requirements
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe the domains, task types, volume, or capabilities you want to measure or train..."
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
                    className="btn-primary-solid w-full sm:w-auto rounded-md bg-zinc-950 px-6 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60 transition-colors"
                  >
                    {submitting ? 'Submitting...' : 'Submit Inquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
