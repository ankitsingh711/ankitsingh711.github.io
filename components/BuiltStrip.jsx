const products = ['Chumley.ai', 'DocuMind', 'bepay', 'LearnHub', 'SmileSlot', 'StylerApp'];

export default function BuiltStrip() {
  return (
    <div className="section-band">
      <div className="container-page flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:gap-10">
        <p className="shrink-0 font-inter text-xs font-semibold uppercase tracking-[0.2em] text-on-surface-variant">
          Products we have worked on
        </p>
        <ul className="flex flex-wrap gap-x-8 gap-y-2">
          {products.map((name) => (
            <li key={name} className="font-manrope text-base font-bold text-on-background/80">
              {name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
