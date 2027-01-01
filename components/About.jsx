import Image from 'next/image';
import SectionHeader from './SectionHeader';

const facts = [
  { value: '3+', label: 'Years building', desc: 'Production software for international clients' },
  { value: '10+', label: 'Projects delivered', desc: 'Web platforms, SaaS and AI systems' },
  { value: '8+', label: 'AI apps built', desc: 'Agents, RAG and LLM systems' },
  { value: '20+', label: 'Technologies', desc: 'Frontend, backend, cloud and AI' },
];

export default function About() {
  return (
    <section id="about" className="section section-band">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <SectionHeader eyebrow="About" title="Engineers first" />
            <div className="mt-7 space-y-5 font-inter text-base leading-relaxed text-on-surface-variant md:text-lg">
              <p>
                Ankoder is an AI development agency founded by Ankit Singh, an engineer with over three years building
                production systems for international clients.
              </p>
              <p>
                Most agencies are strong at either software engineering or AI. We do both, which means we can own an AI
                feature end to end: the prompts and retrieval, the backend that runs it, and the interface your users
                see.
              </p>
              <p className="text-on-background">
                You get a straight answer on what AI can and can&apos;t do for your business before you spend anything.
              </p>
            </div>
          </div>

          {/* Founder */}
          <aside className="panel-raised self-start p-7">
            <div className="flex items-center gap-5">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border hairline">
                <Image
                  src="/images/ankit-profile.webp"
                  alt="Ankit Singh, founder of Ankoder"
                  fill
                  sizes="80px"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <p className="font-manrope text-xl font-extrabold tracking-tight text-on-background">Ankit Singh</p>
                <p className="font-inter text-sm text-on-surface-variant">Founder, Ankoder</p>
              </div>
            </div>
            <p className="mt-6 font-inter text-sm leading-relaxed text-on-surface-variant">
              Based in Lucknow, India, working with clients worldwide. Ankit also runs the Ankoder YouTube channel for
              developers.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://www.linkedin.com/in/ankit-singh2127"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost !px-4 !py-2.5"
              >
                LinkedIn
              </a>
              <a
                href="https://www.youtube.com/@ankkoder"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost !px-4 !py-2.5"
              >
                YouTube
              </a>
            </div>
          </aside>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t hairline pt-10 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="font-manrope text-4xl font-extrabold tracking-tight text-on-background md:text-5xl">
                {f.value}
              </dt>
              <dd className="mt-2">
                <span className="block font-manrope text-base font-bold text-on-background">{f.label}</span>
                <span className="mt-0.5 block font-inter text-sm text-on-surface-variant">{f.desc}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
