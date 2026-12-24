import { useCallback, useEffect, useState } from "react";
import { siteConfig } from "../config/site";
import { blocks } from "../legalText";
import { PageTitle } from "./PageTitle";

type LegalDocument = { title: string; body: string; updated_at: string };

/** The words come from the server, where they are edited on the admin site. The app shows the same ones. */
export function LegalPage({ page, title }: { page: "terms" | "privacy"; title: string }) {
  const [document, setDocument] = useState<LegalDocument | null>(null);
  const [failed, setFailed] = useState(false);
  const { supportEmail } = siteConfig.contact;

  const load = useCallback(() => {
    let current = true;
    setDocument(null);
    setFailed(false);
    fetch("/legal.json")
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
      .then((answer: { data: Record<"terms" | "privacy", LegalDocument> }) => current && setDocument(answer.data[page]))
      .catch(() => current && setFailed(true));
    return () => {
      current = false;
    };
  }, [page]);
  useEffect(load, [load]);

  return (
    <article className="wrap two legal">
      <PageTitle>{title}</PageTitle>
      <div className="page-intro">
        <h1 className="heading">{title}</h1>
        {document && (
          <p className="small muted">
            Last updated{" "}
            {new Date(document.updated_at).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}.
          </p>
        )}
      </div>
      <div className="legal-text" aria-busy={!document && !failed}>
        {failed && (
          <div role="alert">
            <p className="lead">This page did not load.</p>
            <p className="muted">
              Try again, or write to <a className="text-link" href={`mailto:${supportEmail}`}>{supportEmail}</a> and we’ll
              send it to you.
            </p>
            <button type="button" className="button primary" onClick={load}>
              Try again
            </button>
          </div>
        )}
        {!document && !failed && <p className="muted">Loading…</p>}
        {document &&
          blocks(document.body).map((block, index) => {
            if (block.kind === "heading") {
              return (
                <h2 key={index} className="subheading">
                  {block.lines[0]}
                </h2>
              );
            }
            if (block.kind === "list") {
              return (
                <ul key={index} className="muted">
                  {block.lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={index} className={index === 0 ? "lead" : "muted"}>
                {block.lines[0]}
              </p>
            );
          })}
      </div>
    </article>
  );
}
