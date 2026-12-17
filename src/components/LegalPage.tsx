import { PageTitle } from "./PageTitle";

type Section = { title: string; text: string };

export function LegalPage({
  title,
  effectiveDate,
  lastUpdated,
  intro,
  sections,
}: {
  title: string;
  effectiveDate: string;
  lastUpdated: string;
  intro: string;
  sections: Section[];
}) {
  return (
    <article className="wrap two legal">
      <PageTitle>{title}</PageTitle>
      <div className="page-intro">
        <h1 className="heading">{title}</h1>
        <p className="small muted">
          Effective {effectiveDate}. Last updated {lastUpdated}.
        </p>
      </div>
      <div className="legal-text">
        <p className="lead">{intro}</p>
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="subheading">{section.title}</h2>
            <p className="muted">{section.text}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
