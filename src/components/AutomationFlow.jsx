import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const steps = [
  {
    icon: '☎',
    label: 'Call received',
    detail: 'New customer enquiry',
    color: 'from-cyan-400 to-blue-500'
  },
  {
    icon: '✦',
    label: 'AI understands',
    detail: 'Intent & details captured',
    color: 'from-blue-400 to-indigo-500'
  },
  {
    icon: '⚡',
    label: 'Workflow runs',
    detail: 'CRM and calendar updated',
    color: 'from-indigo-400 to-violet-500'
  },
  {
    icon: '✓',
    label: 'Lead converted',
    detail: 'Appointment confirmed',
    color: 'from-violet-400 to-indigo-500'
  }
]

const activity = [
  'Voice agent answered in 0.8s',
  'Qualified a high-intent lead',
  'Booked a meeting for tomorrow',
  'Follow-up message delivered'
]

const AutomationFlow = () => {
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveStep((current) => (current + 1) % steps.length)
    }, 1600)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-xl"
    >
      <div className="absolute -inset-8 rounded-full bg-cyan-500/15 blur-3xl"></div>
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-violet-500/20 blur-3xl"></div>

      <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-slate-950/80 p-1.5 shadow-2xl shadow-cyan-950/60 backdrop-blur-2xl">
        <div className="automation-grid absolute inset-0 opacity-30"></div>
        <div className="relative rounded-[1.7rem] border border-white/10 bg-gradient-to-br from-white/[0.09] to-transparent p-5 sm:p-7">
          <div className="mb-7 flex items-center justify-between gap-4">
            <div>
              <div className="mb-1 flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">
                  Interactive demo
                </span>
              </div>
              <h3 className="text-xl font-bold text-white sm:text-2xl">AI Lead Engine</h3>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-right">
              <p className="text-[10px] uppercase tracking-wider text-slate-400">Running</p>
              <p className="text-sm font-bold text-cyan-300">24 / 7</p>
            </div>
          </div>

          <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="absolute left-[12%] right-[12%] top-8 hidden h-px bg-white/10 sm:block">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
                animate={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
                transition={{ duration: 0.45 }}
              />
            </div>

            {steps.map((step, index) => {
              const isActive = index === activeStep
              const isComplete = index < activeStep

              return (
                <motion.div
                  key={step.label}
                  className="relative z-10 flex flex-col items-center rounded-2xl border p-3 text-center"
                  animate={{
                    y: isActive ? -5 : 0,
                    borderColor: isActive ? 'rgba(103,232,249,0.55)' : 'rgba(255,255,255,0.08)',
                    backgroundColor: isActive ? 'rgba(8,145,178,0.14)' : 'rgba(255,255,255,0.025)'
                  }}
                  transition={{ duration: 0.35 }}
                >
                  <motion.div
                    animate={{
                      scale: isActive ? 1.12 : 1,
                      boxShadow: isActive
                        ? '0 0 24px rgba(34,211,238,0.42)'
                        : '0 0 0 rgba(34,211,238,0)'
                    }}
                    className={`mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${step.color} text-lg font-black text-white`}
                  >
                    {isComplete ? '✓' : step.icon}
                  </motion.div>
                  <p className="text-xs font-bold text-white sm:text-[13px]">{step.label}</p>
                  <p className="mt-1 hidden text-[10px] leading-snug text-slate-400 sm:block">{step.detail}</p>
                </motion.div>
              )
            })}
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-black/25">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <span className="text-xs font-semibold text-slate-300">Live activity</span>
              <span className="font-mono text-[10px] text-cyan-300">JUST NOW</span>
            </div>
            <div className="flex min-h-14 items-center gap-3 px-4 py-3">
              <div className={`flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-gradient-to-br ${steps[activeStep].color} text-sm text-white`}>
                {steps[activeStep].icon}
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.25 }}
                >
                  <p className="text-sm font-semibold text-white">{activity[activeStep]}</p>
                  <p className="text-xs text-slate-400">{steps[activeStep].detail}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-5 -left-3 rounded-2xl border border-white/15 bg-slate-900/95 px-4 py-3 shadow-xl backdrop-blur-xl sm:-left-7"
      >
        <p className="text-[10px] uppercase tracking-wider text-slate-400">Availability</p>
        <p className="text-lg font-black text-white">24 / 7 <span className="text-xs font-semibold text-emerald-400">always on</span></p>
      </motion.div>
    </motion.div>
  )
}

export default AutomationFlow
