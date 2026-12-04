// Libye : page en arabe ; elle montre le dossier complet en arabe (scripts/dossiers/dossier_complet.py).
// Ce fichier ne porte que la couverture, les chiffres clés et la clôture de la page.
export default {
  slug: "libye",
  fichier: "libye",
  palette: "plaine",
  locale: "ar-LY",
  langue: "arabe",
  rtl: true,
  pied: "Green Solutions · ملف ليبيا",

  cover: {
    eyebrow: "ملف بلد",
    title: "ليبيا",
    officiel: "دولة ليبيا",
    lieu: "طرابلس",
    marques: "EVERGREEN® · ECOSORB® · ECOFERT® · PAULOWNIA",
    subtitle:
      "المياه والمناخ والأسمدة والمحاصيل: دراسة وطنية ودراسة لكل شعبية من الشعبيات الاثنتين والعشرين.\nالفوائد المحتملة لمنتجاتنا والتجارة الخارجية.",
    footer: "Green Solutions · contact@green-solutions-group.com",
    photo: 0,
  },

  chiffres: {
    kicker: "ليبيا بالأرقام",
    title: "زراعة تعتمد على الري",
    items: [
      { value: "400,000 هكتار", label: "مجهزة للري في 2024 (FAOSTAT)" },
      { value: "83.2%", label: "من سحب المياه يذهب إلى الزراعة (البنك الدولي، 2022)" },
      { value: "752 مليون م³", label: "من مياه الري يمكن توفيرها سنويًا في السيناريو المركزي" },
      { value: "22", label: "شعبية دُرست واحدة تلو الأخرى، كل منها من خلال مركزها" },
    ],
    note:
      "تهطل الأمطار على الساحل من أكتوبر إلى مارس، ويكاد الجنوب لا يتلقى أي مطر. تأتي مياه الري كلها تقريبًا من المياه الجوفية التي ينقلها النهر الصناعي العظيم.",
  },

  closing: {
    photo: 0,
    title: "مشروع يناسب مزرعتك",
    body:
      "حدّد المحصول ونوع التربة ونظام الري وهدف المشروع. تقترح Green Solutions بروتوكولًا مقارنًا والمؤشرات التي ستوجّه القرار.",
    contact: "contact@green-solutions-group.com · Green Solutions Groupe AIM SA, 46, route de la Condémine, 1475 Forel, Switzerland",
  },
};
