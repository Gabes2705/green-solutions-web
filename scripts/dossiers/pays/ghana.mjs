// Ghana: page in English; it shows the full English dossier (scripts/dossiers/dossier_complet.py).
// This file only carries the cover, the key figures and the closing of the page.
export default {
  slug: "ghana",
  fichier: "ghana",
  palette: "plaine",
  locale: "en-GH",
  langue: "anglais",
  pied: "Green Solutions · Ghana country dossier",

  cover: {
    eyebrow: "COUNTRY DOSSIER",
    title: "Ghana",
    officiel: "Republic of Ghana",
    lieu: "Accra",
    marques: "EVERGREEN® · ECOSORB® · ECOFERT® · PAULOWNIA",
    subtitle:
      "Water, climate, fertilisers and crops: National study and study of each region.\nPotential benefits of our products and external trade.",
    footer: "Green Solutions · contact@green-solutions-group.com",
    photo: 0,
  },

  chiffres: {
    kicker: "Ghana in figures",
    title: "Rainfed farming, led by maize",
    items: [
      { value: "35.06 M", label: "Inhabitants in 2025, 41% of them rural (World Bank)" },
      { value: "1.27 M ha", label: "Of maize in 2024: 2.67 t/ha against a 5.5 t/ha potential (MoFA)" },
      { value: "229,972 ha", label: "Irrigated or equipped area in 2024 (GIDA)" },
      { value: "+2,283 t", label: "Of maize per 10,000 ha treated, central scenario" },
    ],
    note:
      "No trial of our products has yet been run in Ghana. The scenarios are calculated from trials run in other countries.",
  },

  closing: {
    photo: 1,
    title: "A project suited to your farm",
    body:
      "Tell us the crop, the soil type, the irrigation system and the aim of the project. Green Solutions proposes a comparative protocol and the indicators that will guide the decision.",
    contact: "contact@green-solutions-group.com",
  },
};
