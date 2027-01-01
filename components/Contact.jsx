'use client';

import { useEffect, useRef, useState } from 'react';

const CALENDLY_URL = process.env.NEXT_PUBLIC_CALENDLY_URL || 'https://calendly.com/developerankit2127';

const channels = [
  {
    label: 'Email',
    value: 'developerankit2127@gmail.com',
    href: 'mailto:developerankit2127@gmail.com',
    path: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  },
  {
    label: 'WhatsApp',
    value: 'Message us on WhatsApp',
    href: 'https://wa.me/919839531208',
    path: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.86 9.86 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z',
  },
  {
    label: 'Phone',
    value: '+91 9839531208',
    href: 'tel:+919839531208',
    path: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z',
  },
];

export default function Contact() {
  const [calendlyLoaded, setCalendlyLoaded] = useState(false);
  const sectionRef = useRef(null);

  // Load the booking calendar only when the section is near the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setCalendlyLoaded(true);
      },
      { rootMargin: '200px' }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="section relative overflow-hidden">
      <div className="hero-backdrop pointer-events-none absolute inset-0 opacity-70" />

      <div className="container-page relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div>
          <p className="eyebrow mb-4">Contact</p>
          <h2 className="h-section">Tell us what you want to build</h2>
          <p className="lead mt-5">
            Describe the process that eats your team&apos;s time, or the product you have in mind. Pick a time for a
            free discovery call and get an honest view on whether it&apos;s worth building.
          </p>

          <p className="mt-10 font-inter text-[11px] font-semibold uppercase tracking-[0.2em] text-on-surface-variant">
            Prefer a quick message?
          </p>
          <ul className="mt-4 space-y-3">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="panel flex items-center gap-4 p-4 transition-colors hover:border-primary"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-container-high text-primary">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d={c.path} />
                    </svg>
                  </span>
                  <span className="min-w-0">
                    <span className="block font-inter text-[11px] font-semibold uppercase tracking-[0.16em] text-on-surface-variant">
                      {c.label}
                    </span>
                    <span className="block break-all font-inter text-sm font-medium text-on-background">
                      {c.value}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-6 flex items-center gap-2.5 font-inter text-sm text-on-surface-variant">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-secondary" />
            </span>
            Taking new projects. We respond within 24 hours.
          </p>
        </div>

        <div className="panel-raised overflow-hidden">
          <div className="border-b hairline px-6 py-5">
            <h3 className="font-manrope text-lg font-extrabold tracking-tight text-on-background">
              Book a free discovery call
            </h3>
            <p className="mt-1 font-inter text-sm text-on-surface-variant">
              Pick a time that works for you. The invite goes to both of us automatically.
            </p>
          </div>
          <div style={{ height: 'clamp(520px, 80vh, 700px)' }} className="bg-white">
            {calendlyLoaded ? (
              <iframe
                src={`${CALENDLY_URL}?embed_type=Inline&hide_event_type_details=0&hide_gdpr_banner=1`}
                width="100%"
                height="100%"
                style={{ border: 'none', display: 'block' }}
                title="Book a discovery call with Ankoder"
                loading="lazy"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-surface-container">
                <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
                <p className="font-inter text-sm text-on-surface-variant">Loading calendar…</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
