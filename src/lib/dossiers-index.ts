/**
 * Les pays qui ont une page de dossier, et la langue de cette page.
 *
 * CE FICHIER EST GÉNÉRÉ — ne pas l'éditer à la main.
 *
 *   node scripts/dossiers/vers_web.mjs
 *
 * Volontairement séparé de dossiers.ts, qui porte le texte de tous les
 * dossiers : la page d'accueil a seulement besoin de savoir vers quoi pointer.
 */

export const DOSSIER_LANGS: Record<string, string> = {
  "afrique-du-sud": "en",
  "algerie": "fr",
  "arabie-saoudite": "ar",
  "argentine": "es",
  "benin": "fr",
  "bresil": "pt",
  "cameroun": "fr",
  "chili": "es",
  "congo": "fr",
  "cote-divoire": "fr",
  "croatie": "hr",
  "djibouti": "fr",
  "egypte": "ar",
  "emirats": "ar",
  "espagne": "es",
  "ethiopie": "en",
  "france": "fr",
  "gabon": "fr",
  "grece": "el",
  "guadeloupe": "fr",
  "jordanie": "ar",
  "liban": "fr",
  "libye": "ar",
  "madagascar": "fr",
  "maroc": "fr",
  "martinique": "fr",
  "mauritanie": "fr",
  "oman": "en",
  "ouganda": "en",
  "perou": "es",
  "portugal": "pt",
  "rdc": "fr",
  "senegal": "fr",
  "soudan-sud": "en",
  "tanzanie": "fr",
  "togo": "fr",
  "turquie": "tr",
  "usa": "en"
};

/** Les langues supplémentaires de la page d'un pays, quand elle en a. */
export const DOSSIER_AUTRES_LANGS: Record<string, string[]> = {
  "ouganda": [
    "fr"
  ]
};

/** L'adresse de la page d'un pays, ou null s'il n'a qu'un PDF. Avec la langue
 * du site, la page s'ouvre dans cette langue quand elle y existe. */
export function dossierHref(slug: string, langueSite?: string): string | null {
  const langue = DOSSIER_LANGS[slug];
  if (!langue) return null;
  const choisie = langueSite && DOSSIER_AUTRES_LANGS[slug]?.includes(langueSite) ? langueSite : langue;
  return `/${choisie}/dossiers/${slug}`;
}
