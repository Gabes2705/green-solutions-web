import Reveal from "@/components/Reveal";
import { PROJECTION } from "@/lib/projection-sap-i18n";
import "./ProjectionSap.css";

/**
 * Projection mathématique du marché mondial des SAP agricoles.
 * HISTORIQUE : estimations modélisées (et non des statistiques), tonnes par
 * trimestre, T1 2016 à T4 2026. FIN : sortie du modèle TimesFM à P+30
 * (mi-2034), calculée par Gabriel dans Jarvis le 23/12/2026. Entre les deux,
 * le tracé est une droite : seul le point final a été relevé.
 */
const HISTORIQUE = [19483, 19824, 20170, 20523, 20882, 21247, 21618, 21996, 22380, 22772, 23170, 23575, 23987, 24406, 24832, 25267, 25708, 26158, 26615, 27080, 27553, 28035, 28525, 29024, 29531, 30047, 30572, 31107, 31651, 32204, 32767, 33339, 33922, 34515, 35118, 35732, 36357, 36992, 37639, 38297, 38966, 39647, 40341, 41046];
const FIN = { haut: 69880, centre: 67198, bas: 59963 };
const ANNEES = 7.5; // T4 2026 → T2 2034

const W = 720, H = 380, G = 82, D = 86, HT = 16, B = 34;
const x = (t: number) => G + ((t - 2016) / (2034.25 - 2016)) * (W - G - D);
const y = (v: number) => HT + (1 - v / 75000) * (H - HT - B);

export default function ProjectionSap({ langue }: { langue: string }) {
  const t = PROJECTION[langue] ?? PROJECTION.fr;
  const loc = langue === "ar" ? "ar-u-nu-latn" : langue;
  const n = (v: number) => new Intl.NumberFormat(loc, { maximumFractionDigits: 0 }).format(v);
  const pct = (v: number) =>
    "+" + new Intl.NumberFormat(loc, { style: "percent", maximumFractionDigits: 1 }).format(v);
  const dernier = HISTORIQUE[HISTORIQUE.length - 1];
  const pente = (v: number) => pct(Math.pow(v / dernier, 1 / ANNEES) - 1);
  const x0 = x(2026.75), x1 = x(2034.25), y0 = y(dernier);
  const passe = HISTORIQUE.map((v, i) => `${x(2016 + i / 4)},${y(v)}`).join(" ");
  const cartes = [
    { cle: "haut", h: t.hi, p: t.hid, v: FIN.haut },
    { cle: "centre", h: t.mid, p: t.midd, v: FIN.centre },
    { cle: "bas", h: t.lo, p: t.lod, v: FIN.bas },
  ] as const;

  return (
    <Reveal>
      <section className="psap" id="projection">
        <p className="psap-kicker">{t.kicker}</p>
        <h2>{t.title}</h2>
        <p>{t.lede}</p>
        <p>
          <strong>{t.defh}.</strong> {t.def}
        </p>

        <figure className="psap-figure">
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t.alt} direction="ltr">
            {[0, 25000, 50000, 75000].map((v) => (
              <g key={v}>
                <line x1={G} x2={W - D} y1={y(v)} y2={y(v)} className="psap-grille" />
                <text x={G - 8} y={y(v) + 5} textAnchor="end">{n(v)}</text>
              </g>
            ))}
            {[2016, 2021, 2026, 2034].map((a) => (
              <text key={a} x={x(a)} y={H - 10} textAnchor="middle">{a}</text>
            ))}
            <polygon className="psap-zone" points={`${x0},${y0} ${x1},${y(FIN.haut)} ${x1},${y(FIN.bas)}`} />
            <polyline className="psap-passe" points={passe} />
            <line className="psap-haut" x1={x0} y1={y0} x2={x1} y2={y(FIN.haut)} />
            <line className="psap-centre" x1={x0} y1={y0} x2={x1} y2={y(FIN.centre)} />
            <line className="psap-bas" x1={x0} y1={y0} x2={x1} y2={y(FIN.bas)} />
            <text x={x1 + 6} y={y(FIN.haut) - 4}>{n(FIN.haut)}</text>
            <text x={x1 + 6} y={y(FIN.centre) + 9} className="psap-fort">{n(FIN.centre)}</text>
            <text x={x1 + 6} y={y(FIN.bas) + 14}>{n(FIN.bas)}</text>
          </svg>
          <figcaption>
            {t.hist} · {t.unit}
          </figcaption>
        </figure>

        <ul className="psap-cartes">
          {cartes.map((c) => (
            <li key={c.cle} className={`psap-carte-${c.cle}`}>
              <h3>{c.h}</h3>
              <p className="psap-valeur">{n(c.v)}</p>
              <p className="psap-unite">{t.unit} · 2034</p>
              <p>{c.p}</p>
              <p className="psap-pente">{pente(c.v)} {t.peryear}</p>
            </li>
          ))}
        </ul>
        <p>
          <strong>{t.slope}.</strong> {t.sloped}
        </p>
        <p className="psap-avis">
          <strong>{t.warnl}</strong> {t.warn}
        </p>
      </section>
    </Reveal>
  );
}
