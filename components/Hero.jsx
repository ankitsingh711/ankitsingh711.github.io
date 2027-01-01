const results = [
  {
    area: 'Customer support',
    value: '~90%',
    text: 'of customer queries resolved by an AI support agent',
  },
  {
    area: 'Payroll',
    value: '60%',
    text: 'less time spent processing payroll',
  },
  {
    area: 'Documents',
    value: '10,000+',
    text: 'pages read an hour, at 94% retrieval accuracy',
  },
  {
    area: 'Clinic bookings',
    value: '35%',
    text: 'fewer no-shows across 15+ clinics',
  },
];

const proof = [
  { value: '3+', label: 'years building production software' },
  { value: '10+', label: 'projects delivered' },
  { value: '8+', label: 'AI applications built' },
];

function Arrow() {
  return (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-[4.5rem]">
      <div className="hero-backdrop pointer-events-none absolute inset-0" />
      <div className="fine-grid pointer-events-none absolute inset-0" />

      <div className="container-page relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
        {/* Message */}
        <div className="rise-in">
          <p className="eyebrow mb-6">AI development agency</p>
          <h1 className="h-display">
            AI agents and automation that take <span className="gradient-text">real work</span> off your team.
          </h1>
          <p className="lead mt-6">
            Ankoder builds AI agents, workflow automations and AI-powered products for founders and business owners in
            the US, UK, Europe, the Middle East and Australia.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#contact" className="btn btn-primary">
              Book a free discovery call
              <Arrow />
            </a>
            <a href="#work" className="btn btn-ghost">
              See our work
            </a>
          </div>

          <dl className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t hairline pt-7">
            {proof.map((item) => (
              <div key={item.label}>
                <dt className="font-manrope text-2xl font-extrabold tracking-tight text-on-background md:text-3xl">
                  {item.value}
                </dt>
                <dd className="mt-1 font-inter text-xs leading-snug text-on-surface-variant md:text-sm">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Results board */}
        <div className="rise-in-2">
          <div className="panel-raised overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b hairline px-6 py-4">
              <p className="font-manrope text-sm font-bold text-on-background">Work we have taken off teams</p>
              <span className="chip !py-1">Measured on client projects</span>
            </div>
            <ul>
              {results.map((row, i) => (
                <li
                  key={row.area}
                  className={`grid grid-cols-[minmax(6.5rem,8.5rem)_1fr] items-center gap-5 px-6 py-5 ${
                    i > 0 ? 'border-t hairline' : ''
                  }`}
                >
                  <span className="metric text-3xl sm:text-4xl">{row.value}</span>
                  <span>
                    <span className="block font-inter text-[11px] font-semibold uppercase tracking-[0.16em] text-on-surface-variant">
                      {row.area}
                    </span>
                    <span className="mt-1 block font-inter text-sm leading-snug text-on-background">{row.text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <a
              href="#work"
              className="flex items-center justify-between gap-3 border-t hairline bg-surface-container-high px-6 py-4 font-inter text-sm font-semibold text-primary transition-colors hover:text-on-background"
            >
              Read the case studies
              <Arrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
