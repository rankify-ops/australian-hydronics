/*
 * Everything the home page says about the business, in one place.
 * Facts here come from the current australianhydronics.com.au and the
 * discovery call. Nothing is invented: no years-in-business, no review count,
 * no "Australia's largest" until the client gives us a number to stand on.
 */

export const CONTACT = {
  phone: "1300 14 14 55",
  phoneHref: "tel:1300141455",
  phoneAlt: "(03) 9708 2600",
  phoneAltHref: "tel:0397082600",
  address: "10 Frankston Gardens Drive",
  suburb: "Carrum Downs VIC 3201",
  office: [
    ["Mon to Thu", "7:30am to 4:00pm"],
    ["Friday", "7:30am to 3:00pm"],
  ],
  pickups: [
    ["Mon to Thu", "6:30am to 3:00pm"],
    ["Friday", "6:30am to 2:30pm"],
  ],
};

export type Range = {
  slug: string;
  name: string;
  line: string;
  img: string;
};

/** The four ranges the business leads with (from the call). */
export const FEATURED: Range[] = [
  {
    slug: "heat-pumps",
    name: "Heat pumps",
    line: "Air-to-water heat pumps for hydronic heating, cooling and hot water.",
    img: "/img/cat/heat-pumps.webp",
  },
  {
    slug: "underfloor",
    name: "Underfloor heating",
    line: "Pipe, manifolds, insulation and controls for slab and floor systems.",
    img: "/img/cat/underfloor.webp",
  },
  {
    slug: "radiators",
    name: "Panel radiators",
    line: "Steel panel radiators in every size a room calls for.",
    img: "/img/cat/radiators.webp",
  },
  {
    slug: "radiator-valves",
    name: "Radiator valves",
    line: "Thermostatic heads, lockshields and fittings to match.",
    img: "/img/cat/radiator-valves.webp",
  },
];

/** Everything else in the hydronic range. Solar and water tanks are left out. */
export const RANGES: Range[] = [
  { slug: "circulating-pumps", name: "Circulating pumps", line: "", img: "/img/cat/circulating-pumps.webp" },
  { slug: "gas-boilers", name: "Gas boilers", line: "", img: "/img/cat/gas-boilers.webp" },
  { slug: "designer-radiators", name: "Designer radiators", line: "", img: "/img/cat/designer-radiators.webp" },
  { slug: "towel-rails", name: "Towel rails", line: "", img: "/img/cat/towel-rails.webp" },
  { slug: "trench-convectors", name: "Trench convectors", line: "", img: "/img/cat/trench-convectors.webp" },
  { slug: "thermaskirt", name: "ThermaSkirt", line: "", img: "/img/cat/thermaskirt.webp" },
  { slug: "controls", name: "Controls & thermostats", line: "", img: "/img/cat/controls.webp" },
  { slug: "partage-boxes", name: "Partage boxes", line: "", img: "/img/cat/partage-boxes.webp" },
  { slug: "buffer-tanks", name: "Buffer tanks", line: "", img: "/img/cat/buffer-tanks.webp" },
  { slug: "expansion-vessels", name: "Expansion vessels", line: "", img: "/img/cat/expansion-vessels.webp" },
  { slug: "heat-exchangers", name: "Heat exchangers", line: "", img: "/img/cat/heat-exchangers.webp" },
  { slug: "piping", name: "Piping & fittings", line: "", img: "/img/cat/piping.webp" },
  { slug: "fluid-management", name: "Fluid management", line: "", img: "/img/cat/fluid-management.webp" },
  { slug: "header-tanks", name: "Header tanks", line: "", img: "/img/cat/header-tanks.webp" },
  { slug: "wood-fired", name: "Wood fired boilers", line: "", img: "/img/cat/wood-fired.webp" },
  { slug: "packages", name: "Hydronic packages", line: "", img: "/img/cat/packages.webp" },
];

/** Brands seen on the current site. Text marks until we have the logo files. */
export const BRANDS = [
  "Korado",
  "Stiebel Eltron",
  "EvoHeat",
  "Arden",
  "Koratherm",
  "Rheem",
  "Reclaim Energy",
  "Imera",
  "Partage",
  "ThermaSkirt",
];
