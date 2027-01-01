import SectionHeader from './SectionHeader';

// Names and profile links are left out until each client has confirmed they can be shown.
const testimonials = [
  {
    quote:
      "Ankit delivered our workforce management platform ahead of schedule with zero critical bugs. His ability to translate complex business rules into clean, maintainable code is exceptional. The bonus-rule engine he architected handles edge cases we didn't even think of.",
    role: 'Head of Product',
    company: 'Chumley.ai',
  },
  {
    quote:
      "The RAG system Ankit built for our document processing pipeline was production-ready on day one. He clearly understands not just the LangChain APIs but the actual reasoning behind chunking strategies, embedding models, and retrieval quality. Rare to find that depth.",
    role: 'CTO',
    company: 'DocuMind',
  },
  {
    quote:
      "Ankit built our merchant dashboard in 3 weeks flat — TypeScript, TanStack Query, Zod validation, MSW mocking, the works. The codebase is so clean I was able to onboard two new engineers with zero hand-holding. That's real craftsmanship.",
    role: 'Founder',
    company: 'bepay',
  },
  {
    quote:
      "We brought Ankit in to optimise our backend processing pipeline. He cut response times by 40% in the first two weeks — without touching the database schema. His understanding of Node.js internals and AWS Lambda cold starts is genuinely impressive.",
    role: 'Engineering Manager',
    company: 'Tuna Software',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="container-page">
        <SectionHeader eyebrow="Clients" title="What clients say" />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={t.company} className="panel flex flex-col p-7 sm:p-8">
              <span className="font-manrope text-5xl font-extrabold leading-none text-primary" aria-hidden="true">
                &ldquo;
              </span>
              <blockquote className="mt-2 font-inter text-base leading-relaxed text-on-background">
                {t.quote}
              </blockquote>
              <figcaption className="mt-auto pt-7">
                <span className="block font-manrope text-sm font-bold text-on-background">{t.role}</span>
                <span className="block font-inter text-sm text-on-surface-variant">{t.company}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
