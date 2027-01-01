import SectionHeader from './SectionHeader';

const featured = {
  name: 'Chumley.ai',
  kind: 'Workforce intelligence SaaS',
  value: '60%',
  valueLabel: 'less time spent processing payroll',
  desc: 'Scheduling, payroll logic, a bonus-rule engine and real-time dashboards, replacing spreadsheet workflows. It serves 40+ enterprise clients managing 2,000+ employees.',
  tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Docker'],
  url: 'https://chumley.ai',
};

const cases = [
  {
    name: 'AI support agent',
    kind: 'Customer support',
    value: '~90%',
    valueLabel: 'of customer queries resolved automatically',
    desc: 'Finds the relevant company knowledge, writes an answer grounded in it and scores its own confidence. When it is not sure, it hands the conversation to a human.',
    tags: ['AI agent', 'Retrieval', 'Human handoff'],
  },
  {
    name: 'DocuMind',
    kind: 'Document Q&A',
    value: '10,000+',
    valueLabel: 'pages an hour at 94% retrieval accuracy',
    desc: 'Retrieval-based Q&A over long documents, so legal and compliance teams stop reviewing them by hand.',
    tags: ['Python', 'FastAPI', 'RAG'],
    url: 'https://genai-rag-9r3b.onrender.com',
  },
  {
    name: 'bepay',
    kind: 'Payments dashboard',
    value: '3 weeks',
    valueLabel: 'from start to launch, 120+ merchants in month one',
    desc: 'Merchant dashboard for a crypto payments product, with transaction analytics and a webhook system.',
    tags: ['Next.js', 'React', 'TypeScript'],
    url: 'https://bepay-money.vercel.app',
  },
  {
    name: 'SmileSlot',
    kind: 'Clinic booking',
    value: '35%',
    valueLabel: 'fewer no-shows across 15+ clinics',
    desc: 'Dental booking and patient management with automated SMS reminders, handling 500+ appointments a day.',
    tags: ['React', 'Node.js', 'MongoDB'],
    url: 'https://smileslot.netlify.app/',
  },
  {
    name: 'LearnHub',
    kind: 'AI course platform',
    value: '3,000+',
    valueLabel: 'learners, rated 4.7 out of 5',
    desc: 'Course platform with live classes, recorded courses, quizzes and progress tracking.',
    tags: ['Next.js', 'PostgreSQL', 'Gemini'],
    url: 'https://house-of-edtech-eta.vercel.app',
  },
  {
    name: 'StylerApp',
    kind: 'Fashion recommendations',
    value: '5,000+',
    valueLabel: 'beta users, 78% satisfaction',
    desc: 'Recommendation engine that suggests personalised outfits using computer vision and collaborative filtering.',
    tags: ['React', 'Node.js', 'MongoDB'],
    url: 'https://styller.netlify.app/index.html',
  },
];

const earlier = [
  {
    name: 'SGTraDex',
    desc: 'Supply chain data exchange platform with 100K+ users across Southeast Asia. API response times improved by 45%.',
    url: 'https://www.sgtradex.com',
  },
  {
    name: 'Six Flags',
    desc: 'Ticketing and visitor management for a theme park chain with 25+ parks. Booking conversion up 22%.',
    url: 'https://sixflags.com',
  },
];

function LiveLink({ url, name }) {
  if (!url) return null;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 font-inter text-sm font-semibold text-primary transition-colors hover:text-on-background"
    >
      View {name} live
      <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
      </svg>
    </a>
  );
}

function Tags({ tags }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((t) => (
        <li key={t} className="chip">
          {t}
        </li>
      ))}
    </ul>
  );
}

export default function Work() {
  return (
    <section id="work" className="section section-band">
      <div className="container-page">
        <SectionHeader
          eyebrow="Work"
          title="Results we have delivered"
          intro="Each project is listed with the number it moved. These are measured figures from the projects themselves."
        />

        {/* Featured */}
        <article className="panel-raised mt-14 grid gap-8 p-7 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="metric text-6xl sm:text-7xl lg:text-8xl">{featured.value}</p>
            <p className="mt-4 max-w-xs font-inter text-base text-on-background">{featured.valueLabel}</p>
          </div>
          <div>
            <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.18em] text-on-surface-variant">
              {featured.kind}
            </p>
            <h3 className="mt-2 font-manrope text-3xl font-extrabold tracking-tight text-on-background">
              {featured.name}
            </h3>
            <p className="mt-4 font-inter text-base leading-relaxed text-on-surface-variant">{featured.desc}</p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <Tags tags={featured.tags} />
              <LiveLink url={featured.url} name={featured.name} />
            </div>
          </div>
        </article>

        {/* Grid */}
        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {cases.map((c) => (
            <article key={c.name} className="panel flex flex-col p-7">
              <p className="metric text-4xl sm:text-5xl">{c.value}</p>
              <p className="mt-3 font-inter text-sm text-on-background">{c.valueLabel}</p>
              <div className="mt-7 border-t hairline pt-6">
                <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.18em] text-on-surface-variant">
                  {c.kind}
                </p>
                <h3 className="mt-1.5 font-manrope text-xl font-extrabold tracking-tight text-on-background">
                  {c.name}
                </h3>
                <p className="mt-3 font-inter text-sm leading-relaxed text-on-surface-variant">{c.desc}</p>
              </div>
              <div className="mt-auto pt-6">
                <Tags tags={c.tags} />
                {c.url && (
                  <div className="mt-5">
                    <LiveLink url={c.url} name={c.name} />
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Earlier work */}
        <div className="mt-14 grid gap-8 border-t hairline pt-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <h3 className="font-manrope text-xl font-extrabold tracking-tight text-on-background">
              Our founder&apos;s earlier work
            </h3>
            <p className="mt-2 max-w-xs font-inter text-sm leading-relaxed text-on-surface-variant">
              Built as an engineer on other companies&apos; teams, before Ankoder. Not Ankoder clients.
            </p>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2">
            {earlier.map((e) => (
              <li key={e.name}>
                <h4 className="font-manrope text-base font-bold text-on-background">{e.name}</h4>
                <p className="mt-2 font-inter text-sm leading-relaxed text-on-surface-variant">{e.desc}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <p className="font-manrope text-xl font-bold text-on-background">Have a similar problem?</p>
          <a href="#contact" className="btn btn-primary">
            Tell us about it
          </a>
        </div>
      </div>
    </section>
  );
}
