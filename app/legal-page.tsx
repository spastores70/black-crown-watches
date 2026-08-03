import Link from "next/link";

type Section = { heading: string; paragraphs: string[] };

export default function LegalPage({
  eyebrow,
  title,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: Section[];
}) {
  return (
    <main className="legal-page">
      <header className="legal-header">
        <Link className="brand" href="/">
          <span className="brand-mark">BC</span>
          <span><strong>Black Crown</strong><small>Watches</small></span>
        </Link>
        <Link href="/">← Return to journal</Link>
      </header>
      <article>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="legal-intro">{intro}</p>
        {sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
        ))}
        <p className="legal-updated">Last updated: July 25, 2026</p>
      </article>
    </main>
  );
}
