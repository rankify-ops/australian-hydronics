/*
 * Everything the home page says about the business, in one place.
 * Facts come from the current australianhydronics.com.au and the discovery
 * call. No years-in-business, review counts or "largest" claims until the
 * client gives us a number to stand on.
 */

export const CONTACT = {
  phone: "1300 14 14 55",
  phoneHref: "tel:1300141455",
  phoneAlt: "(03) 9708 2600",
  phoneAltHref: "tel:0397082600",
  address: "10 Frankston Gardens Drive",
  suburb: "Carrum Downs VIC 3201",
  office: [
    ["Mon – Thu", "7:30am – 4:00pm"],
    ["Fri", "7:30am – 3:00pm"],
  ],
  pickups: [
    ["Mon – Thu", "6:30am – 3:00pm"],
    ["Fri", "6:30am – 2:30pm"],
  ],
};

export type Product = { slug: string; name: string; img: string; line?: string };

const p = (slug: string, name: string, line?: string): Product => ({
  slug,
  name,
  img: `/img/cat/${slug}.webp`,
  line,
});

export const PRODUCTS = {
  heatPumps: p("heat-pumps", "Heat pumps", "Air-to-water units for heating, cooling and hot water."),
  gasBoilers: p("gas-boilers", "Gas boilers", "Condensing wall-hung boilers for hydronic systems."),
  woodFired: p("wood-fired", "Wood fired boilers", "Wood heaters with a water jacket for hydronics."),
  packages: p("packages", "Hydronic packages", "Matched kits: heat source, emitters and controls."),
  radiators: p("radiators", "Panel radiators", "Steel panel radiators in every size a room needs."),
  designer: p("designer-radiators", "Designer radiators", "Vertical and sculptural radiators."),
  towelRails: p("towel-rails", "Towel rails", "Hydronic towel rails for bathrooms."),
  trench: p("trench-convectors", "Trench convectors", "In-floor heaters for glazing and doorways."),
  thermaskirt: p("thermaskirt", "ThermaSkirt", "Heated skirting board, out of sight."),
  underfloor: p("underfloor", "Underfloor heating", "Pipe, manifolds, insulation and controls."),
  pumps: p("circulating-pumps", "Circulating pumps", "Efficient pumps to keep the loop moving."),
  piping: p("piping", "Piping & fittings", "Insulated pipe and every fitting to join it."),
  partage: p("partage-boxes", "Partage boxes", "Pre-built manifold and pump stations."),
  valves: p("radiator-valves", "Radiator valves", "Thermostatic heads, lockshields and fittings."),
  exchangers: p("heat-exchangers", "Heat exchangers", "Plate and shell exchangers."),
  buffer: p("buffer-tanks", "Buffer tanks", "Stores heat and evens out the system."),
  expansion: p("expansion-vessels", "Expansion vessels", "Takes up expansion as the water heats."),
  header: p("header-tanks", "Header tanks", "Open-vented header and feed tanks."),
  controls: p("controls", "Controls & thermostats", "Smart thermostats, zoning and app control."),
  fluid: p("fluid-management", "Fluid management", "Inhibitors, cleaners and filters."),
};

const P = PRODUCTS;

/** The catalogue, grouped by the job each part does in the loop. */
export const GROUPS = [
  {
    key: "source",
    name: "Heat sources",
    blurb: "Where the heat comes from.",
    items: [P.heatPumps, P.gasBoilers, P.woodFired, P.packages],
  },
  {
    key: "emitters",
    name: "Emitters",
    blurb: "Where the heat goes into the room.",
    items: [P.radiators, P.underfloor, P.designer, P.towelRails, P.trench, P.thermaskirt],
  },
  {
    key: "distribution",
    name: "Pumps & distribution",
    blurb: "What moves the water between them.",
    items: [P.pumps, P.partage, P.valves, P.piping, P.exchangers],
  },
  {
    key: "tanks",
    name: "Tanks, controls & water",
    blurb: "What keeps it stable, efficient and clean.",
    items: [P.buffer, P.expansion, P.header, P.controls, P.fluid],
  },
];

/** The four ranges the business leads with (from the call). */
export const FEATURED = [P.heatPumps, P.underfloor, P.radiators, P.valves];

/**
 * Brands on the shelf. Logos are the brands' own files (SVG where the brand
 * publishes one). Partage has no public logo yet, so it stays a text mark
 * until the client sends one. Koratherm is Korado's range, so it shares the
 * Korado mark.
 */
export const BRANDS: { name: string; logo?: string; h?: number }[] = [
  { name: "Korado", logo: "/img/brands/korado.svg", h: 22 },
  { name: "Stiebel Eltron", logo: "/img/brands/stiebel-eltron.svg", h: 20 },
  { name: "Rheem", logo: "/img/brands/rheem.svg", h: 56 },
  { name: "EvoHeat", logo: "/img/brands/evoheat.webp", h: 40 },
  { name: "Arden", logo: "/img/brands/arden.webp", h: 44 },
  { name: "Reclaim Energy", logo: "/img/brands/reclaim-energy.svg", h: 40 },
  { name: "Imera", logo: "/img/brands/imera.webp", h: 30 },
  { name: "ThermaSkirt", logo: "/img/brands/thermaskirt.webp", h: 24 },
  { name: "Partage" },
  { name: "Koratherm" },
];

/** What the hero dial cycles through: the categories people ask for most. */
export const POPULAR = [
  { p: P.heatPumps, short: "Heat pumps" },
  { p: P.gasBoilers, short: "Gas boilers" },
  { p: P.underfloor, short: "Underfloor" },
  { p: P.radiators, short: "Radiators" },
  { p: P.valves, short: "Valves" },
  { p: P.pumps, short: "Pumps" },
];
