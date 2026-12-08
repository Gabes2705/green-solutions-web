/**
 * Les mots des onze fiches Water Vital® que Gabriel a envoyées en images
 * (8 décembre 2026), refaites en vrai texte pour exister dans les 14 langues.
 * fr.json est la source ; les autres langues en sont la traduction, non relue
 * par des personnes dont c'est la langue maternelle.
 *
 * Les fiches « chèvres », « lapins » et « navires » avaient un texte abîmé par
 * le générateur d'images : le français reprend ce que chaque phrase voulait
 * dire, sans rien ajouter. Les deux fiches « résonance » (FR et EN) n'en font
 * qu'une : la française, plus sa rangée « bénéfices potentiels » venue de
 * l'anglaise.
 */
import fr from "./fr.json";
import en from "./en.json";
import es from "./es.json";
import pt from "./pt.json";
import ar from "./ar.json";
import zh from "./zh.json";
import id from "./id.json";
import de from "./de.json";
import it from "./it.json";
import el from "./el.json";
import tr from "./tr.json";
import pl from "./pl.json";
import hr from "./hr.json";
import ca from "./ca.json";

export type Carte = { h: string; p?: string; img?: string };
export type Partie = { h?: string; text?: string; items?: Carte[]; list?: string[]; steps?: string[] };
export type Fiche = {
  id: string;
  cat: string;
  title: string;
  subtitle?: string;
  lede?: string;
  tags?: string[];
  photos?: { img: string; alt: string }[];
  caption?: string;
  sections: Partie[];
  note?: { label: string; text: string };
  closing?: string;
};
export type TextesFiches = {
  title: string;
  categories: Record<string, string>;
  cta: string;
  fiches: Fiche[];
};

const FICHES: Record<string, TextesFiches> = { fr, en, es, pt, ar, zh, id, de, it, el, tr, pl, hr, ca };

/** Le français d'abord : c'est la langue de repli. */
export function fiches(langue: string): TextesFiches {
  return FICHES[langue] ?? FICHES.fr;
}

/** L'ordre demandé par Gabriel : la science de l'eau d'abord, puis les usages. */
export const CATEGORIES = ["science", "agriculture", "elevage", "piscines"];
