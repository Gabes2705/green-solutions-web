/**
 * SAP agricoles par secteur et par culture, page EVERGREEN® & ECOSORB®.
 * Chiffres : feuille « Synthèse cultures » du classeur de Gabriel « SAP
 * agriculture 2016-2026.xlsx », en tonnes par an, monde entier, arrondis à la
 * tonne. Ce sont des estimations modélisées, tous fabricants confondus.
 * Le regroupement des 20 cultures en 5 secteurs est propre au site.
 * Traductions non relues par des personnes dont c'est la langue maternelle.
 */
export const ANNEES = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
export const MONDE_2026 = 160000;

export const SECTEURS: { cle: string; image: string; couleur: string; ombre: string; cultures: number[][] }[] = [
  {
    cle: "arbres",
    image: "/images/tech/ecofert-verger.jpg",
    couleur: "#1F7A3F",
    ombre: "#104A24",
    cultures: [
      [7247, 7780, 8352, 8965, 9624, 10332, 11091, 11906, 12781, 13720, 14729], // fruitiers
      [5887, 6416, 6991, 7616, 8294, 9030, 9829, 10697, 11638, 12659, 13767], // forêts
      [4898, 5160, 5436, 5724, 6026, 6341, 6671, 7016, 7375, 7750, 8141], // arbres urbains
      [3441, 3679, 3934, 4206, 4498, 4809, 5142, 5498, 5878, 6285, 6720], // agrumes
      [1763, 1928, 2108, 2304, 2517, 2749, 3001, 3275, 3573, 3897, 4248], // palmiers
      [2586, 2718, 2856, 3000, 3150, 3306, 3468, 3636, 3811, 3992, 4179], // vigne
      [1180, 1245, 1313, 1385, 1460, 1539, 1621, 1708, 1798, 1893, 1992], // oliviers
    ],
  },
  {
    cle: "maraichage",
    image: "/images/tech/evergreen-tomate-production-serre.jpg",
    couleur: "#B3321F",
    ombre: "#6E1A0E",
    cultures: [
      [12549, 13437, 14387, 15404, 16493, 17660, 18909, 20246, 21677, 23210, 24851], // légumes
      [6130, 6658, 7231, 7851, 8524, 9252, 10041, 10896, 11822, 12824, 13909], // pommes de terre
      [4293, 4420, 4543, 4661, 4772, 4875, 4968, 5050, 5118, 5170, 5202], // pépinières
    ],
  },
  {
    cle: "cereales",
    image: "/images/stock/wheat-golden-hour.jpg",
    couleur: "#8A5A00",
    ombre: "#523500",
    cultures: [
      [5889, 6387, 6926, 7510, 8143, 8827, 9567, 10369, 11236, 12174, 13189], // maïs
      [4720, 5163, 5645, 6170, 6741, 7362, 8037, 8772, 9571, 10439, 11382], // blé et orge
      [1347, 1492, 1650, 1823, 2013, 2220, 2447, 2695, 2965, 3261, 3584], // sorgho, mil
      [1025, 1145, 1277, 1423, 1582, 1757, 1949, 2160, 2390, 2643, 2919], // riz
    ],
  },
  {
    cle: "industrielles",
    image: "/images/tech/ecofert-soja.jpg",
    couleur: "#1F5F99",
    ombre: "#0B3458",
    cultures: [
      [2668, 2885, 3120, 3374, 3648, 3944, 4263, 4608, 4981, 5383, 5818], // canne, betterave
      [2026, 2237, 2468, 2720, 2995, 3297, 3626, 3985, 4377, 4805, 5272], // coton
      [2092, 2277, 2478, 2695, 2932, 3188, 3466, 3767, 4094, 4448, 4832], // oléagineux
    ],
  },
  {
    cle: "gazons",
    image: "/images/stock/aerial-field-pattern.jpg",
    couleur: "#0F736B",
    ombre: "#064540",
    cultures: [
      [7393, 7673, 7955, 8237, 8519, 8799, 9076, 9347, 9610, 9862, 10102], // gazons, golfs
      [2495, 2646, 2806, 2975, 3154, 3343, 3543, 3755, 3978, 4215, 4465], // prairies
      [371, 395, 421, 448, 478, 509, 542, 577, 614, 654, 697], // cactées
    ],
  },
];

/** Total d'un secteur, année par année. */
export const total = (cultures: number[][]) => ANNEES.map((_, i) => cultures.reduce((s, c) => s + c[i], 0));

type Textes = {
  title: string;
  lede: string;
  jump: string;
  tonnes: string;
  world: string;
  since: string;
  all: string;
  chart: string;
  /** Même ordre que SECTEURS : [secteur, cultures]. */
  s: [string, string[]][];
};

export const TEXTES: Record<string, Textes> = {
  fr: {
    title: "Les hydro-rétenteurs, culture par culture",
    lede: "Combien de tonnes de polymères super-absorbants (SAP) l'agriculture mondiale utilise-t-elle, tous fabricants confondus ? Choisissez un secteur, puis une culture.",
    jump: "Voir les chiffres par secteur",
    tonnes: "tonnes en 2026",
    world: "du total mondial",
    since: "depuis 2016",
    all: "Tout le secteur",
    chart: "Estimations 2016-2026, en tonnes par an",
    s: [
      ["Arbres et vigne", ["Arbres fruitiers", "Forêts et reboisement", "Arbres urbains et paysagers", "Agrumes", "Palmiers", "Vigne", "Oliviers"]],
      ["Maraîchage et pépinières", ["Maraîchage", "Pommes de terre et tubercules", "Pépinières, fleurs, semences"]],
      ["Céréales", ["Maïs", "Blé et orge", "Sorgho, mil, autres céréales", "Riz"]],
      ["Cultures industrielles", ["Canne à sucre et betterave", "Coton et autres cultures industrielles", "Oléagineux et légumineuses"]],
      ["Gazons et prairies", ["Gazons, golfs, terrains de sport", "Prairies et fourrages", "Cactées et succulentes"]],
    ],
  },
  en: {
    title: "Water retainers, crop by crop",
    lede: "How many tonnes of super-absorbent polymers (SAP) does world agriculture use, all producers combined? Choose a sector, then a crop.",
    jump: "See the figures by sector",
    tonnes: "tonnes in 2026",
    world: "of the world total",
    since: "since 2016",
    all: "Whole sector",
    chart: "Estimates 2016-2026, in tonnes per year",
    s: [
      ["Trees and vines", ["Fruit trees", "Forests and reforestation", "Urban and landscape trees", "Citrus", "Palms", "Vines", "Olive trees"]],
      ["Vegetables and nurseries", ["Vegetables", "Potatoes and tubers", "Nurseries, flowers, seeds"]],
      ["Cereals", ["Maize", "Wheat and barley", "Sorghum, millet, other cereals", "Rice"]],
      ["Industrial crops", ["Sugar cane and beet", "Cotton and other industrial crops", "Oilseeds and legumes"]],
      ["Turf and grassland", ["Turf, golf courses, sports grounds", "Grassland and fodder", "Cacti and succulents"]],
    ],
  },
  es: {
    title: "Los hidrorretenedores, cultivo por cultivo",
    lede: "¿Cuántas toneladas de polímeros superabsorbentes (SAP) usa la agricultura mundial, sumando todos los fabricantes? Elija un sector y después un cultivo.",
    jump: "Ver las cifras por sector",
    tonnes: "toneladas en 2026",
    world: "del total mundial",
    since: "desde 2016",
    all: "Todo el sector",
    chart: "Estimaciones 2016-2026, en toneladas por año",
    s: [
      ["Árboles y vid", ["Árboles frutales", "Bosques y reforestación", "Árboles urbanos y ornamentales", "Cítricos", "Palmeras", "Vid", "Olivos"]],
      ["Hortalizas y viveros", ["Hortalizas", "Patatas y tubérculos", "Viveros, flores, semillas"]],
      ["Cereales", ["Maíz", "Trigo y cebada", "Sorgo, mijo, otros cereales", "Arroz"]],
      ["Cultivos industriales", ["Caña de azúcar y remolacha", "Algodón y otros cultivos industriales", "Oleaginosas y leguminosas"]],
      ["Céspedes y praderas", ["Céspedes, golf, campos deportivos", "Praderas y forrajes", "Cactus y suculentas"]],
    ],
  },
  pt: {
    title: "Os hidrorretentores, cultura a cultura",
    lede: "Quantas toneladas de polímeros superabsorventes (SAP) utiliza a agricultura mundial, somando todos os fabricantes? Escolha um setor e depois uma cultura.",
    jump: "Ver os números por setor",
    tonnes: "toneladas em 2026",
    world: "do total mundial",
    since: "desde 2016",
    all: "Todo o setor",
    chart: "Estimativas 2016-2026, em toneladas por ano",
    s: [
      ["Árvores e vinha", ["Árvores de fruto", "Florestas e reflorestação", "Árvores urbanas e ornamentais", "Citrinos", "Palmeiras", "Vinha", "Oliveiras"]],
      ["Hortícolas e viveiros", ["Hortícolas", "Batatas e tubérculos", "Viveiros, flores, sementes"]],
      ["Cereais", ["Milho", "Trigo e cevada", "Sorgo, milhete, outros cereais", "Arroz"]],
      ["Culturas industriais", ["Cana-de-açúcar e beterraba", "Algodão e outras culturas industriais", "Oleaginosas e leguminosas"]],
      ["Relvados e prados", ["Relvados, golfe, campos desportivos", "Prados e forragens", "Catos e suculentas"]],
    ],
  },
  ar: {
    title: "محتجزات الماء، محصولًا بمحصول",
    lede: "كم طنًّا من البوليمرات فائقة الامتصاص (SAP) تستخدم الزراعة في العالم، لدى جميع المصنّعين؟ اختر قطاعًا ثم محصولًا.",
    jump: "عرض الأرقام حسب القطاع",
    tonnes: "طن في 2026",
    world: "من الإجمالي العالمي",
    since: "منذ 2016",
    all: "القطاع كله",
    chart: "تقديرات 2016-2026، بالطن سنويًا",
    s: [
      ["الأشجار والكروم", ["الأشجار المثمرة", "الغابات وإعادة التشجير", "أشجار المدن والحدائق", "الحمضيات", "النخيل", "الكروم", "أشجار الزيتون"]],
      ["الخضروات والمشاتل", ["الخضروات", "البطاطس والدرنات", "المشاتل والزهور والبذور"]],
      ["الحبوب", ["الذرة", "القمح والشعير", "الذرة الرفيعة والدخن وحبوب أخرى", "الأرز"]],
      ["المحاصيل الصناعية", ["قصب السكر والشمندر", "القطن ومحاصيل صناعية أخرى", "البذور الزيتية والبقوليات"]],
      ["المسطحات الخضراء والمراعي", ["المسطحات الخضراء والغولف والملاعب", "المراعي والأعلاف", "الصبار والنباتات العصارية"]],
    ],
  },
  zh: {
    title: "保水剂：各类作物用量",
    lede: "全球农业使用多少吨高吸水性聚合物（SAP，含所有生产商）？请先选择类别，再选择作物。",
    jump: "按类别查看数据",
    tonnes: "吨（2026年）",
    world: "占全球总量",
    since: "较2016年",
    all: "整个类别",
    chart: "2016-2026年估算值，单位：吨/年",
    s: [
      ["树木与葡萄", ["果树", "森林与造林", "城市与景观树木", "柑橘", "棕榈", "葡萄", "橄榄树"]],
      ["蔬菜与苗圃", ["蔬菜", "马铃薯与薯类", "苗圃、花卉、种子"]],
      ["谷物", ["玉米", "小麦与大麦", "高粱、小米及其他谷物", "水稻"]],
      ["经济作物", ["甘蔗与甜菜", "棉花及其他经济作物", "油料与豆类"]],
      ["草坪与草地", ["草坪、高尔夫球场、运动场", "草地与饲草", "仙人掌与多肉植物"]],
    ],
  },
  id: {
    title: "Penahan air, tanaman demi tanaman",
    lede: "Berapa ton polimer superabsorben (SAP) yang dipakai pertanian dunia, dari semua produsen? Pilih sektor, lalu tanaman.",
    jump: "Lihat angka per sektor",
    tonnes: "ton pada 2026",
    world: "dari total dunia",
    since: "sejak 2016",
    all: "Seluruh sektor",
    chart: "Perkiraan 2016-2026, dalam ton per tahun",
    s: [
      ["Pohon dan anggur", ["Pohon buah", "Hutan dan reboisasi", "Pohon kota dan lanskap", "Jeruk", "Palem", "Anggur", "Zaitun"]],
      ["Sayuran dan pembibitan", ["Sayuran", "Kentang dan umbi-umbian", "Pembibitan, bunga, benih"]],
      ["Serealia", ["Jagung", "Gandum dan jelai", "Sorgum, milet, serealia lain", "Padi"]],
      ["Tanaman industri", ["Tebu dan bit gula", "Kapas dan tanaman industri lain", "Tanaman minyak dan polong"]],
      ["Rumput dan padang rumput", ["Rumput, golf, lapangan olahraga", "Padang rumput dan pakan", "Kaktus dan sukulen"]],
    ],
  },
  de: {
    title: "Wasserspeicher, Kultur für Kultur",
    lede: "Wie viele Tonnen Superabsorber (SAP) verwendet die Landwirtschaft weltweit, alle Hersteller zusammen? Wählen Sie einen Bereich und dann eine Kultur.",
    jump: "Zahlen nach Bereich ansehen",
    tonnes: "Tonnen im Jahr 2026",
    world: "der Weltmenge",
    since: "seit 2016",
    all: "Gesamter Bereich",
    chart: "Schätzungen 2016-2026, in Tonnen pro Jahr",
    s: [
      ["Bäume und Reben", ["Obstbäume", "Wald und Aufforstung", "Stadt- und Parkbäume", "Zitrusfrüchte", "Palmen", "Weinreben", "Olivenbäume"]],
      ["Gemüse und Baumschulen", ["Gemüse", "Kartoffeln und Knollen", "Baumschulen, Blumen, Saatgut"]],
      ["Getreide", ["Mais", "Weizen und Gerste", "Sorghum, Hirse, anderes Getreide", "Reis"]],
      ["Industriepflanzen", ["Zuckerrohr und Zuckerrüben", "Baumwolle und andere Industriepflanzen", "Ölsaaten und Hülsenfrüchte"]],
      ["Rasen und Grünland", ["Rasen, Golfplätze, Sportplätze", "Grünland und Futterpflanzen", "Kakteen und Sukkulenten"]],
    ],
  },
  it: {
    title: "Gli idroritentori, coltura per coltura",
    lede: "Quante tonnellate di polimeri superassorbenti (SAP) usa l'agricoltura mondiale, sommando tutti i produttori? Scegliete un settore, poi una coltura.",
    jump: "Vedere le cifre per settore",
    tonnes: "tonnellate nel 2026",
    world: "del totale mondiale",
    since: "dal 2016",
    all: "Tutto il settore",
    chart: "Stime 2016-2026, in tonnellate all'anno",
    s: [
      ["Alberi e vite", ["Alberi da frutto", "Foreste e rimboschimento", "Alberi urbani e ornamentali", "Agrumi", "Palme", "Vite", "Olivi"]],
      ["Ortaggi e vivai", ["Ortaggi", "Patate e tuberi", "Vivai, fiori, sementi"]],
      ["Cereali", ["Mais", "Grano e orzo", "Sorgo, miglio, altri cereali", "Riso"]],
      ["Colture industriali", ["Canna da zucchero e barbabietola", "Cotone e altre colture industriali", "Oleaginose e leguminose"]],
      ["Tappeti erbosi e prati", ["Tappeti erbosi, golf, campi sportivi", "Prati e foraggi", "Cactus e succulente"]],
    ],
  },
  el: {
    title: "Υδατοσυγκρατητές, καλλιέργεια προς καλλιέργεια",
    lede: "Πόσους τόνους υπεραπορροφητικών πολυμερών (SAP) χρησιμοποιεί η παγκόσμια γεωργία, από όλους τους παραγωγούς; Επιλέξτε έναν τομέα και μετά μια καλλιέργεια.",
    jump: "Δείτε τα στοιχεία ανά τομέα",
    tonnes: "τόνοι το 2026",
    world: "του παγκόσμιου συνόλου",
    since: "από το 2016",
    all: "Όλος ο τομέας",
    chart: "Εκτιμήσεις 2016-2026, σε τόνους ανά έτος",
    s: [
      ["Δέντρα και αμπέλι", ["Οπωροφόρα δέντρα", "Δάση και αναδάσωση", "Δέντρα πόλης και τοπίου", "Εσπεριδοειδή", "Φοίνικες", "Αμπέλι", "Ελιές"]],
      ["Κηπευτικά και φυτώρια", ["Κηπευτικά", "Πατάτες και κόνδυλοι", "Φυτώρια, άνθη, σπόροι"]],
      ["Σιτηρά", ["Καλαμπόκι", "Σιτάρι και κριθάρι", "Σόργο, κεχρί, άλλα σιτηρά", "Ρύζι"]],
      ["Βιομηχανικές καλλιέργειες", ["Ζαχαροκάλαμο και τεύτλα", "Βαμβάκι και άλλες βιομηχανικές καλλιέργειες", "Ελαιούχοι σπόροι και όσπρια"]],
      ["Χλοοτάπητες και λιβάδια", ["Χλοοτάπητες, γκολφ, γήπεδα", "Λιβάδια και ζωοτροφές", "Κάκτοι και παχύφυτα"]],
    ],
  },
  tr: {
    title: "Su tutucular, ürün ürün",
    lede: "Dünya tarımı, tüm üreticiler dahil, kaç ton süper emici polimer (SAP) kullanıyor? Önce bir sektör, sonra bir ürün seçin.",
    jump: "Sektörlere göre rakamları görün",
    tonnes: "ton (2026)",
    world: "dünya toplamındaki pay",
    since: "2016'dan beri",
    all: "Tüm sektör",
    chart: "2016-2026 tahminleri, yılda ton",
    s: [
      ["Ağaçlar ve bağ", ["Meyve ağaçları", "Ormanlar ve ağaçlandırma", "Kent ve peyzaj ağaçları", "Narenciye", "Palmiyeler", "Bağ", "Zeytin ağaçları"]],
      ["Sebze ve fidanlıklar", ["Sebze", "Patates ve yumrular", "Fidanlıklar, çiçekler, tohumlar"]],
      ["Tahıllar", ["Mısır", "Buğday ve arpa", "Sorgum, darı, diğer tahıllar", "Pirinç"]],
      ["Endüstri bitkileri", ["Şeker kamışı ve pancar", "Pamuk ve diğer endüstri bitkileri", "Yağlı tohumlar ve baklagiller"]],
      ["Çim alanlar ve çayırlar", ["Çim, golf, spor sahaları", "Çayırlar ve yem bitkileri", "Kaktüsler ve sukulentler"]],
    ],
  },
  pl: {
    title: "Hydroretentory, uprawa po uprawie",
    lede: "Ile ton polimerów superabsorpcyjnych (SAP) zużywa światowe rolnictwo, licząc wszystkich producentów? Wybierz sektor, a potem uprawę.",
    jump: "Zobacz liczby według sektorów",
    tonnes: "ton w 2026 r.",
    world: "światowej sumy",
    since: "od 2016 r.",
    all: "Cały sektor",
    chart: "Szacunki 2016-2026, w tonach rocznie",
    s: [
      ["Drzewa i winorośl", ["Drzewa owocowe", "Lasy i zalesianie", "Drzewa miejskie i ozdobne", "Cytrusy", "Palmy", "Winorośl", "Oliwki"]],
      ["Warzywa i szkółki", ["Warzywa", "Ziemniaki i rośliny bulwiaste", "Szkółki, kwiaty, nasiona"]],
      ["Zboża", ["Kukurydza", "Pszenica i jęczmień", "Sorgo, proso, inne zboża", "Ryż"]],
      ["Rośliny przemysłowe", ["Trzcina cukrowa i buraki", "Bawełna i inne rośliny przemysłowe", "Rośliny oleiste i strączkowe"]],
      ["Trawniki i łąki", ["Trawniki, pola golfowe, boiska", "Łąki i pasze", "Kaktusy i sukulenty"]],
    ],
  },
  hr: {
    title: "Zadržavači vode, kultura po kultura",
    lede: "Koliko tona superupijajućih polimera (SAP) koristi svjetska poljoprivreda, zbrojeno za sve proizvođače? Odaberite sektor, a zatim kulturu.",
    jump: "Pogledajte brojke po sektorima",
    tonnes: "tona u 2026.",
    world: "svjetskog ukupnog iznosa",
    since: "od 2016.",
    all: "Cijeli sektor",
    chart: "Procjene 2016-2026, u tonama godišnje",
    s: [
      ["Stabla i vinova loza", ["Voćke", "Šume i pošumljavanje", "Gradska i ukrasna stabla", "Agrumi", "Palme", "Vinova loza", "Masline"]],
      ["Povrće i rasadnici", ["Povrće", "Krumpir i gomolji", "Rasadnici, cvijeće, sjeme"]],
      ["Žitarice", ["Kukuruz", "Pšenica i ječam", "Sirak, proso, druge žitarice", "Riža"]],
      ["Industrijske kulture", ["Šećerna trska i repa", "Pamuk i druge industrijske kulture", "Uljarice i mahunarke"]],
      ["Travnjaci i livade", ["Travnjaci, golf, sportski tereni", "Livade i krmno bilje", "Kaktusi i sukulenti"]],
    ],
  },
  ca: {
    title: "Els hidroretenidors, cultiu per cultiu",
    lede: "Quantes tones de polímers superabsorbents (SAP) fa servir l'agricultura mundial, sumant tots els fabricants? Trieu un sector i després un cultiu.",
    jump: "Veure les xifres per sector",
    tonnes: "tones el 2026",
    world: "del total mundial",
    since: "des del 2016",
    all: "Tot el sector",
    chart: "Estimacions 2016-2026, en tones per any",
    s: [
      ["Arbres i vinya", ["Arbres fruiters", "Boscos i reforestació", "Arbres urbans i ornamentals", "Cítrics", "Palmeres", "Vinya", "Oliveres"]],
      ["Hortalisses i vivers", ["Hortalisses", "Patates i tubercles", "Vivers, flors, llavors"]],
      ["Cereals", ["Blat de moro", "Blat i ordi", "Sorgo, mill, altres cereals", "Arròs"]],
      ["Cultius industrials", ["Canya de sucre i remolatxa", "Cotó i altres cultius industrials", "Oleaginoses i lleguminoses"]],
      ["Gespes i prats", ["Gespes, golf, camps esportius", "Prats i farratges", "Cactus i suculentes"]],
    ],
  },
};
