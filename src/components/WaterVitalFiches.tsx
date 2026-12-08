import Reveal from "@/components/Reveal";
import { CATEGORIES, fiches, type Fiche } from "@/lib/water-vital-fiches";
import "./WaterVitalFiches.css";

/**
 * Les onze fiches Water Vital® envoyées en images par Gabriel, refaites en vrai
 * texte (lib/water-vital-fiches) et rangées par catégorie, la science de l'eau
 * en premier, à sa demande. Les photos sont découpées dans ses fiches, sans le
 * texte français qui était dessus (public/images/tech/water-vital-fiches).
 */
const IMG = (nom: string) => `/images/tech/water-vital-fiches/${nom}.jpg`;

function UneFiche({ f }: { f: Fiche }) {
  return (
    <article className="wvf-fiche" id={`fiche-${f.id}`}>
      <h3>{f.title}</h3>
      {f.subtitle && <p className="wvf-sous-titre">{f.subtitle}</p>}
      {f.lede && <p className="wvf-lede">{f.lede}</p>}
      {f.tags && (
        <ul className="wvf-tags">
          {f.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}
      {f.photos && (
        <figure className={`wvf-photos wvf-photos-${f.photos.length}`}>
          {f.photos.map((p) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={p.img} src={IMG(p.img)} alt={p.alt} loading="lazy" decoding="async" />
          ))}
          {f.caption && <figcaption>{f.caption}</figcaption>}
        </figure>
      )}
      {f.sections.map((s, i) => (
        <div className="wvf-partie" key={i}>
          {s.h && <h4>{s.h}</h4>}
          {s.text && <p>{s.text}</p>}
          {s.steps && (
            <ol className="wvf-etapes">
              {s.steps.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ol>
          )}
          {s.items && (
            <ul className={`wvf-cartes${s.items.some((c) => c.img) ? " wvf-cartes-img" : ""}`}>
              {s.items.map((c) => (
                <li key={c.h}>
                  {c.img && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={IMG(c.img)} alt="" loading="lazy" decoding="async" />
                  )}
                  <strong>{c.h}</strong>
                  {c.p && <span>{c.p}</span>}
                </li>
              ))}
            </ul>
          )}
          {s.list && (
            <ul className="wvf-liste">
              {s.list.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
      {f.note && (
        <p className="wvf-note">
          <strong>{f.note.label}</strong> {f.note.text}
        </p>
      )}
      {f.closing && <p className="wvf-fin">{f.closing}</p>}
    </article>
  );
}

export default function WaterVitalFiches({ langue }: { langue: string }) {
  const x = fiches(langue);

  return (
    <div className="wvf" id="fiches-water-vital">
      <h2>{x.title}</h2>
      {CATEGORIES.map((cat) => (
        <section className="wvf-categorie" key={cat}>
          <h2 className="wvf-cat">{x.categories[cat]}</h2>
          {x.fiches
            .filter((f) => f.cat === cat)
            .map((f) => (
              <Reveal key={f.id}>
                <UneFiche f={f} />
              </Reveal>
            ))}
        </section>
      ))}
      <div className="wvf-appel">
        <a href={`/${langue}/#contact`} className="btn-3d tech-btn-3d tech-teal">
          {x.cta}
        </a>
      </div>
    </div>
  );
}
