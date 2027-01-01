import SectionHeader from './SectionHeader';

const steps = [
  {
    title: 'Discovery call',
    note: 'Free',
    desc: 'You describe the problem. We tell you whether AI is the right fix.',
  },
  {
    title: 'Fixed scope and price',
    desc: 'Timeline and cost in writing before any work starts.',
  },
  {
    title: 'Weekly demos',
    desc: 'Working software every week, so there are no surprises.',
  },
  {
    title: 'Handover and support',
    desc: 'Documentation, plus support after launch.',
  },
];

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="container-page">
        <SectionHeader
          eyebrow="Process"
          title="How we work"
          intro="Four steps, in this order, on every project. You know the price before we start and you see progress every week."
        />

        <ol className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="relative">
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary/50 bg-surface-container font-manrope text-sm font-extrabold text-primary">
                  {i + 1}
                </span>
                <span className="hidden h-px flex-1 bg-outline-variant lg:block" aria-hidden="true" />
              </div>
              <h3 className="mt-6 flex flex-wrap items-center gap-2.5 font-manrope text-xl font-extrabold tracking-tight text-on-background">
                {step.title}
                {step.note && (
                  <span className="rounded-full bg-secondary-container px-2.5 py-0.5 font-inter text-[11px] font-semibold uppercase tracking-wider text-secondary">
                    {step.note}
                  </span>
                )}
              </h3>
              <p className="mt-3 font-inter text-base leading-relaxed text-on-surface-variant">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
