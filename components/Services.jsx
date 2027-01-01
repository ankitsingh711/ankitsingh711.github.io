import SectionHeader from './SectionHeader';

const services = [
  {
    title: 'AI agents and chatbots',
    desc: 'Assistants for support, sales and internal teams, connected to your own data and tools.',
    builds: ['Customer support agents', 'Document Q&A over your files', 'Internal knowledge assistants'],
  },
  {
    title: 'Workflow automation',
    desc: 'Repetitive work such as data entry, reporting and follow-ups, handed over to AI.',
    builds: ['Data entry and reporting', 'Reminders and follow-ups', 'Approvals and handoffs'],
  },
  {
    title: 'AI product MVPs',
    desc: 'A working first version of your AI product, ready for users and investors.',
    builds: ['Recommendation engines', 'AI features inside an existing product', 'Prototype to first users'],
  },
  {
    title: 'Web and mobile apps',
    desc: 'Full applications with AI built in where it helps.',
    builds: ['SaaS platforms and dashboards', 'Booking and payment flows', 'Admin and analytics tools'],
  },
];

const stack = [
  { group: 'AI', items: ['OpenAI, Claude, Gemini, Llama', 'LangChain and LangGraph', 'RAG and vector databases', 'Agents, tool calling, MCP'] },
  { group: 'Backend', items: ['Node.js and Express', 'Python and FastAPI', 'PostgreSQL and MongoDB', 'Redis and GraphQL'] },
  { group: 'Frontend', items: ['React and Next.js', 'TypeScript', 'Tailwind CSS', 'Mobile-ready web apps'] },
  { group: 'Cloud', items: ['AWS, Azure, Google Cloud', 'Docker and Kubernetes', 'GitHub Actions', 'Vercel'] },
];

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container-page">
        <SectionHeader
          eyebrow="Services"
          title="What we build"
          intro="Four kinds of work, each scoped to one problem in your business and priced before we start."
        />

        <ol className="mt-14 border-t hairline">
          {services.map((service, i) => (
            <li
              key={service.title}
              className="grid gap-x-10 gap-y-4 border-b hairline py-8 md:grid-cols-[3rem_1.1fr_1fr] md:py-10"
            >
              <span className="font-manrope text-sm font-bold text-primary" aria-hidden="true">
                0{i + 1}
              </span>
              <div>
                <h3 className="font-manrope text-2xl font-extrabold tracking-tight text-on-background md:text-[1.7rem]">
                  {service.title}
                </h3>
                <p className="mt-3 max-w-md font-inter text-base leading-relaxed text-on-surface-variant">
                  {service.desc}
                </p>
              </div>
              <div>
                <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.16em] text-on-surface-variant">
                  Typical builds
                </p>
                <ul className="mt-3 space-y-2">
                  {service.builds.map((b) => (
                    <li key={b} className="flex items-start gap-3 font-inter text-sm text-on-background">
                      <svg className="mt-0.5 h-4 w-4 shrink-0 text-primary" viewBox="0 0 60 60" aria-hidden="true">
                        <path d="M30 0 Q34 26 60 30 Q34 34 30 60 Q26 34 0 30 Q26 26 30 0Z" fill="currentColor" />
                      </svg>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <div className="panel mt-14 p-6 sm:p-8">
          <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.2em] text-on-surface-variant">
            Tech we use
          </p>
          <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stack.map((col) => (
              <div key={col.group}>
                <h3 className="font-manrope text-base font-bold text-on-background">{col.group}</h3>
                <ul className="mt-3 space-y-1.5">
                  {col.items.map((item) => (
                    <li key={item} className="font-inter text-sm text-on-surface-variant">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
