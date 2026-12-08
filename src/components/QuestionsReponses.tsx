import "./DossierPage.css";
import "./QuestionsReponses.css";
import type { Lang } from "@/lib/content";
import { QR } from "@/lib/qr-i18n";

/* Les 50 questions-réponses de Gabriel (Word « Green-Solutions_Questions-Reponses GS »),
   dans la présentation des dossiers pays : couverture photo, sommaire, puis chaque partie.
   Les textes sont dans src/lib/qr-i18n.ts, généré depuis les traductions JSON. */
export default function QuestionsReponses({ lang }: { lang: Lang }) {
  const c = QR[lang] ?? QR.fr;
  return (
    <article className="dossier-page qr-page" dir={lang === "ar" ? "rtl" : undefined} lang={lang}>
      <div className="tech-bar">
        <a href={`/${lang}/`} className="tech-back btn-3d btn-3d-light">
          {c.retour}
        </a>
      </div>

      <header className="dossier-hero qr-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="dossier-hero-photo" src="/images/hero-cover-clean.jpg" alt="" fetchPriority="high" decoding="async" />
        <div className="dossier-hero-voile" aria-hidden="true" />
        <div className="dossier-hero-texte">
          <p className="eyebrow">{c.eyebrow}</p>
          <h1>{c.titre}</h1>
          <p className="dossier-hero-chapeau">{c.chapeau}</p>
        </div>
      </header>

      <div className="dossier-corps">
        <div className="dossier-complet qr-corps">
          <nav className="dc-sommaire" aria-label={c.sommaire}>
            <p className="dc-sommaire-titre">{c.sommaire}</p>
            <ol>
              {c.parties.map((p, i) => (
                <li key={i}>
                  <a href={`#partie-${i + 1}`}>{p.titre}</a>
                </li>
              ))}
            </ol>
          </nav>

          {c.parties.map((p, i) => (
            <section key={i} id={`partie-${i + 1}`} className="qr-partie">
              <h2>{p.titre}</h2>
              {p.qr.map((q) => (
                <div key={q.n} id={`question-${q.n}`} className="qr-item">
                  <h3>
                    <span className="qr-n">{q.n}.</span> {q.q}
                  </h3>
                  {q.r.map((r, j) => (
                    <p key={j}>{r}</p>
                  ))}
                </div>
              ))}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
