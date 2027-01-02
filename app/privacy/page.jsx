import Logo from '@/components/Logo';

export const metadata = {
  title: 'Privacy policy — Ankoder',
  description: 'What personal information ankoder.com collects, why, and who it is shared with.',
  alternates: { canonical: 'https://ankoder.com/privacy' },
};

const EMAIL = 'business@ankoder.com';
const UPDATED = '2 January 2027';

const providers = [
  {
    name: 'Vercel',
    does: 'Hosts this website. Its servers log technical details of each visit.',
    href: 'https://vercel.com/legal/privacy-policy',
  },
  {
    name: 'Groq',
    does: 'Generates the chat assistant’s replies from the text you type.',
    href: 'https://groq.com/privacy-policy/',
  },
  {
    name: 'Resend',
    does: 'Delivers messages sent through the chat assistant’s email form to our inbox.',
    href: 'https://resend.com/legal/privacy-policy',
  },
  {
    name: 'Calendly',
    does: 'Provides the booking calendar and stores the details you enter when you book a call.',
    href: 'https://calendly.com/legal/privacy-notice',
  },
];

function Section({ title, children }) {
  return (
    <section className="border-t hairline py-8">
      <h2 className="font-manrope text-xl font-extrabold tracking-tight text-on-background">{title}</h2>
      <div className="mt-4 space-y-4 font-inter text-base leading-relaxed text-on-surface-variant">{children}</div>
    </section>
  );
}

function Mail() {
  return (
    <a href={`mailto:${EMAIL}`} className="text-primary underline underline-offset-4">
      {EMAIL}
    </a>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <header className="border-b hairline">
        <div className="container-page flex h-[4.5rem] items-center justify-between gap-6">
          <a href="/" aria-label="Ankoder home">
            <Logo />
          </a>
          <a href="/" className="font-inter text-sm font-semibold text-on-background/85 hover:text-primary">
            Back to home
          </a>
        </div>
      </header>

      <main className="container-page max-w-3xl py-16 md:py-20">
        <p className="eyebrow">Privacy</p>
        <h1 className="h-section mt-4">Privacy policy</h1>
        <p className="lead mt-5">
          This page explains what personal information ankoder.com collects, why we collect it, and who we share it
          with.
        </p>
        <p className="mt-3 font-inter text-sm text-on-surface-variant">Last updated: {UPDATED}</p>

        <div className="mt-10">
          <Section title="Who we are">
            <p>
              Ankoder is the trading name of Ankit Singh, an AI development agency based in Lucknow, Uttar Pradesh,
              India. We are responsible for the personal information described on this page.
            </p>
            <p>
              Questions about this policy or your information: <Mail />.
            </p>
          </Section>

          <Section title="What we collect and why">
            <ul className="list-disc space-y-3 pl-5">
              <li>
                <strong className="text-on-background">Messages you send us.</strong> If you use the email form in
                the chat assistant, we receive your email address and your message. If you email or message us on
                WhatsApp, we receive what you send. We use this to reply to you.
              </li>
              <li>
                <strong className="text-on-background">Chat assistant conversations.</strong> The text you type into
                the chat assistant is sent to our AI provider to generate a reply. This website does not save chat
                conversations. Please do not enter sensitive personal information into the chat.
              </li>
              <li>
                <strong className="text-on-background">Calls you book.</strong> When you book a discovery call, the
                booking calendar collects your name, your email address and anything else you enter. We use this to
                hold the call.
              </li>
              <li>
                <strong className="text-on-background">Technical information.</strong> Our hosting provider records
                technical details of each visit, such as your IP address and browser type, to deliver the site and
                keep it secure.
              </li>
            </ul>
            <p>
              Where European or UK data protection law applies, we rely on our legitimate interest in answering
              enquiries and running this website, and on the steps you ask us to take before entering into a
              contract.
            </p>
          </Section>

          <Section title="Cookies and browser storage">
            <p>This website does not use analytics or advertising cookies.</p>
            <p>It stores one setting in your browser: whether you chose the light or the dark theme.</p>
            <p>
              The booking calendar in the contact section is loaded from Calendly when you reach that section.
              Calendly may set its own cookies, under its own privacy notice.
            </p>
          </Section>

          <Section title="Who we share it with">
            <p>We do not sell personal information. We share it only with the services that run this website:</p>
            <ul className="list-disc space-y-3 pl-5">
              {providers.map((p) => (
                <li key={p.name}>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-on-background underline underline-offset-4 hover:text-primary"
                  >
                    {p.name}
                  </a>
                  . {p.does}
                </li>
              ))}
            </ul>
            <p>Messages you send us also pass through our email provider.</p>
          </Section>

          <Section title="Where it is handled">
            <p>
              We are based in India. The services listed above operate in other countries, including the United
              States, so your information may be handled outside the country you live in.
            </p>
          </Section>

          <Section title="How long we keep it">
            <p>
              We keep enquiries, and the correspondence that follows, for as long as we need them to answer you and to
              keep a record of our dealings with you. You can ask us to delete your messages at any time.
            </p>
          </Section>

          <Section title="Your rights">
            <p>
              Depending on where you live, you may have the right to see the personal information we hold about you,
              to have it corrected or deleted, and to object to how we use it. To use any of these rights, email{' '}
              <Mail />.
            </p>
            <p>You may also complain to the data protection authority in your country.</p>
          </Section>

          <Section title="Client projects">
            <p>
              This policy covers this website only. Information we handle for a client during a project is covered by
              our agreement with that client.
            </p>
          </Section>

          <Section title="Changes to this policy">
            <p>If we change this policy, we will update this page and the date at the top.</p>
          </Section>
        </div>
      </main>

      <footer className="border-t hairline">
        <div className="container-page flex flex-col gap-2 pb-24 pt-6 sm:flex-row sm:items-center sm:justify-between lg:pb-6 lg:pr-44">
          <p className="font-inter text-xs text-on-surface-variant">
            © {new Date().getFullYear()} Ankoder. All rights reserved.
          </p>
          <a href="/" className="font-inter text-xs text-on-surface-variant hover:text-primary">
            ankoder.com
          </a>
        </div>
      </footer>
    </>
  );
}
