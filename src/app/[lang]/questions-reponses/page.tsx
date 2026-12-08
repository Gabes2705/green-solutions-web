import type { Metadata } from "next";
import { notFound } from "next/navigation";
import QuestionsReponses from "@/components/QuestionsReponses";
import type { Lang } from "@/lib/content";
import { QR } from "@/lib/qr-i18n";
import { LANGUAGES, SITE_URL, languageAlternates } from "@/lib/site";

/**
 * « 50 questions et réponses » : une page par langue, ouverte par le bouton
 * « Questions-réponses » de l'accueil. Les textes sont dans src/lib/qr-i18n.
 * La fiche FAQPage aide les moteurs et les assistants à lire les réponses.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return LANGUAGES.map((lang) => ({ lang }));
}

type Params = { params: Promise<{ lang: string }> };

function estLangue(lang: string): lang is Lang {
  return (LANGUAGES as readonly string[]).includes(lang);
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params;
  if (!estLangue(lang)) return {};
  const c = QR[lang];
  const url = `${SITE_URL}/${lang}/questions-reponses`;
  return {
    title: c.meta.titre,
    description: c.meta.description,
    alternates: { canonical: url, languages: languageAlternates("/questions-reponses") },
    openGraph: { type: "article", title: c.meta.titre, description: c.meta.description, url, siteName: "Green Solutions" },
    twitter: { card: "summary_large_image", title: c.meta.titre, description: c.meta.description },
  };
}

export default async function Page({ params }: Params) {
  const { lang } = await params;
  if (!estLangue(lang)) notFound();
  const c = QR[lang];
  const url = `${SITE_URL}/${lang}/questions-reponses`;

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    url,
    mainEntity: c.parties.flatMap((p) =>
      p.qr.map((q) => ({
        "@type": "Question",
        name: q.q,
        acceptedAnswer: { "@type": "Answer", text: q.r.join("\n\n") },
      })),
    ),
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Green Solutions", item: `${SITE_URL}/${lang}/` },
      { "@type": "ListItem", position: 2, name: c.bouton, item: url },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <QuestionsReponses lang={lang} />
    </>
  );
}
