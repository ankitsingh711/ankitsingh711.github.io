import SectionHeader from './SectionHeader';

const faqs = [
  {
    q: 'What does the first call cost?',
    a: 'Nothing. The discovery call is free. You describe the problem and we tell you whether AI is the right fix.',
  },
  {
    q: 'How do you price a project?',
    a: 'Every project has a fixed scope and a fixed price. You get the timeline and the cost in writing before any work starts.',
  },
  {
    q: 'How will I know the project is on track?',
    a: 'You see working software in a demo every week, so there are no surprises at the end.',
  },
  {
    q: 'What happens after launch?',
    a: 'We hand over the project with documentation, and we support it after launch.',
  },
  {
    q: 'What if AI is not the right answer for my problem?',
    a: 'We will say so on the discovery call. You get a straight answer on what AI can and cannot do for your business before you spend anything.',
  },
  {
    q: 'Where are you based, and who do you work with?',
    a: 'We are based in Lucknow, India, and work remotely with founders and business owners in the US, UK, Europe, the Middle East and Australia.',
  },
];

export default function Faq() {
  return (
    <section id="faq" className="section section-band">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeader
          eyebrow="FAQ"
          title="Questions we hear first"
          intro="If yours is not here, ask it on the discovery call."
        />

        <div className="border-t hairline">
          {faqs.map((item, i) => (
            <details key={item.q} className="faq group border-b hairline" open={i === 0}>
              <summary className="flex items-center justify-between gap-6 py-5">
                <span className="font-manrope text-lg font-bold text-on-background">{item.q}</span>
                <svg
                  className="faq-icon h-5 w-5 shrink-0 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeWidth={2} d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p className="max-w-2xl pb-6 font-inter text-base leading-relaxed text-on-surface-variant">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
