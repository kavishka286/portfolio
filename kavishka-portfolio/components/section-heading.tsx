export function SectionHeading({
  number,
  eyebrow,
  title,
  children,
}: {
  number: string;
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="section-heading">
      <p className="eyebrow">
        <span>{number}</span> {eyebrow}
      </p>
      <h2>{title}</h2>
      {children && <p className="section-intro">{children}</p>}
    </header>
  );
}
export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags" aria-label="Technologies">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
