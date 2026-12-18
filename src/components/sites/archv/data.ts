// Contenu de la maquette The ARCHV Project.
// Pièces, prix, tailles, états et photos : annonces publiques de la boutique Depop
// "the_archvproject" (relevées le 16 décembre 2026). Les textes sont réécrits pour la maquette.
// Tout ce qui est marqué ◌ est à compléter par l'équipe du projet.

export const TBD = "◌ à compléter";

export type Label = {
  slug: string;
  numeral: string;
  name: string;
  fabric: string; // ligne sous le titre de la gamme
  intro: string;
  badge?: string;
  tone: string; // couleur de fond derrière les photos de cette gamme
};

export const labels: Label[] = [
  {
    slug: "sacs",
    numeral: "I",
    name: "Sacs",
    fabric: "Chanel · Burberry · Danse Lente · Furla",
    intro:
      "Des sacs de grandes maisons et de jeunes créateurs, choisis un à un et photographiés tels qu'ils sont. Chaque pièce est unique : une fois partie, elle ne revient pas.",
    badge: "Pièce rare",
    tone: "#d8cfc2",
  },
  {
    slug: "souliers",
    numeral: "II",
    name: "Souliers",
    fabric: "Gucci · Jimmy Choo · Maje · Steve Madden",
    intro:
      "Escarpins et plateformes, des collections du début des années 2010 à aujourd'hui. La pointure européenne est indiquée sur chaque fiche.",
    tone: "#c9c3bb",
  },
  {
    slug: "vetements",
    numeral: "III",
    name: "Vêtements & accessoires",
    fabric: "Cuir · laine · denim",
    intro:
      "Une veste en cuir à l'esprit grunge, un jean destroy, une jupe en laine : des basiques de seconde main qui ont du caractère.",
    tone: "#bfb8ae",
  },
];

export type Color = { name: string; hex: string };

export type Product = {
  slug: string;
  name: string;
  brand: string;
  label: string; // slug de la gamme
  price: number; // CHF
  size: string;
  condition: string;
  colors: Color[];
  img: string;
  desc: string;
};

const C = {
  noir: { name: "Noir", hex: "#1b1a19" },
  gris: { name: "Gris", hex: "#8d8b88" },
  bordeaux: { name: "Bordeaux", hex: "#6e1f2b" },
  beige: { name: "Beige", hex: "#cdb89a" },
  rouge: { name: "Rouge", hex: "#c8321f" },
  violet: { name: "Violet", hex: "#5b2c4a" },
  creme: { name: "Crème", hex: "#e9e1cf" },
  bleu: { name: "Bleu", hex: "#7f93ad" },
  brun: { name: "Brun", hex: "#6b5a49" },
};

export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
const img = (name: string) => `${BASE}/sites/archv/${name}.jpg`;

export const products: Product[] = [
  {
    slug: "chanel-istanbul",
    name: "Sac Istanbul Accordion Flap",
    brand: "Chanel",
    label: "sacs",
    price: 1400,
    size: "Taille unique",
    condition: "Neuf",
    colors: [C.bordeaux],
    img: img("chanel"),
    desc: "Modèle rare en cuir matelassé bordeaux, structuré par des soufflets en accordéon. Grand logo CC ton sur ton, anses en cuir et chaîne.",
  },
  {
    slug: "burberry-gosford",
    name: "Hobo Gosford House Check",
    brand: "Burberry",
    label: "sacs",
    price: 300,
    size: "Taille unique",
    condition: "Neuf",
    colors: [C.beige, C.noir],
    img: img("burberry-gosford"),
    desc: "Hobo à carreaux beige, noir et rouge, sangles en cuir. Livré avec sa carte d'authenticité et son pochon.",
  },
  {
    slug: "burberry-chevrons",
    name: "Sac bandoulière laine à chevrons",
    brand: "Burberry",
    label: "sacs",
    price: 150,
    size: "Taille unique",
    condition: "Neuf",
    colors: [C.noir, C.brun],
    img: img("burberry-chevrons"),
    desc: "Petit sac en laine à chevrons noir et blanc, porté épaule.",
  },
  {
    slug: "danse-lente-mini",
    name: "Mini sac bandoulière violet et blanc",
    brand: "Danse Lente",
    label: "sacs",
    price: 150,
    size: "Taille unique",
    condition: "Neuf",
    colors: [C.violet, C.creme],
    img: img("danse-lente"),
    desc: "Mini sac bicolore violet et blanc à fermoir graphique.",
  },
  {
    slug: "furla-babylon",
    name: "Portefeuille Babylon imprimé jungle",
    brand: "Furla",
    label: "sacs",
    price: 40,
    size: "Taille unique",
    condition: "Neuf",
    colors: [C.noir, C.gris],
    img: img("furla"),
    desc: "Portefeuille rectangulaire en cuir véritable, imprimé noir et blanc de léopards dans un décor de feuillages.",
  },
  {
    slug: "harris-tweed-cabas",
    name: "Cabas tartan noir et gris",
    brand: "Harris Tweed",
    label: "sacs",
    price: 35,
    size: "Taille unique",
    condition: "Neuf",
    colors: [C.noir, C.gris],
    img: img("harris-tweed"),
    desc: "Cabas en tweed à carreaux, anses et coins en cuir noir.",
  },
  {
    slug: "playboy-velours",
    name: "Sac velours à chaîne",
    brand: "Playboy",
    label: "sacs",
    price: 35,
    size: "Taille unique",
    condition: "Neuf",
    colors: [C.noir],
    img: img("playboy"),
    desc: "Sac en velours noir, détails argentés et bandoulière chaîne. Logo en facettes sur l'avant, rabat et intérieur doublé.",
  },
  {
    slug: "sac-gris-fronce",
    name: "Sac froncé gris clair",
    brand: "Nulu",
    label: "sacs",
    price: 25,
    size: "Taille unique",
    condition: "Neuf",
    colors: [C.gris, C.creme],
    img: img("sac-gris"),
    desc: "Aspect cuir grainé, rabat froncé à pressions, doublure à carreaux noir et blanc. Double anse en chaîne métallique.",
  },
  {
    slug: "sequoia-cabas",
    name: "Cabas cuir noir à anneau",
    brand: "Sequoia",
    label: "sacs",
    price: 15,
    size: "Taille unique",
    condition: "Neuf",
    colors: [C.noir],
    img: img("sequoia"),
    desc: "Cabas en cuir noir, anse fermée par un anneau métallique.",
  },
  {
    slug: "gucci-microguccissima",
    name: "Escarpins Microguccissima bout ouvert",
    brand: "Gucci",
    label: "souliers",
    price: 95,
    size: "EU 36",
    condition: "Excellent état",
    colors: [C.noir, C.gris],
    img: img("gucci"),
    desc: "Cuir embossé du motif GG, issu des collections du début des années 2010. Vendus avec leurs housses de protection.",
  },
  {
    slug: "jimmy-choo-noir",
    name: "Escarpins cuir noir",
    brand: "Jimmy Choo",
    label: "souliers",
    price: 65,
    size: "EU 38.5",
    condition: "Neuf",
    colors: [C.noir],
    img: img("jimmy-choo"),
    desc: "Escarpins classiques en cuir noir, talon haut.",
  },
  {
    slug: "steve-madden-plateformes",
    name: "Plateformes effet serpent",
    brand: "Steve Madden",
    label: "souliers",
    price: 35,
    size: "EU 38",
    condition: "Neuf",
    colors: [C.noir],
    img: img("steve-madden"),
    desc: "Escarpins à plateforme en noir texturé façon serpent.",
  },
  {
    slug: "maje-daim-rouge",
    name: "Escarpins daim rouge",
    brand: "Maje",
    label: "souliers",
    price: 35,
    size: "EU 38",
    condition: "Neuf",
    colors: [C.rouge],
    img: img("maje"),
    desc: "Daim rouge, bout pointu et talon aiguille fin. L'annonce signale des traces d'usage sous la semelle.",
  },
  {
    slug: "escarpins-bordeaux",
    name: "Escarpins vernis bordeaux",
    brand: "Paola Cipriani",
    label: "souliers",
    price: 15,
    size: "EU 36",
    condition: "Bon état",
    colors: [C.bordeaux],
    img: img("escarpins-bordeaux"),
    desc: "Escarpins italiens vintage en cuir verni bordeaux.",
  },
  {
    slug: "veste-cuir-noir",
    name: "Veste en cuir noir",
    brand: "Marque non indiquée",
    label: "vetements",
    price: 75,
    size: "44",
    condition: "Neuf",
    colors: [C.noir],
    img: img("veste-cuir"),
    desc: "Veste en cuir noir à l'esprit grunge.",
  },
  {
    slug: "jupe-midi-laine",
    name: "Jupe midi en laine chinée",
    brand: "Marque non indiquée",
    label: "vetements",
    price: 15,
    size: "36",
    condition: "Neuf",
    colors: [C.gris, C.brun],
    img: img("jupe-grise"),
    desc: "Jupe midi droite en laine mélangée gris chiné.",
  },
  {
    slug: "jean-calvin-klein",
    name: "Jean vintage destroy",
    brand: "Calvin Klein Jeans",
    label: "vetements",
    price: 10,
    size: "S",
    condition: "Neuf",
    colors: [C.bleu],
    img: img("calvin-klein"),
    desc: "Jean vintage délavé, effets destroy.",
  },
  {
    slug: "pantalon-pkz",
    name: "Pantalon gris",
    brand: "PKZ",
    label: "vetements",
    price: 25,
    size: "S",
    condition: "◌ à préciser",
    colors: [C.gris],
    img: img("pantalon-pkz"),
    desc: "Pantalon gris PKZ, coupe droite.",
  },
  {
    slug: "casquette-militaire",
    name: "Casquette style militaire",
    brand: "Marque non indiquée",
    label: "vetements",
    price: 20,
    size: "Taille unique",
    condition: "◌ à préciser",
    colors: [C.noir, C.rouge],
    img: img("casquette"),
    desc: "Casquette noire à liseré rouge, galon doré et visière vernie.",
  },
];

export function chf(n: number): string {
  return "CHF " + n.toLocaleString("fr-CH").replace(/ |’|'/g, " ");
}

export function labelOf(prod: Product): Label {
  return labels.find((l) => l.slug === prod.label) ?? labels[0];
}

export function productsOf(labelSlug: string): Product[] {
  return products.filter((x) => x.label === labelSlug);
}

export function fromPrice(labelSlug: string): number {
  return Math.min(...productsOf(labelSlug).map((p) => p.price));
}

export const infoPages: Record<string, { title: string; body: string[] }> = {
  "mes-commandes": {
    title: "Mes commandes",
    body: ["Le suivi de commande n'est pas branché sur cette maquette."],
  },
  livraison: {
    title: "Livraison",
    body: [
      "Les pièces partent de Suisse, en général sous deux jours.",
      "Tarifs et délais selon la destination : ◌ à compléter.",
    ],
  },
  cgv: {
    title: "Conditions générales de vente",
    body: [
      "Pièces de seconde main vendues en l'état décrit : lisez la description et vérifiez les mesures avant l'achat.",
      "Ni retour ni remboursement, comme sur la boutique actuelle du projet.",
      "Texte complet à rédiger avant toute mise en vente : ◌",
    ],
  },
  "mentions-legales": {
    title: "Mentions légales",
    body: ["Éditeur du site, hébergeur et contact : ◌ à compléter."],
  },
  confidentialite: {
    title: "Confidentialité",
    body: ["Politique de confidentialité : ◌ à rédiger avant la mise en ligne."],
  },
  contact: {
    title: "Contact",
    body: [
      "Le plus simple aujourd'hui : le compte Instagram @the_archvproject.",
      "Adresse e-mail de contact : ◌ à compléter.",
    ],
  },
};

/** Pièce détourée (fond transparent), comme les silhouettes du modèle. */
export const cutOf = (p: Product) =>
  p.slug === "pantalon-pkz" ? p.img : p.img.replace("/sites/archv/", "/sites/archv/cut/").replace(/\.jpg$/, ".png");
/** Photo principale « portée » : une personne (photo d'illustration) avec le sac, sur fond studio. */
const PORTE = new Set([
  "chanel-istanbul", "burberry-gosford", "burberry-chevrons", "danse-lente-mini", "furla-babylon",
  "harris-tweed-cabas", "playboy-velours", "sac-gris-fronce", "sequoia-cabas",
]);
/** Pièces dont le 2e coloris a une image teintée (montage, pour la maquette). */
const TEINTE = new Set([
  "burberry-gosford", "burberry-chevrons", "danse-lente-mini", "furla-babylon", "harris-tweed-cabas", "sac-gris-fronce",
  "gucci-microguccissima", "jupe-midi-laine", "casquette-militaire",
]);
const hasTint = (p: Product, c: number) => c > 0 && TEINTE.has(p.slug);
export const porteOf = (p: Product, c = 0) =>
  PORTE.has(p.slug) ? `${BASE}/sites/archv/porte/${p.slug}${hasTint(p, c) ? "--1" : ""}.jpg?v=7b` : null;
/** La pièce seule, détourée et propre, dans le coloris choisi. */
export const pieceOf = (p: Product, c = 0) =>
  hasTint(p, c)
    ? `${BASE}/sites/archv/teinte/${p.slug}--1.webp?v=7b`
    : PORTE.has(p.slug)
      ? `${BASE}/sites/archv/teinte/${p.slug}--0.webp?v=7b`
      : cutOf(p);
export const studio = (n: string) => `${BASE}/sites/archv/studio/${n}.jpg`;
const stop = new Set(["en", "de", "du", "à", "style", "midi"]);
export const shortName = (p: Product) => {
  if (!p.brand.startsWith("Marque")) return p.brand;
  const w = p.name.split(" ");
  return stop.has(w[1]?.toLowerCase()) ? w[0] : w.slice(0, 2).join(" ");
};
