'use client';

import { motion } from 'framer-motion';
import { staggerContainer, fadeIn } from '@/utils/motion';

const steps = [
  {
    number: '01',
    title: 'Discovery call',
    badge: 'Free',
    description: 'You describe the problem. We tell you whether AI is the right fix.',
  },
  {
    number: '02',
    title: 'Fixed scope and price',
    description: 'Timeline and cost in writing before any work starts.',
  },
  {
    number: '03',
    title: 'Weekly demos',
    description: 'Working software every week, so there are no surprises.',
  },
  {
    number: '04',
    title: 'Handover and support',
    description: 'Documentation, plus support after launch.',
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="section-padding relative overflow-hidden section-divider"
    >
      {/* Backgrounds */}
      <div className="absolute inset-0 dot-grid pointer-events-none" />
      <div className="absolute inset-0 section-glow-secondary pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/4 rounded-full blur-[160px] pointer-events-none" />

      {/* Faded section label */}
      <div className="absolute top-10 right-6 lg:right-12 select-none pointer-events-none">
        <span className="section-bg-label">PROCESS</span>
      </div>

      <motion.div
        variants={staggerContainer(0.15, 0)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="section-container relative z-10"
      >
        {/* Section marker */}
        <motion.div
          variants={fadeIn('right', 'tween', 0, 0.5)}
          className="flex items-center gap-4 mb-10"
        >
          <span className="font-mono text-primary/50 text-xs font-bold tracking-[0.22em] select-none">
            04 / PROCESS
          </span>
          <div
            className="h-px flex-1 max-w-[72px]"
            style={{ background: 'linear-gradient(to right, rgba(159,167,255,0.4), transparent)' }}
          />
        </motion.div>

        {/* Heading clip reveal */}
        {[
          { text: 'How We', stroke: false },
          { text: 'Work', stroke: true },
        ].map(({ text, stroke }, i) => (
          <div key={text} className="overflow-hidden" style={{ marginBottom: i === 0 ? '0.12em' : '1.6rem' }}>
            <motion.div
              variants={{
                hidden: { y: '105%' },
                show: {
                  y: 0,
                  transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.06 + i * 0.1 },
                },
              }}
            >
              <h2
                className={`font-manrope font-black leading-[0.92] select-none ${stroke ? 'text-stroke-primary' : 'text-on-background'}`}
                style={{ fontSize: 'clamp(36px, 5.8vw, 90px)', letterSpacing: '-0.035em' }}
              >
                {text}
              </h2>
            </motion.div>
          </div>
        ))}

        {/* Gradient line */}
        <motion.div
          variants={{
            hidden: { scaleX: 0 },
            show: { scaleX: 1, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.28 } },
          }}
          className="origin-left gradient-line mb-14"
        />

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              variants={fadeIn('up', 'tween', 0.1 + index * 0.1, 0.6)}
              className="sui-card p-6 sm:p-8 relative overflow-hidden"
            >
              {/* Large step number — decorative */}
              <div
                className="absolute top-4 right-6 font-manrope font-black select-none pointer-events-none"
                style={{ fontSize: '80px', lineHeight: 1, color: 'rgba(255,255,255,0.04)' }}
              >
                {step.number}
              </div>

              <div className="relative z-10">
                <div className="font-mono text-primary/60 text-xs font-bold tracking-[0.22em] mb-4">
                  STEP {step.number}
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="font-manrope font-black text-on-background" style={{ fontSize: 'clamp(18px, 2.2vw, 26px)' }}>
                    {step.title}
                  </h3>
                  {step.badge && (
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-inter font-semibold uppercase tracking-wider border border-secondary/25 bg-secondary/10 text-secondary">
                      {step.badge}
                    </span>
                  )}
                </div>
                <p className="text-on-surface-variant text-base leading-relaxed font-inter max-w-md">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div variants={fadeIn('up', 'tween', 0.5, 0.55)} className="mt-10">
          <a
            href="#contact"
            className="btn-shimmer inline-flex items-center gap-2.5 gradient-primary text-[color:var(--gradient-btn-text)] px-7 py-3.5 rounded-xl font-bold font-inter text-sm transition-all duration-300 hover:scale-[1.03] active:scale-[0.97]"
          >
            Book a free discovery call
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
