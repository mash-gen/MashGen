const capabilities = [
  'Call AI Agents',
  'Customer Support AI',
  'SEO Automation',
  'Email Marketing',
  'Custom AI Models',
  'LLM Training Data',
  'Web Platforms',
  'Mobile Apps'
]

const CapabilityMarquee = () => {
  const repeated = [...capabilities, ...capabilities]

  return (
    <div className="capability-marquee relative overflow-hidden border-y border-cyan-400/15 bg-[#071426] py-4 shadow-[0_8px_30px_rgba(2,6,23,0.3)] transition-colors duration-500">
      <div className="marquee-fade-left pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#071426] to-transparent"></div>
      <div className="marquee-fade-right pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#071426] to-transparent"></div>
      <div className="capability-track flex w-max items-center">
        {repeated.map((capability, index) => (
          <div key={`${capability}-${index}`} className="flex items-center">
            <span className="capability-label whitespace-nowrap px-6 text-sm font-bold uppercase tracking-[0.14em] text-slate-300 sm:px-9">
              {capability}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_0_8px_rgba(34,211,238,0.7)]"></span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CapabilityMarquee
