import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DossierPage from "@/components/DossierPage";
import { DOSSIERS, DOSSIERS_AUTRES, DOSSIER_SLUGS, dossierEnLangue } from "@/lib/dossiers";
import { SITE_URL } from "@/lib/site";

/**
 * Un dossier pays, en page web.
 *
 * Chaque dossier est rédigé dans la langue de son marché — le dossier ivoirien
 * en français, le sud-africain en anglais, l'égyptien en arabe. La page n'est
 * donc servie que sous cette langue : /fr/dossiers/cote-divoire existe,
 * /de/dossiers/cote-divoire non. Prétendre le contraire reviendrait à annoncer
 * à Google treize traductions dont douze n'existent pas.
 *
 * Exception, à la demande de Gabriel : un pays peut avoir sa page dans une
 * deuxième langue (scripts/dossiers/pays/<pays>.<langue>.mjs), servie sous
 * cette langue aussi, et les deux pages se déclarent l'une l'autre à Google.
 */
export const dynamicParams = false;

/** Le dossier complet en HTML (scripts/dossiers/dossier_complet.py), lu au build ; null s'il n'existe pas.
 * La page en deuxième langue lit <pays>.<langue>.html. */
function dossierComplet(pays: string, lang: string): string | null {
  const nom = DOSSIERS[pays]?.langue === lang ? pays : `${pays}.${lang}`;
  const chemin = path.join(process.cwd(), "src", "content", "dossiers-complets", `${nom}.html`);
  return fs.existsSync(chemin) ? fs.readFileSync(chemin, "utf8") : null;
}

export function generateStaticParams() {
  return DOSSIER_SLUGS.flatMap((pays) => [
    { lang: DOSSIERS[pays].langue, pays },
    ...Object.keys(DOSSIERS_AUTRES[pays] ?? {}).map((lang) => ({ lang, pays })),
  ]);
}

/** Les adresses de la page d'un pays dans chacune de ses langues, pour hreflang. */
function versions(pays: string): { langue: string; href: string }[] {
  const principal = DOSSIERS[pays];
  if (!principal || !DOSSIERS_AUTRES[pays]) return [];
  return [principal.langue, ...Object.keys(DOSSIERS_AUTRES[pays])].map((langue) => ({
    langue,
    href: `/${langue}/dossiers/${pays}`,
  }));
}

type Params = { params: Promise<{ lang: string; pays: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, pays } = await params;
  const dossier = dossierEnLangue(pays, lang);
  if (!dossier) return {};

  const url = `${SITE_URL}/${lang}/dossiers/${pays}`;
  const autres = versions(pays);
  const title = `${dossier.cover.title} — ${dossier.cover.eyebrow.toLocaleLowerCase(dossier.locale)} | Green Solutions`;
  // Le sous-titre de couverture tient sur deux lignes séparées par un saut :
  // une description de recherche est une phrase, pas une mise en page.
  const description =
    dossier.cover.subtitle?.replace(/\s*\n\s*/g, " ") ??
    dossier.chiffres?.note ??
    "";

  return {
    title,
    description,
    alternates: {
      canonical: url,
      ...(autres.length
        ? { languages: Object.fromEntries(autres.map((v) => [v.langue, `${SITE_URL}${v.href}`])) }
        : {}),
    },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      siteName: "Green Solutions",
      locale: dossier.locale.replace("-", "_"),
      // Treize dossiers n'ont aucune photo dont l'origine soit établie. Leur
      // annoncer une image d'aperçu revenait à envoyer les réseaux sociaux
      // chercher un fichier qui répond 404.
      ...(dossier.photos > 0
        ? { images: [{ url: `${SITE_URL}/images/dossiers/${pays}/0.webp` }] }
        : {}),
    },
  };
}

export default async function Page({ params }: Params) {
  const { lang, pays } = await params;
  const dossier = dossierEnLangue(pays, lang);
  if (!dossier) notFound();

  // Le fil d'Ariane situe la page dans le site : le moteur affiche alors
  // « Green Solutions › Dossier de marché › Côte d'Ivoire » sous le lien, au
  // lieu d'une adresse brute. Les libellés viennent du dossier lui-même, donc
  // ils sont déjà dans la bonne langue.
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Green Solutions",
        item: `${SITE_URL}/${lang}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: dossier.cover.eyebrow,
        item: `${SITE_URL}/${lang}/#etudes-pays`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: dossier.cover.title,
        item: `${SITE_URL}/${lang}/dossiers/${pays}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <DossierPage
        dossier={dossier}
        complet={dossierComplet(pays, lang)}
        versions={versions(pays).filter((v) => v.langue !== lang)}
      />
    </>
  );
}
