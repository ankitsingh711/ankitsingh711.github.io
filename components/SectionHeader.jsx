export default function SectionHeader({ eyebrow, title, intro, className = '' }) {
  return (
    <header className={`max-w-3xl ${className}`}>
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className="h-section">{title}</h2>
      {intro && <p className="lead mt-5">{intro}</p>}
    </header>
  );
}
