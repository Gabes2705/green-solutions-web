/**
 * Transforme les dossiers pays en données lisibles par le site.
 *
 *   node scripts/dossiers/vers_web.mjs
 *
 * Les dossiers vivent depuis toujours sous forme de spécifications destinées à
 * fabriquer un PowerPoint puis un PDF. Un PDF de deux mégaoctets est illisible
 * pour un moteur de recherche : l'agronome qui cherche « rétention d'eau cacao
 * Côte d'Ivoire » ne trouvera jamais la page. Le même contenu, servi en HTML,
 * est indexable.
 *
 * Ce script ne réécrit rien. Il recopie le texte déjà validé des dossiers vers
 * src/lib/dossiers.ts, en laissant de côté ce qui n'a de sens que dans un
 * PowerPoint : indices de photo pour la mise en page, options de graphique,
 * polices. Les graphiques sont réduits à leurs étiquettes et à leurs valeurs —
 * le site les redessine en HTML, sans bibliothèque.
 *
 * Une conséquence à connaître : chaque dossier est rédigé dans UNE langue,
 * celle de son marché (fr-CI, en-ZA, ar-EG, el-GR, hr-HR…). La page reprend
 * cette langue et le déclare à Google, plutôt que de faire croire à une
 * traduction qui n'existe pas.
 */
import { readdirSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { stressHydrique, sourcesStress } from "./stress.mjs";

const ici = dirname(fileURLToPath(import.meta.url));
const RACINE = join(ici, "../..");

/* Ce que le site peut réellement montrer.
 *
 * Une page n'affiche que les photos installées dans public/, et il n'y en a que
 * pour les pays dont l'origine des images est connue. Compter ici évite qu'une
 * page réclame au navigateur une image qui n'existe pas. */
function photosInstallees(slug) {
  const dir = join(RACINE, "public/images/dossiers", slug);
  if (!existsSync(dir)) return { nombre: 0, credits: null };
  const nombre = readdirSync(dir).filter((f) => f.endsWith(".webp")).length;
  const fichierCredits = join(dir, "_credits.json");
  const credits = existsSync(fichierCredits)
    ? JSON.parse(readFileSync(fichierCredits, "utf8")).map((c) => ({
        titre: c.titre ?? null,
        auteur: c.auteur ?? null,
        licence: c.licence ?? null,
        source: c.source ?? "commons",
        ...(c.url ? { url: c.url, licenceUrl: c.licenceUrl, modifications: c.modifications } : {}),
      }))
    : null;
  return { nombre, credits };
}

/**
 * Dossiers temporairement non distribués, le cas échéant.
 *
 * Bénin, Guadeloupe et Martinique n'ont pas encore de photo libre identifiée
 * ni de PowerPoint généré : la page web existe et tient debout sans photo,
 * mais proposer un PDF qui n'a jamais été fabriqué enverrait un lien mort.
 */
const RETIRES = new Set(["benin", "guadeloupe", "martinique"]);

/** Un graphique de dossier, réduit à ce qu'une page web sait redessiner. */
function graphique(bloc) {
  if (!bloc) return null;
  return {
    kicker: bloc.kicker,
    title: bloc.title,
    type: bloc.type,
    series: (bloc.data ?? []).map((serie) => ({
      name: serie.name,
      labels: serie.labels,
      values: serie.values,
    })),
    reading: bloc.reading ?? null,
  };
}

function colonnes(bloc) {
  if (!bloc) return null;
  return {
    kicker: bloc.kicker,
    title: bloc.title,
    left: bloc.left ?? null,
    right: bloc.right ?? null,
    note: bloc.note ?? null,
  };
}

function etapes(bloc) {
  if (!bloc) return null;
  return {
    kicker: bloc.kicker,
    title: bloc.title,
    items: (bloc.items ?? []).map(({ head, body }) => ({ head, body })),
    note: bloc.note ?? null,
  };
}

function chiffres(bloc) {
  if (!bloc) return null;
  return {
    kicker: bloc.kicker,
    title: bloc.title,
    items: (bloc.items ?? []).map(({ value, label }) => ({ value, label })),
    note: bloc.note ?? null,
  };
}

function texteAPuces(bloc) {
  if (!bloc) return null;
  return {
    kicker: bloc.kicker,
    title: bloc.title,
    caption: bloc.caption ?? null,
    bullets: bloc.bullets ?? [],
    photo: bloc.photo ?? null,
  };
}

function cartes(bloc) {
  if (!bloc) return null;
  return {
    kicker: bloc.kicker,
    title: bloc.title,
    items: (bloc.items ?? []).map(({ head, metric, lines, photo }) => ({
      head,
      metric: metric ?? null,
      lines: lines ?? [],
      photo: photo ?? null,
    })),
  };
}

/* pays/<slug>.mjs : la page du pays, dans la langue de son marché.
 * pays/<slug>.<langue>.mjs : la même page dans une deuxième langue, quand
 * Gabriel la demande (l'Ouganda en anglais et en français, 16/12/2026). Elle
 * partage les photos du pays ; son dossier complet est <slug>.<langue>.html. */
const fichiersPays = readdirSync(join(ici, "pays"))
  .filter((f) => f.endsWith(".mjs"))
  .map((f) => f.replace(/\.mjs$/, ""))
  .sort();
const slugs = fichiersPays.filter((f) => !f.includes("."));
const autresVersions = fichiersPays.filter((f) => f.includes("."));

async function charger(nom) {
  const spec = (await import(`./pays/${nom}.mjs`)).default;
  const complementPath = join(ici, "complements", `${nom}.mjs`);
  const plus = existsSync(complementPath)
    ? (await import(`./complements/${nom}.mjs`)).default
    : {};
  return { spec, plus };
}

function entree(slug, spec, plus) {
  const { nombre, credits } = photosInstallees(slug);

  /* Un dossier complet par langue, pour les pays qui en ont. Il remplace alors
   * le PDF de présentation, qui n'est plus proposé pour ce pays. */
  const telechargements = (plus.telechargements ?? []).map(({ langue, fichier }) => ({
    langue,
    href: `/documents/countries/dossiers/${fichier}.pdf`,
  }));

  return {
    slug,
    locale: spec.locale,
    langue: spec.locale.slice(0, 2),
    pdf: RETIRES.has(slug) || telechargements.length > 0 ? null : `/documents/countries/${spec.fichier}.pdf`,
    ...(telechargements.length > 0 ? { telechargements } : {}),
    photos: nombre,
    credits,
    cover: {
      eyebrow: spec.cover.eyebrow,
      title: spec.cover.title,
      officiel: spec.cover.officiel ?? null,
      lieu: spec.cover.lieu ?? null,
      subtitle: spec.cover.subtitle ?? null,
    },
    chiffres: chiffres(spec.chiffres),
    contrainte: texteAPuces(spec.contrainte),
    stress: graphique(spec.stress ?? stressHydrique(spec.locale)),
    usages: graphique(spec.usages),
    economie: chiffres(plus.economie),
    productions: graphique(spec.productions),
    filieres: (plus.filieres ?? []).map(texteAPuces),
    solutions: colonnes(spec.solutions),
    economies: graphique(spec.economies),
    regions: cartes(spec.regions),
    deploiement: etapes(spec.deploiement),
    risques: colonnes(spec.risques),
    sources: [...(plus.sources ?? []), ...(spec.stress ? [] : sourcesStress(spec.locale))],
    closing: {
      title: spec.closing.title,
      body: spec.closing.body,
      contact: spec.closing.contact ?? null,
    },
  };
}

const dossiers = {};
for (const slug of slugs) {
  const { spec, plus } = await charger(slug);
  dossiers[slug] = entree(slug, spec, plus);
}

/* Les deuxièmes langues : { slug: { langue: dossier } }. */
const autres = {};
for (const nom of autresVersions) {
  const [slug] = nom.split(".");
  if (!dossiers[slug]) throw new Error(`pays/${nom}.mjs sans pays/${slug}.mjs`);
  const { spec, plus } = await charger(nom);
  const version = entree(slug, spec, plus);
  if (version.langue === dossiers[slug].langue) throw new Error(`pays/${nom}.mjs : même langue que pays/${slug}.mjs`);
  (autres[slug] ??= {})[version.langue] = version;
}

const entete = `/**
 * Les dossiers pays, en données.
 *
 * CE FICHIER EST GÉNÉRÉ — ne pas l'éditer à la main.
 *
 *   node scripts/dossiers/vers_web.mjs
 *
 * La source reste scripts/dossiers/pays/<slug>.mjs, qui sert aussi à fabriquer
 * le PDF : le texte de la page et celui du dossier téléchargeable ne peuvent
 * donc pas diverger. Chaque dossier est rédigé dans la langue de son marché,
 * portée ici par « locale » : la page se déclare dans cette langue plutôt que
 * de laisser croire à une traduction qui n'existe pas.
 */

export type Lecture = { head: string; body: string };
export type Serie = { name: string; labels: string[]; values: number[] };

export type Graphique = {
  kicker: string;
  title: string;
  type: string;
  series: Serie[];
  reading: Lecture | null;
};

export type Chiffres = {
  kicker: string;
  title: string;
  items: { value: string; label: string }[];
  note: string | null;
};

export type Puces = {
  kicker: string;
  title: string;
  caption: string | null;
  bullets: string[];
  photo: number | null;
};

export type Colonne = { head: string; lines: string[] };

export type Colonnes = {
  kicker: string;
  title: string;
  left: Colonne | null;
  right: Colonne | null;
  note: string | null;
};

export type Etapes = {
  kicker: string;
  title: string;
  items: { head: string; body: string }[];
  note: string | null;
};

export type Cartes = {
  kicker: string;
  title: string;
  items: { head: string; metric: string | null; lines: string[]; photo: number | null }[];
};

export type Dossier = {
  slug: string;
  locale: string;
  langue: string;
  /** Null quand le PDF a été retiré du site ou remplacé par des dossiers par langue. */
  pdf: string | null;
  /** Un dossier complet par langue, quand le pays en propose. Absent sinon. */
  telechargements?: { langue: string; href: string }[];
  /** Nombre de photos installées. Zéro quand leur origine n'est pas établie. */
  photos: number;
  credits: { titre: string | null; auteur: string | null; licence: string | null; source: string; url?: string; licenceUrl?: string; modifications?: string }[] | null;
  cover: {
    eyebrow: string;
    title: string;
    officiel: string | null;
    lieu: string | null;
    subtitle: string | null;
  };
  chiffres: Chiffres | null;
  contrainte: Puces | null;
  stress: Graphique | null;
  usages: Graphique | null;
  economie: Chiffres | null;
  productions: Graphique | null;
  filieres: Puces[];
  solutions: Colonnes | null;
  economies: Graphique | null;
  regions: Cartes | null;
  deploiement: Etapes | null;
  risques: Colonnes | null;
  sources: string[] | null;
  closing: { title: string; body: string; contact: string | null };
};

export const DOSSIERS: Record<string, Dossier> = `;

const sortie = `${entete}${JSON.stringify(dossiers, null, 2)};

/** Les pays qui ont un dossier rédigé, dans l'ordre alphabétique de leur clé. */
export const DOSSIER_SLUGS = Object.keys(DOSSIERS);

/** La même page dans une deuxième langue, pour les pays qui en ont une : { slug: { langue: dossier } }. */
export const DOSSIERS_AUTRES: Record<string, Record<string, Dossier>> = ${JSON.stringify(autres, null, 2)};

/** La page d'un pays dans une langue donnée, ou null si elle n'existe pas dans cette langue. */
export function dossierEnLangue(slug: string, langue: string): Dossier | null {
  const principal = DOSSIERS[slug];
  if (!principal) return null;
  if (principal.langue === langue) return principal;
  return DOSSIERS_AUTRES[slug]?.[langue] ?? null;
}
`;

mkdirSync(join(RACINE, "src/lib"), { recursive: true });
writeFileSync(join(RACINE, "src/lib/dossiers.ts"), sortie, "utf8");

/* Un index léger, pour la grille de la page d'accueil et le plan du site.
 *
 * dossiers.ts pèse plus de deux cents kilo-octets : le charger dans le
 * navigateur pour savoir quels pays ont une page reviendrait à envoyer les
 * dossiers entiers à chaque visiteur. Cet index-ci ne porte que le
 * slug et la langue. */
const index = Object.fromEntries(slugs.map((s) => [s, dossiers[s].langue]));
const indexAutres = Object.fromEntries(Object.entries(autres).map(([s, v]) => [s, Object.keys(v).sort()]));
const sortieIndex = `/**
 * Les pays qui ont une page de dossier, et la langue de cette page.
 *
 * CE FICHIER EST GÉNÉRÉ — ne pas l'éditer à la main.
 *
 *   node scripts/dossiers/vers_web.mjs
 *
 * Volontairement séparé de dossiers.ts, qui porte le texte de tous les
 * dossiers : la page d'accueil a seulement besoin de savoir vers quoi pointer.
 */

export const DOSSIER_LANGS: Record<string, string> = ${JSON.stringify(index, null, 2)};

/** Les langues supplémentaires de la page d'un pays, quand elle en a. */
export const DOSSIER_AUTRES_LANGS: Record<string, string[]> = ${JSON.stringify(indexAutres, null, 2)};

/** L'adresse de la page d'un pays, ou null s'il n'a qu'un PDF. Avec la langue
 * du site, la page s'ouvre dans cette langue quand elle y existe. */
export function dossierHref(slug: string, langueSite?: string): string | null {
  const langue = DOSSIER_LANGS[slug];
  if (!langue) return null;
  const choisie = langueSite && DOSSIER_AUTRES_LANGS[slug]?.includes(langueSite) ? langueSite : langue;
  return \`/\${choisie}/dossiers/\${slug}\`;
}
`;
writeFileSync(join(RACINE, "src/lib/dossiers-index.ts"), sortieIndex, "utf8");

console.log(`dossiers.ts généré : ${slugs.length} pays — ${slugs.join(", ")}${autresVersions.length ? ` ; deuxièmes langues : ${autresVersions.join(", ")}` : ""}`);
console.log("dossiers-index.ts généré : slug → langue");
