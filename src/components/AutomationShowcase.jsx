import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const automations = [
  {
    id: 'voice',
    icon: '☎',
    label: 'Call AI Agent',
    eyebrow: 'Voice automation',
    headline: 'Never miss another customer call.',
    description: 'A natural-sounding AI agent answers, qualifies leads, books appointments, and transfers complex conversations to your team.',
    metric: '24/7',
    metricLabel: 'calls answered',
    impact: '+41%',
    impactLabel: 'more qualified leads',
    steps: ['Incoming call', 'Intent detected', 'Lead qualified', 'Meeting booked'],
    activity: ['Caller identified', 'Service requested', 'Calendar checked', 'Confirmation sent'],
    gradient: 'from-cyan-400 to-blue-500'
  },
  {
    id: 'support',
    icon: '✦',
    label: 'AI Support',
    eyebrow: 'Customer experience',
    headline: 'Resolve customer questions in seconds.',
    description: 'A brand-trained support agent understands your knowledge base, solves common requests, and escalates with full context.',
    metric: '68%',
    metricLabel: 'tickets automated',
    impact: '3.2x',
    impactLabel: 'faster response',
    steps: ['Message received', 'Context retrieved', 'Answer generated', 'Issue resolved'],
    activity: ['Customer verified', 'Policy found', 'Response reviewed', 'Ticket closed'],
    gradient: 'from-blue-400 to-indigo-500'
  },
  {
    id: 'marketing',
    icon: '↗',
    label: 'Growth Engine',
    eyebrow: 'Marketing automation',
    headline: 'Turn every lead into a timely conversation.',
    description: 'AI segments prospects, personalizes outreach, follows up automatically, and keeps your sales pipeline moving.',
    metric: '+36%',
    metricLabel: 'email engagement',
    impact: '12h',
    impactLabel: 'saved each week',
    steps: ['Lead captured', 'Audience segmented', 'Message personalized', 'Follow-up triggered'],
    activity: ['Lead enriched', 'Campaign selected', 'Email generated', 'CRM updated'],
    gradient: 'from-indigo-400 to-violet-500'
  },
  {
    id: 'seo',
    icon: '⌁',
    label: 'SEO System',
    eyebrow: 'Organic growth',
    headline: 'Build search visibility on autopilot.',
    description: 'Automate research, briefs, optimization, internal links, and reporting while your team keeps final editorial control.',
    metric: '4x',
    metricLabel: 'content output',
    impact: '+52%',
    impactLabel: 'organic visibility',
    steps: ['Keywords found', 'Brief created', 'Content optimized', 'Results tracked'],
    activity: ['Gap discovered', 'Outline prepared', 'Links suggested', 'Report delivered'],
    gradient: 'from-violet-400 to-indigo-500'
  }
]

const AutomationShowcase = () => {
  const [activeId, setActiveId] = useState(automations[0].id)
  const [activeStep, setActiveStep] = useState(0)
  const active = automations.find((item) => item.id === activeId)

  useEffect(() => {
    setActiveStep(0)
    const stepTimer = window.setInterval(() => {
      setActiveStep((current) => (current + 1) % active.steps.length)
    }, 1300)

    return () => window.clearInterval(stepTimer)
  }, [active])

  useEffect(() => {
    const automationTimer = window.setInterval(() => {
      setActiveId((current) => {
        const currentIndex = automations.findIndex((item) => item.id === current)
        return automations[(currentIndex + 1) % automations.length].id
      })
    }, 7000)

    return () => window.clearInterval(automationTimer)
  }, [])

  return (
    <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
      <div className="automation-grid absolute inset-0 opacity-35"></div>
      <div className="absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-3xl"></div>
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-violet-500/15 blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.9)]"></span>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">See automation in action</span>
            </div>
            <h2 className="max-w-4xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              One AI partner.{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                Every workflow connected.
              </span>
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
              Explore how MashGen turns repetitive work into intelligent systems that answer, decide, act, and improve.
            </p>
          </div>
          <Link
            to="/contact"
            className="button-shine group relative inline-flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-7 py-4 font-bold text-white shadow-xl shadow-cyan-950 transition-all hover:-translate-y-1 hover:shadow-cyan-500/25"
          >
            Automate My Business
            <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {automations.map((item) => {
              const isActive = item.id === activeId
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`group relative overflow-hidden rounded-2xl border p-5 text-left transition-all duration-400 ${
                    isActive
                      ? 'border-cyan-400/50 bg-white/10 shadow-xl shadow-cyan-950/60'
                      : 'border-white/10 bg-white/[0.035] hover:border-white/20 hover:bg-white/[0.07]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-automation"
                      className={`absolute inset-y-0 left-0 w-1 bg-gradient-to-b ${item.gradient}`}
                    />
                  )}
                  <div className="flex items-center gap-4">
                    <div className={`flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} text-xl font-black shadow-lg transition-transform group-hover:scale-105`}>
                      {item.icon}
                    </div>
                    <div>
                      <p className="font-bold text-white">{item.label}</p>
                      <p className="mt-1 text-xs text-slate-400">{item.eyebrow}</p>
                    </div>
                    <span className={`ml-auto text-xl transition-all ${isActive ? 'translate-x-0 text-cyan-300' : '-translate-x-1 text-slate-600 group-hover:translate-x-0'}`}>→</span>
                  </div>
                </button>
              )
            })}
          </div>

          <div className="relative min-h-[590px] overflow-hidden rounded-[2rem] border border-white/15 bg-white/[0.055] p-1.5 shadow-2xl shadow-black/40 backdrop-blur-xl">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/[0.04] to-violet-500/[0.06]"></div>
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.35 }}
                className="relative h-full rounded-[1.65rem] border border-white/10 bg-slate-950/75 p-6 sm:p-8"
              >
                <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-7 sm:flex-row sm:items-start">
                  <div>
                    <p className={`mb-2 bg-gradient-to-r ${active.gradient} bg-clip-text text-xs font-bold uppercase tracking-[0.2em] text-transparent`}>
                      {active.eyebrow}
                    </p>
                    <h3 className="max-w-xl text-2xl font-black text-white sm:text-3xl">{active.headline}</h3>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">{active.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-[11px] font-bold text-emerald-300">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400"></span>
                      DEMO
                    </span>
                  </div>
                </div>

                <div className="grid gap-4 py-6 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <p className="text-xs uppercase tracking-wider text-slate-500">Example capability</p>
                    <p className={`mt-2 bg-gradient-to-r ${active.gradient} bg-clip-text text-4xl font-black text-transparent`}>{active.metric}</p>
                    <p className="mt-1 text-sm text-slate-300">{active.metricLabel}</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <p className="text-xs uppercase tracking-wider text-slate-500">Illustrative impact</p>
                    <p className={`mt-2 bg-gradient-to-r ${active.gradient} bg-clip-text text-4xl font-black text-transparent`}>{active.impact}</p>
                    <p className="mt-1 text-sm text-slate-300">{active.impactLabel}</p>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/25 p-5">
                  <div className="mb-5 flex items-center justify-between">
                    <p className="text-sm font-bold text-white">Live workflow</p>
                    <p className="font-mono text-[10px] text-cyan-300">PROCESSING</p>
                  </div>
                  <div className="space-y-3">
                    {active.steps.map((step, index) => {
                      const isCurrent = index === activeStep
                      const isDone = index < activeStep
                      return (
                        <motion.div
                          key={step}
                          animate={{
                            borderColor: isCurrent ? 'rgba(34,211,238,0.45)' : 'rgba(255,255,255,0.07)',
                            backgroundColor: isCurrent ? 'rgba(8,145,178,0.12)' : 'rgba(255,255,255,0.025)'
                          }}
                          className="flex items-center gap-4 rounded-xl border px-4 py-3"
                        >
                          <div className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-black ${
                            isCurrent || isDone
                              ? `bg-gradient-to-br ${active.gradient} text-white`
                              : 'bg-white/5 text-slate-500'
                          }`}>
                            {isDone ? '✓' : index + 1}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className={`text-sm font-semibold ${isCurrent ? 'text-white' : 'text-slate-400'}`}>{step}</p>
                            <AnimatePresence mode="wait">
                              {isCurrent && (
                                <motion.p
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  exit={{ opacity: 0 }}
                                  className="mt-0.5 truncate text-xs text-cyan-300"
                                >
                                  {active.activity[index]}
                                </motion.p>
                              )}
                            </AnimatePresence>
                          </div>
                          {isCurrent && (
                            <div className="flex gap-1">
                              {[0, 1, 2].map((bar) => (
                                <motion.span
                                  key={bar}
                                  animate={{ height: [5, 15, 7] }}
                                  transition={{ duration: 0.7, repeat: Infinity, delay: bar * 0.14 }}
                                  className="w-1 rounded-full bg-cyan-400"
                                />
                              ))}
                            </div>
                          )}
                        </motion.div>
                      )
                    })}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AutomationShowcase
