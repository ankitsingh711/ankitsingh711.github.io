import Logo from './Logo';

const nav = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

const social = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/ankoder' },
  { label: 'YouTube', href: 'https://www.youtube.com/@ankkoder' },
  { label: 'GitHub', href: 'https://github.com/ankitsingh711' },
  { label: 'X', href: 'https://twitter.com/AnkitSingh711_' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t hairline bg-surface-container-lowest">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <a href="#top" aria-label="Ankoder home" className="inline-block">
            <Logo />
          </a>
          <p className="mt-5 max-w-xs font-inter text-sm leading-relaxed text-on-surface-variant">
            AI development agency. We build AI agents, automations and AI-powered products for founders and business
            owners worldwide.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-inter text-[11px] font-semibold uppercase tracking-[0.2em] text-on-surface-variant">
            Site
          </h2>
          <ul className="mt-4 space-y-2.5">
            {nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="font-inter text-sm text-on-background/85 transition-colors hover:text-primary">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-inter text-[11px] font-semibold uppercase tracking-[0.2em] text-on-surface-variant">
            Contact
          </h2>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a
                href="mailto:business@ankoder.com"
                className="break-all font-inter text-sm text-on-background/85 transition-colors hover:text-primary"
              >
                business@ankoder.com
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/919336316397"
                target="_blank"
                rel="noopener noreferrer"
                className="font-inter text-sm text-on-background/85 transition-colors hover:text-primary"
              >
                WhatsApp
              </a>
            </li>
            <li className="font-inter text-sm text-on-surface-variant">Lucknow, India</li>
          </ul>
        </div>

        <div>
          <h2 className="font-inter text-[11px] font-semibold uppercase tracking-[0.2em] text-on-surface-variant">
            Follow
          </h2>
          <ul className="mt-4 space-y-2.5">
            {social.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-inter text-sm text-on-background/85 transition-colors hover:text-primary"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t hairline">
        <div className="container-page flex flex-col gap-2 pb-24 pt-6 sm:flex-row sm:items-center sm:justify-between lg:pb-6 lg:pr-44">
          <p className="font-inter text-xs text-on-surface-variant">© {year} Ankoder. All rights reserved.</p>
          <p className="font-inter text-xs text-on-surface-variant">
            <a href="/privacy" className="underline underline-offset-4 transition-colors hover:text-primary">
              Privacy policy
            </a>
            <span aria-hidden="true"> · </span>
            AI agents · Automation · AI products
          </p>
        </div>
      </div>
    </footer>
  );
}
