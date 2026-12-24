"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { ANNEES, MONDE_2026, SECTEURS, TEXTES, total } from "@/lib/sap-secteurs";
import "./SapSecteurs.css";

/** Le fichier Excel de Gabriel, à explorer : cinq secteurs, puis leurs cultures. */
export default function SapSecteurs({ langue }: { langue: string }) {
  const t = TEXTES[langue] ?? TEXTES.fr;
  const [secteur, setSecteur] = useState(0);
  const [culture, setCulture] = useState<number | null>(null);
  const panneau = useRef<HTMLDivElement>(null);

  const loc = langue === "ar" ? "ar-u-nu-latn" : langue;
  const n = (v: number) => new Intl.NumberFormat(loc, { useGrouping: "always" }).format(v);
  const pct = (v: number) =>
    new Intl.NumberFormat(loc, { style: "percent", maximumFractionDigits: v < 0.1 ? 1 : 0 }).format(v);

  const { cultures, couleur, ombre } = SECTEURS[secteur];
  const [nomSecteur, nomsCultures] = t.s[secteur];
  const serieSecteur = total(cultures);
  const serie = culture === null ? serieSecteur : cultures[culture];
  const nom = culture === null ? nomSecteur : nomsCultures[culture];
  const fin = serie[serie.length - 1];
  const max = Math.max(...serie);

  const choisir = (i: number) => {
    setSecteur(i);
    setCulture(null);
    // Sur téléphone, le détail s'ouvre sous les cinq boutons : on y amène le visiteur.
    requestAnimationFrame(() => panneau.current?.scrollIntoView({ block: "nearest" }));
  };

  const lignes = [
    { cle: null, nom: t.all, v: serieSecteur[10] },
    ...cultures.map((c, i) => ({ cle: i, nom: nomsCultures[i], v: c[10] })),
  ];

  return (
    <Reveal>
      <section
        className="sap"
        id="secteurs"
        style={{ "--sap": couleur, "--sap-ombre": ombre } as CSSProperties}
      >
        <h2>{t.title}</h2>
        <p>{t.lede}</p>

        <div className="sap-secteurs">
          {SECTEURS.map((s, i) => {
            const v = total(s.cultures)[10];
            return (
              <button
                key={s.cle}
                type="button"
                className="sap-secteur"
                aria-pressed={i === secteur}
                style={{ "--sap": s.couleur, "--sap-ombre": s.ombre } as CSSProperties}
                onClick={() => choisir(i)}
              >
                <Image src={s.image} alt="" width={480} height={300} sizes="(max-width: 700px) 45vw, 230px" />
                <span className="sap-nom">{t.s[i][0]}</span>
                <span className="sap-chiffre">{n(v)}</span>
                <span className="sap-petit">{t.tonnes}</span>
                <span className="sap-petit">
                  <strong>{pct(v / MONDE_2026)}</strong> {t.world}
                </span>
              </button>
            );
          })}
        </div>

        <div className="sap-panneau" ref={panneau}>
          <div className="sap-cultures" role="group" aria-label={nomSecteur}>
            {lignes.map((l) => (
              <button
                key={l.cle ?? "tout"}
                type="button"
                className="sap-culture"
                aria-pressed={l.cle === culture}
                onClick={() => setCulture(l.cle)}
              >
                <span>{l.nom}</span>
                <strong>{n(l.v)}</strong>
              </button>
            ))}
          </div>

          <div className="sap-detail">
            <div aria-live="polite">
              <h3>{nom}</h3>
              <p className="sap-gros">
                <strong>{n(fin)}</strong> {t.tonnes}
              </p>
              <p className="sap-gain">
                +{pct(fin / serie[0] - 1)} {t.since}
              </p>
            </div>
            <figure>
              <div
                className="sap-graphe"
                dir="ltr"
                role="img"
                aria-label={`${nom}. ${ANNEES.map((a, i) => `${a} : ${n(serie[i])}`).join(" ; ")}`}
              >
                {serie.map((v, i) => (
                  <div key={ANNEES[i]} className="sap-colonne">
                    <span className="sap-valeur">{n(v)}</span>
                    <span className="sap-barre" style={{ height: `${(v / max) * 210}px` }} />
                    <span className="sap-annee">{ANNEES[i]}</span>
                  </div>
                ))}
              </div>
              <figcaption>{t.chart}</figcaption>
            </figure>
          </div>
        </div>

        {/* Libellé dans la langue du fichier, comme les dossiers. */}
        <a href="/documents/sap-agriculture-2016-2026.xlsx" className="btn-3d btn-3d-light sap-excel" lang="fr" dir="ltr" download>
          Télécharger le fichier Excel · Français
        </a>
      </section>
    </Reveal>
  );
}
