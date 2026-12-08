"use client";

import "./HeroArrivees.css";
import Atmosphere from "./Atmosphere";
import CoverDoors from "./CoverDoors";
import FloatingVideo from "./FloatingVideo";
import HeroBadge3D from "./HeroBadge3D";
import HeroParallax from "./HeroParallax";
import Nav from "./Nav";
import VideoDiagnostic from "./VideoDiagnostic";
import { useLanguage } from "@/lib/LanguageContext";
import { TEXTES } from "@/lib/gains-i18n";
import { QR_BOUTON } from "@/lib/qr-bouton";

export default function Hero() {
  const { c, language } = useLanguage();

  const partnerLabel = {
    fr: "Devenir partenaire",
    en: "Become a partner",
    es: "Hacerse socio",
    pt: "Tornar-se parceiro",
    ar: "كن شريكًا",
    zh: "成为合作伙伴",
    id: "Menjadi mitra",
    de: "Partner werden",
    it: "Diventa partner",
    el: "Γίνετε συνεργάτης",
    tr: "İş ortağımız olun",
    pl: "Zostań partnerem",
    hr: "Postanite partner",
    ca: "Feu-vos soci",
  }[language];

  const partnersListLabel = {
    fr: "Nos partenaires",
    en: "Our partners",
    es: "Nuestros socios",
    pt: "Nossos parceiros",
    ar: "شركاؤنا",
    zh: "我们的合作伙伴",
    id: "Mitra kami",
    de: "Unsere Partner",
    it: "I nostri partner",
    el: "Οι συνεργάτες μας",
    tr: "İş ortaklarımız",
    pl: "Nasi partnerzy",
    hr: "Naši partneri",
    ca: "Els nostres socis",
  }[language];

  // Le mode d'emploi EVERGREEN® / ECOSORB®, dernière rubrique de l'accueil.
  const modeEmploiLabel = {
    fr: "Mode d'emploi EVERGREEN® et ECOSORB®",
    en: "EVERGREEN® and ECOSORB® user guide",
    es: "Modo de empleo EVERGREEN® y ECOSORB®",
    pt: "Modo de utilização EVERGREEN® e ECOSORB®",
    ar: "دليل استخدام EVERGREEN® وECOSORB®",
    zh: "EVERGREEN® 和 ECOSORB® 使用说明",
    id: "Petunjuk penggunaan EVERGREEN® dan ECOSORB®",
    de: "Gebrauchsanleitung EVERGREEN® und ECOSORB®",
    it: "Istruzioni per l'uso EVERGREEN® ed ECOSORB®",
    el: "Οδηγίες χρήσης EVERGREEN® και ECOSORB®",
    tr: "EVERGREEN® ve ECOSORB® kullanım kılavuzu",
    pl: "Instrukcja stosowania EVERGREEN® i ECOSORB®",
    hr: "Upute za uporabu EVERGREEN® i ECOSORB®",
    ca: "Mode d'ús EVERGREEN® i ECOSORB®",
  }[language];

  return (
    <div className="stage">
      <div className="hero-photo">
        <video
          className="hero-photo-img"
          src="/videos/hero-cover-macro.mp4"
          poster="/images/hero-cover-clean.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
        <div className="water-glint" aria-hidden="true" />
      </div>
      <Atmosphere />

      <Nav />

      <HeroParallax>
        <HeroBadge3D />

        <h1 className="hero-claim">
          <span className="hero-claim-line">{c.hero.slogan1}</span>
          <span className="hero-claim-line">{c.hero.slogan2}</span>
          <span className="hero-claim-line">{c.hero.slogan3}</span>
        </h1>

        <div className="hero-cta">
          <a href="#contact" className="btn-3d btn-3d-light hero-cta-main">
            {c.hero.quoteCta}
          </a>
          <a href={`/${language}/partenaires`} className="btn-3d btn-3d-dark hero-cta-alt">
            {partnersListLabel}
          </a>
          <a
            href={`/${language}/devenir-partenaire`}
            className="btn-3d btn-3d-light hero-cta-main"
          >
            {partnerLabel}
          </a>
          {/* Les quatre exemples chiffrés n'existent qu'en français : le bouton
              qui y mène ne s'affiche donc que là. */}
        </div>

        <div className="hero-cta-impact-ligne">
          <a href="#gain-au-champ" className="btn-3d btn-3d-light hero-cta-impact">
            {(TEXTES[language] ?? TEXTES.fr).bouton}
          </a>
          <a href="#mode-emploi" className="btn-3d btn-3d-light hero-cta-impact">
            {modeEmploiLabel}
          </a>
          <a href={`/${language}/questions-reponses`} className="btn-3d btn-3d-light hero-cta-impact">
            {QR_BOUTON[language] ?? QR_BOUTON.fr}
          </a>
        </div>
      </HeroParallax>

      <FloatingVideo />
      <CoverDoors />
      <VideoDiagnostic />
    </div>
  );
}
