export type BlogCategory = "streetwear" | "sneaker" | "duefte" | "ratgeber" | "markt";

/** Plain paragraph, section heading, image, or the "für wen / Preis" box of a product section. */
export type BlogBlock = string | { heading: string } | { image: string; alt: string } | { forWhom: string; price: string };

export type BlogPost = {
  slug: string;
  category: BlogCategory;
  categoryLabel: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readMinutes?: number;
  content: BlogBlock[];
  pullQuote?: string;
  /** Cover (19:9) and its 3:2 thumbnail for overviews. Without it a plain placeholder appears. */
  cover?: { image: string; thumbnail: string; alt: string; credit?: string };
  /** 1200x630 PNG for link previews (social networks do not render SVG). */
  shareImage?: string;
  /** ISO date for search engines. Set it once a post is finished: it adds the post to the sitemap. */
  publishedIso?: string;
  /** Search result title, where the headline itself has no search terms. Falls back to the title. */
  seoTitle?: string;
  /** Falls back to the excerpt. */
  metaDescription?: string;
  /** Advertising notice, shown above the text. Required for posts with affiliate links. */
  disclosure?: string;
  sources?: { label: string; url: string }[];
};

// Nur fertige Artikel eintragen: alles hier ist live sichtbar.
export const blogPosts: BlogPost[] = [
  {
    slug: "framed-for-2027",
    category: "streetwear",
    categoryLabel: "Streetwear",
    title: "Framed for 2027",
    seoTitle: "Nischenbrillen 2027: Factory900, Kuboraum & Co.",
    publishedIso: "2027-01-01",
    cover: {
      image: "/journal/framed-for-2027/titel.svg",
      thumbnail: "/journal/framed-for-2027/uebersicht.svg",
      alt: "Illustration von vier Brillen: facettiert, kantig, rund und schmal",
      credit: "Illustrationen: 2ndLook. Frei gezeichnet, keine Abbildungen konkreter Modelle.",
    },
    shareImage: "/journal/framed-for-2027/og.png",
    excerpt:
      "Nischenbrillen, die kaum jemand kennt: Factory900, Kuboraum, VAVA und Götti. Für wen sie passen und was sie in der Schweiz kosten.",
    metaDescription:
      "Factory900, Kuboraum, VAVA und Götti: vier Nischenbrillen mit Charakter, für wen sie passen und was sie in der Schweiz kosten. Preise in CHF.",
    publishedAt: "1. Jan 2027",
    readMinutes: 4,
    content: [
      "Die meisten Brillen wollen nicht auffallen. Sie sitzen da, korrigieren die Dioptrien und halten sich aus allem raus. Dabei trägst du kein anderes Teil so oft mitten im Gesicht. Bei Jacken diskutieren wir über Nähte und Webstühle, bei Brillen nehmen wir, was beim Optiker gerade auf Augenhöhe hängt.",
      "Es geht auch anders. Hier sind vier Marken, die Brillen von Grund auf selbst denken. Eine davon kommt vom Zürichsee.",
      { heading: "Factory900: Acetat als Skulptur" },
      {
        image: "/journal/framed-for-2027/factory900.svg",
        alt: "Illustration einer dicken, facettierten schwarzen Brille mit pinken Kanten",
      },
      "Factory900 ist die Hausmarke von Aoyama Optical, einem Familienbetrieb aus der japanischen Brillenregion Fukui. Yoshinori Aoyama hat sie um das Jahr 2000 gestartet. Die 900 im Namen ist nach gängiger Erklärung die Nummer, die der Staat der Fabrik zugeteilt hat. Andere hätten sich einen klingenden Fantasienamen ausgedacht.",
      "Das Besondere ist die Form. Statt flacher Fronten baut Factory900 tief abgeschrägte, geschichtete und gewölbte Fassungen und nutzt dafür eigene Werkzeuge. Manche Modelle sehen aus wie aus einem Science-Fiction-Film, andere gehen problemlos ins Büro.",
      {
        forWhom: "für dich, wenn die Brille das lauteste Teil am Outfit sein darf.",
        price: "CHF 542 für die geometrische Fassung in Schwarz mit Pink bei Farfetch, Importabgaben inklusive, ohne Korrekturgläser.",
      },
      "Dass es nicht immer Acetat sein muss, zeigt die neue FAYA-001. Sie ist eine Zusammenarbeit mit Yoshinori Aoyamas gleichnamiger Titanmarke: feine Linien, tief ausgeschnittene Ränder und eine flache, eckige Form. Die Skulptur ist noch da, sie hat nur stark abgenommen.",
      "Sie kommt in Antikgold, Silber, Schwarz matt mit Rosagold und Navy. In Japan kostet sie ¥154'000 inklusive japanischer Steuer (Stand Dezember 2026). Einen Preis in Franken haben wir noch nicht gefunden.",
      { heading: "Kuboraum: Masken aus Berlin" },
      {
        image: "/journal/framed-for-2027/kuboraum.svg",
        alt: "Illustration einer massiven, kantigen schwarzen Maskenbrille",
      },
      "Kuboraum spricht nicht von Brillen, sondern von Masken. Das klingt nach Kunsthochschule, passt aber: Die Fassungen sind kräftig, kantig und verändern ein Gesicht tatsächlich. Gegründet haben die Marke der Designer Livio Graziottin und der Anthropologe Sergio Eusebi. Entworfen wird in Berlin, von Hand gefertigt in Italien.",
      {
        forWhom: "für alle, die viel Schwarz tragen und der Brille den Rest überlassen. Wer es ruhiger mag, probiert zuerst ein schlichtes Modell. Am besten im Laden, denn so viel Volumen lässt sich am Bildschirm schlecht einschätzen.",
        price: "CHF 437 für die P2 in Schwarz matt, CHF 568 für die P29 in Blau, beide bei Platzhirsch Optik in St. Gallen.",
      },
      "Kuboraum kann auch dünn. Viele optische Modelle sind aus Metall, etwa die H-Reihe von der H01 bis zur H62 oder die Z-Reihe. Die H42 hat dabei Gläser von nur 40 Millimetern Breite. H67 und H69 sind aus Titan. Wer lieber bei Acetat bleibt, schaut sich K3 oder J8 an.",
      { heading: "VAVA: Drumcomputer fürs Gesicht" },
      {
        image: "/journal/framed-for-2027/vava.svg",
        alt: "Illustration einer runden hellgrauen Brille über den Tasten eines Drumcomputers",
      },
      "Pedro da Silva ist Portugiese und gelernter Textilingenieur. 2013 zog er von Mailand nach Berlin, ein Jahr später war VAVA da. Als Einfluss nennt er das Design der 80er, vor allem die eckige, einfache Ästhetik früher Computer und Drumcomputer. Mit der Detroiter Techno-Grösse Juan Atkins gab es sogar eine Zusammenarbeit.",
      "Das Ergebnis ist streng, grafisch und frei von Deko. Das Modell WL0039 wird in Italien von Hand gefertigt, laut Händler aus recycelbarem Bio-Acetat.",
      {
        forWhom: "für Leute, die Dieter Rams mögen und samstags trotzdem erst um vier nach Hause kommen.",
        price: "CHF 535 für die WL0039 in mattem Hellgrau bei Swalp.",
      },
      "Wer nicht nur die WL0039 anschauen will: Die WL0008 ist rund, die WL0066 eckig, mit nur 39 Millimeter breiten Gläsern und einem breiten Steg von 30 Millimetern. Beide sind aus Bio-Acetat, haben Scharniere aus Aluminium und werden in Italien von Hand gefertigt. Im Onlineshop von VAVA kosten sie je 580 US-Dollar. Ob für die Schweiz noch Versand und Abgaben dazukommen, haben wir nicht geprüft.",
      { heading: "Götti: leise, leicht, aus Wädenswil" },
      {
        image: "/journal/framed-for-2027/goetti.svg",
        alt: "Illustration einer schmalen braunen Brille vor feinen Druckschichten",
      },
      "Götti ist hierzulande kein Geheimtipp mehr, gehört aber trotzdem auf diese Liste. Am Hauptsitz in Wädenswil entstehen unter anderem die Fassungen der Linie Dimension, und zwar im 3D-Drucker: Feines Pulver wird Schicht für Schicht zur Brille. Die zweite Linie, Perspective, ist randlos und kommt ohne Schrauben aus.",
      "Wenn dir das Modell Reyes bekannt vorkommt: Nati-Trainer Murat Yakin trägt es.",
      {
        forWhom: "für alle, die gutes Design wollen, ohne darauf angesprochen zu werden. Auch ein guter Einstieg, wenn dir die anderen drei zu viel sind.",
        price: "CHF 424 statt 471 für die Dimension Reyes bei Trenta Optik in Zürich.",
      },
      "Wem das zu viel Technik ist: In der Linie Götti Switzerland ist die ADESSO zurück, eine schmale, ovale Brille aus leichtem Titan in der Grösse 48/20 und in sechs Farbvarianten. Götti lässt seine Titanfassungen bei einem Hersteller in Japan produzieren. Einen Preis in Franken haben wir noch nicht gefunden.",
      { heading: "Und jetzt?" },
      "Wenn ich nur eine empfehlen dürfte: Götti für jeden Tag, Factory900 fürs Herz. Gut, das waren zwei.",
      "Rechne bei allen vieren damit, dass Korrekturgläser separat dazukommen, und frag deinen Optiker vor einer Onlinebestellung, ob er fremde Fassungen verglast. Und lass dir Zeit. Eine Brille trägst du jahrelang, da kommt es auf zwei Wochen nicht an. Bist du noch unsicher, schau auf deiner Watchlist bei 2ndLook vorbei: Dort behältst du Stücke im Blick, statt sie aus einer Laune heraus zu kaufen.",
      "Preise: Stand 1. Januar 2027, Änderungen möglich.",
    ],
    sources: [
      { label: "Farfetch: Factory900 (Preis)", url: "https://www.farfetch.com/ch/shopping/men/factory900-brille-mit-geometrischem-gestell-item-31020218.aspx?lang=de-DE" },
      { label: "Sun of Japan: Factory900", url: "https://www.sunofjapan.com/blogs/news/factory900-the-most-radical-eyewear-coming-out-of-japan" },
      { label: "Curated Optics: Factory900", url: "https://curatedoptics.com/the-japanese-brand-that-reinvented-acetate-eyewear/" },
      { label: "The Becos: Factory900", url: "https://en.thebecos.com/collections/factory900" },
      { label: "Factory900: FAYA-001", url: "https://www.factory900.jp/product/faya-001-2/" },
      { label: "Hamaya: FAYA-001 (Preis Japan)", url: "https://hamaya.kazelog.jp/hamaya/2026/12/factory900-x-yo-a282.html" },
      { label: "Platzhirsch Optik: Kuboraum P2 (Preis)", url: "https://www.platzhirsch-optik.ch/KUBORAUM-P2-BLACK-MATT/24.0000460" },
      { label: "Platzhirsch Optik: Kuboraum P29 (Preis)", url: "https://www.platzhirsch-optik.ch/KUBORAUM-P29-BLUE/26.0000531" },
      { label: "Kuboraum: Optical Mask", url: "https://www.kuboraum.com/collections/optical-mask/" },
      { label: "Wikipedia: Kuboraum", url: "https://en.wikipedia.org/wiki/Kuboraum" },
      { label: "Flash Art: Kuboraum", url: "https://flash---art.com/2022/06/kuboraum/" },
      { label: "Swalp: VAVA WL0039 (Preis)", url: "https://swalp.ch/product/lunettes-de-soleil-vava/" },
      { label: "VAVA: WL0008 (Preis)", url: "https://vavaeyewear.com/shop/white-label-optical/wl0008/" },
      { label: "VAVA: WL0066 (Preis)", url: "https://vavaeyewear.com/shop/white-label-optical/wl0066/" },
      { label: "Eyestylist: VAVA (2014)", url: "https://www.eyestylist.com/2014/07/vava-eyewear-berlin/" },
      { label: "Eyestylist: Pedro da Silva (2022)", url: "https://www.eyestylist.com/2022/12/pedro-da-silva-vavas-founder-looking-ahead/" },
      { label: "The Brvtalist: VAVA", url: "https://thebrvtalist.com/archive/2015/5/21/vava-eyewear" },
      { label: "Trenta Optik: Götti Reyes (Preis)", url: "https://trentaoptik.ch/produkt/goetti-dimension-reyes/" },
      { label: "Götti: Dimension", url: "https://www.gotti.ch/de/collections/goetti-dimension" },
      { label: "Götti: Reyes", url: "https://gotti.ch/en/collections/goetti-dimension/optical/reyes" },
      { label: "Götti: ADESSO", url: "https://gotti.ch/de/collections/goetti-switzerland/optical/adesso" },
      { label: "Urech Optik: Götti", url: "https://www.urech.ch/de/brillen/brands/goetti.php" },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function postCategoryLabel(post: BlogPost): string {
  if (post.category === "streetwear") return "2Wear";
  if (post.category === "duefte") return "2Scent";
  return post.categoryLabel;
}
