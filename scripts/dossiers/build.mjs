import { readdirSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { Deck, PALETTES } from "./deck.mjs";
import { communs } from "./communs.mjs";
import { stressHydrique, sourcesStress } from "./stress.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const OUT = join(here, "../../public/documents/countries");
const SOFFICE =
  process.env.LIBREOFFICE_BIN ??
  (process.platform === "win32" ? "C:\\Program Files\\LibreOffice\\program\\soffice.exe" : "soffice");

// Les photos vivent hors du dépôt : passer leur racine en 2e argument.
const PHOTOS = process.argv[3] ?? join(here, "photos");

/**
 * Les crédits des photographies, pour la page Sources.
 *
 * Les images libres de Wikimedia Commons sont pour la plupart sous licence
 * CC BY-SA, qui impose de nommer l'auteur partout où l'œuvre est diffusée — y
 * compris à l'intérieur d'un PDF commercial. Les citer sur le site ne suffit
 * pas : le document circule seul, par courriel, sans la page qui l'accompagne.
 *
 * Un auteur n'est cité qu'une fois, même s'il a fourni plusieurs photos.
 */
const PHRASE_CREDITS = {
  fr: "Photographies : {0} — via Wikimedia Commons.",
  en: "Photographs: {0} — via Wikimedia Commons.",
  es: "Fotografías: {0} — vía Wikimedia Commons.",
  ar: "الصور الفوتوغرافية: {0} — عبر ويكيميديا كومنز.",
  el: "Φωτογραφίες: {0} — μέσω Wikimedia Commons.",
  hr: "Fotografije: {0} — putem Wikimedia Commonsa.",
};

const PHRASE_CONCEPT = {
  fr: "Illustrations photographiques conceptuelles : {0}. Elles ne documentent pas un site ou un essai réel.",
  en: "Conceptual photographic illustrations: {0}. They do not document a real site or trial.",
  es: "Ilustraciones fotográficas conceptuales: {0}. No documentan un lugar ni un ensayo real.",
  ar: "صور توضيحية فوتوغرافية مفاهيمية: {0}. لا توثّق موقعاً أو تجربة حقيقية.",
  el: "Εννοιολογικές φωτογραφικές απεικονίσεις: {0}. Δεν τεκμηριώνουν πραγματική τοποθεσία ή δοκιμή.",
  hr: "Konceptualne fotografske ilustracije: {0}. Ne dokumentiraju stvarnu lokaciju ni pokus.",
};

function creditsPhotos(spec) {
  const fichier = join(PHOTOS, "_credits.json");
  if (!existsSync(fichier)) return [];
  const tout = JSON.parse(readFileSync(fichier, "utf8"));
  const items = tout[spec.slug];
  if (!items || items.length === 0) return [];

  const langue = spec.locale.slice(0, 2);
  const lignes = [];
  const commons = items.filter((i) => i.source !== "conceptual");
  const concepts = items.filter((i) => i.source === "conceptual");

  const vus = new Map();
  for (const i of commons) {
    if (!i.auteur) continue;
    if (!vus.has(i.auteur)) vus.set(i.auteur, i.licence || "");
  }
  if (vus.size > 0) {
    const liste = [...vus].map(([auteur, licence]) =>
      licence ? `${auteur} (${licence})` : auteur,
    );
    const modele = PHRASE_CREDITS[langue] ?? PHRASE_CREDITS.fr;
    lignes.push(modele.replace("{0}", liste.join(", ")));
  }

  const auteursConcept = [...new Set(concepts.map((i) => i.auteur).filter(Boolean))];
  if (auteursConcept.length > 0) {
    const modele = PHRASE_CONCEPT[langue] ?? PHRASE_CONCEPT.fr;
    lignes.push(modele.replace("{0}", auteursConcept.join(", ")));
  }
  return lignes;
}

function photosOf(slug) {
  const dir = join(PHOTOS, slug);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => /\.(jpe?g|png)$/i.test(f))
    .sort()
    .map((f) => join(dir, f));
}

export async function build(spec) {
  if (spec.documented) {
    const { buildDocumented } = await import("./documented.mjs");
    return buildDocumented(spec);
  }
  const pics = photosOf(spec.slug);
  if (pics.length === 0) throw new Error(`aucune photo pour ${spec.slug}`);
  const pic = (i) => pics[i % pics.length];

  const d = new Deck({
    palette: PALETTES[spec.palette],
    locale: spec.locale,
    rtl: spec.rtl ?? false,
  });
  const foot = spec.pied;

  const drapeau = join(here, "drapeaux", `${spec.slug}.png`);
  const logo = join(here, "../../public/images/logo-icon.png");
  // Le sceau du groupe ferme le dossier. En blanc : la page de clôture est
  // toujours sombre.
  const sceau = join(here, "sceau-aim-clair.png");
  await d.cover({
    ...spec.cover,
    photo: pic(spec.cover.photo ?? 0),
    flag: existsSync(drapeau) ? drapeau : null,
    logo: existsSync(logo) ? logo : null,
  });
  d.stats({ ...spec.chiffres, footer: foot });
  await d.split({
    ...spec.contrainte,
    photo: pic(spec.contrainte.photo ?? 1),
    footer: foot,
  });
  d.chart({ ...(spec.stress ?? stressHydrique(spec.locale)), footer: foot });
  // Un dossier « complet » porte en plus l'économie du pays, ses deux filières
  // phares, le rendement par culture, le reste de la gamme, le partenariat et
  // les sources — les sept pages qui manquaient face aux anciens dossiers.
  const complet = Boolean(spec.economie);
  // « pour le Maroc », « za Hrvatsku » : le nom du pays dans une phrase
  // n'est pas toujours celui de la couverture.
  const c = complet ? communs(spec.locale, spec.paysTitre ?? spec.cover.title) : null;

  // Chaque page supplémentaire ne sort que si le complément la porte : un
  // dossier court (économie, une filière, la gamme) tient en 14 pages, un
  // dossier complet en 18.
  if (spec.usages) d.chart({ ...spec.usages, footer: foot });
  if (complet) d.stats({ ...spec.economie, footer: foot });
  if (spec.productions) d.chart({ ...spec.productions, footer: foot });
  for (const [i, f] of (spec.filieres ?? []).entries()) {
    await d.split({ ...f, photo: pic(f.photo ?? i + 1), photoLeft: i % 2 === 1, footer: foot });
  }
  if (spec.rendement) d.chart({ ...c.rendement(spec.rendement), footer: foot });
  d.columns({ ...spec.solutions, footer: foot });
  if (complet && spec.gamme !== false) d.columns({ ...c.gamme, footer: foot });
  if (spec.economies) d.chart({ ...spec.economies, footer: foot });
  if (spec.regions) {
    await d.cards({
      ...spec.regions,
      items: spec.regions.items.map((it) => ({ ...it, photo: pic(it.photo ?? 0) })),
      footer: foot,
    });
  }
  d.steps({ ...spec.deploiement, footer: foot });
  if (complet && spec.partenariat !== false) d.steps({ ...c.partenariat, footer: foot });
  d.columns({ ...spec.risques, footer: foot });
  // Les crédits photo vont sous les hypothèses, à droite : à gauche, une longue
  // liste de sources passait sous l'encadré du bas.
  const sources = [...(spec.sources ?? []), ...sourcesStress(spec.locale)];
  const page = c.sources(sources);
  d.columns({
    ...page,
    left: { ...page.left, fontSize: sources.length > 4 ? 11.5 : undefined },
    right: { ...page.right, lines: [...page.right.lines, ...creditsPhotos(spec)] },
    footer: foot,
  });
  await d.closing({
    ...spec.closing,
    photo: pic(spec.closing.photo ?? 0),
    footer: foot,
    sceau: existsSync(sceau) ? sceau : null,
  });

  mkdirSync(OUT, { recursive: true });
  const pptx = join(OUT, `${spec.fichier}.pptx`);
  await d.save(pptx);

  execFileSync(
    SOFFICE,
    ["--headless", "--norestore", "--convert-to", "pdf", "--outdir", OUT, pptx],
    { stdio: "pipe", timeout: 180_000 },
  );

  return pptx;
}

const arg = process.argv[2];
if (arg) {
  const slugs =
    arg === "tous"
      ? readdirSync(join(here, "pays"))
          .filter((f) => f.endsWith(".mjs"))
          .map((f) => f.replace(/\.mjs$/, ""))
          .filter((f) => !f.includes("."))   // <pays>.<langue>.mjs : page en deuxième langue, pas un dossier à part
      : arg.split(",");

  let ok = 0;
  for (const slug of slugs) {
    try {
      const spec = (await import(`./pays/${slug}.mjs`)).default;
      const complement = join(here, "complements", `${slug}.mjs`);
      const plus = existsSync(complement)
        ? (await import(`./complements/${slug}.mjs`)).default
        : {};
      await build({ ...spec, ...plus });
      console.log(`OK   ${slug}`);
      ok += 1;
    } catch (e) {
      console.log(`ECHEC ${slug} : ${e.message.split("\n")[0]}`);
    }
  }
  console.log(`\n${ok}/${slugs.length} dossiers generes`);
}
