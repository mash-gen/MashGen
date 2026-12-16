const principles = [
  {
    title: 'Verifiable Quality Over Volume',
    detail: 'Every sample passes automated checks and multi-stage domain expert review before delivery.',
  },
  {
    title: 'Real Domain Specialists',
    detail: 'Our contributors are vetted software engineers, PhDs, and practitioners — never generic crowd-labelers.',
  },
  {
    title: 'Zero Contamination',
    detail: 'Private evaluation benchmarks and client datasets are strictly isolated under NDA with zero reuse.',
  },
  {
    title: 'Measured Model Lift',
    detail: 'We align every rubric and RL environment to measurable accuracy gains on your target workloads.',
  },
]

const About = () => {
  return (
    <div className="surface-canvas bg-white text-zinc-950">
      {/* Header */}
      <section className="editorial-grid border-b border-zinc-200 hairline py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-3">
              About MashGen
            </div>
            <h1 className="ink-primary text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-zinc-950 mb-5">
              Engineering human intelligence for frontier AI systems.
            </h1>
            <p className="ink-secondary text-base sm:text-lg text-zinc-600 leading-relaxed">
              MashGen builds the datasets, evaluation suites, RL environments, and applied AI infrastructure that turn pre-trained models into reliable production systems.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Principles */}
      <section className="py-16 lg:py-20 border-b border-zinc-200 hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <h2 className="ink-primary text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 mb-4">
              AI/ML &amp; Automation at the Core.
            </h2>
            <p className="ink-secondary text-sm sm:text-base text-zinc-600 leading-relaxed mb-4">
              Modern AI capability bottlenecks are rarely compute alone — they are data quality, evaluation fidelity, and workflow integration.
            </p>
            <p className="ink-secondary text-sm sm:text-base text-zinc-600 leading-relaxed">
              We operate at the intersection of frontier research data operations and applied engineering, connecting AI labs with vetted global experts while helping enterprises deploy reliable AI systems.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {principles.map((p) => (
              <div key={p.title} className="surface-card rounded-xl border border-zinc-200 bg-zinc-50 p-6">
                <h3 className="ink-primary text-base font-semibold text-zinc-950 mb-2">{p.title}</h3>
                <p className="ink-secondary text-sm text-zinc-600 leading-relaxed">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
