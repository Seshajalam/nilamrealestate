export const sitePath = path => (process.env.NEXT_PUBLIC_BASE_PATH || "") + path;

const pair = (en, ta) => ({ en, ta });

export const layouts = [
  {
    slug: "palar-gardens", name: pair("Vellore Sri Sai Nagar", "வேலூர் ஸ்ரீ சாய் நகர்"),
    district: pair("Vellore", "வேலூர்"), locality: pair("Katpadi", "காட்பாடி"),
    description: pair("Explore a neighbourhood of residential plots in Katpadi. Compare east- and north-facing sites along the layout’s internal road.", "காட்பாடியில் உள்ள வீட்டு மனைகளைப் பாருங்கள். உள் சாலையை ஒட்டிய கிழக்கு மற்றும் வடக்கு நோக்கிய மனைகளை ஒப்பிடுங்கள்."),
    access: pair("30 ft internal road", "30 அடி உள் சாலை"),
    directions: pair("Explore the Katpadi area on the map. Confirm the entrance with the sales team before visiting.", "வரைபடத்தில் காட்பாடி பகுதியைப் பாருங்கள். வருகைக்கு முன் நுழைவாயிலை விற்பனைக் குழுவிடம் உறுதிப்படுத்துங்கள்."),
    map: "https://www.google.com/maps/search/?api=1&query=Katpadi%2C+Vellore",
    media: [sitePath("/media/palar.webp"), sitePath("/media/road.webp")], drawing: sitePath("/media/palar-plan.svg"), sample: true,
  },
  {
    slug: "arcot-meadows", name: pair("VIP City", "விஐபி சிட்டி"),
    district: pair("Ranipet", "இராணிப்பேட்டை"), locality: pair("Arcot", "ஆற்காடு"),
    description: pair("Browse a mix of compact and larger residential plots in Arcot, with a choice of corner sites and plots along the main approach.", "ஆற்காட்டில் சிறிய மற்றும் பெரிய வீட்டு மனைகளைப் பாருங்கள். மூலை மனைகள் மற்றும் பிரதான அணுகு சாலையை ஒட்டிய மனைகளில் இருந்து தேர்ந்தெடுங்கள்."),
    access: pair("24 ft approach road", "24 அடி அணுகு சாலை"),
    directions: pair("Explore the Arcot area on the map. The sales team can share an exact meeting point for your visit.", "வரைபடத்தில் ஆற்காடு பகுதியைப் பாருங்கள். வருகைக்கான சந்திப்பு இடத்தை விற்பனைக் குழுவிடம் கேட்டறியுங்கள்."),
    map: "https://www.google.com/maps/search/?api=1&query=Arcot%2C+Ranipet",
    media: [sitePath("/media/arcot.webp"), sitePath("/media/field.webp")], drawing: null, sample: true,
  },
  {
    slug: "javadi-grove", name: pair("Sai Garden", "சாய் கார்டன்"),
    district: pair("Tirupathur", "திருப்பத்தூர்"), locality: pair("Jolarpet", "ஜோலார்பேட்டை"),
    description: pair("A small collection of rectangular plots in Jolarpet, including a north-facing corner site.", "ஜோலார்பேட்டையில் வடக்கு நோக்கிய மூலை மனை உள்ளிட்ட செவ்வக மனைகளின் தொகுப்பு."),
    access: pair("24 ft internal road", "24 அடி உள் சாலை"),
    directions: pair("View Jolarpet on the map and confirm the meeting point before visiting.", "வரைபடத்தில் ஜோலார்பேட்டையைப் பார்த்து சந்திப்பு இடத்தை உறுதி செய்யுங்கள்."),
    map: "https://www.google.com/maps/search/?api=1&query=Jolarpet",
    media: [sitePath("/media/javadi.webp"), sitePath("/media/field.webp")], drawing: null, sample: true,
  },
  {
    slug: "arunai-court", name: pair("Arunai Nagar", "அருணை நகர்"),
    district: pair("Tiruvannamalai", "திருவண்ணாமலை"), locality: pair("Chengam", "செங்கம்"),
    description: pair("Compare larger sites in Chengam, with 40-foot frontages and access from a shared approach road.", "செங்கத்தில் 40 அடி முகப்பு மற்றும் பொதுவான அணுகு சாலை கொண்ட பெரிய மனைகளை ஒப்பிடுங்கள்."),
    access: pair("30 ft approach road", "30 அடி அணுகு சாலை"),
    directions: pair("Open the Chengam area map and arrange an entrance meeting point with sales.", "செங்கம் பகுதி வரைபடத்தைத் திறந்து சந்திப்பு இடத்தை விற்பனைக் குழுவிடம் கேளுங்கள்."),
    map: "https://www.google.com/maps/search/?api=1&query=Chengam",
    media: [sitePath("/media/arunai.webp"), sitePath("/media/road.webp")], drawing: null, sample: true,
  },
];

// Sample inventory. IDs stay stable after a reservation or sale.
function plot(layout, number, width, depth, price, status, facing, corner, road) {
  return { layout, number, width, depth, area: width * depth, price, status, facing, corner, road, verified: null };
}
export const plots = [
  plot("palar-gardens", "A1", 30, 40, 1800000, "available", "east", true, 30),
  plot("palar-gardens", "A2", 30, 50, 2250000, "available", "east", false, 30),
  plot("palar-gardens", "A3", 40, 50, 3000000, "reserved", "east", false, 30),
  plot("palar-gardens", "B1", 30, 40, 1920000, "available", "north", true, 24),
  plot("palar-gardens", "B2", 40, 50, 3100000, "available", "north", false, 24),
  plot("palar-gardens", "B3", 30, 50, 2300000, "sold", "north", false, 24),
  plot("arcot-meadows", "01", 20, 40, 1040000, "available", "south", false, 24),
  plot("arcot-meadows", "02", 30, 40, 1620000, "available", "east", true, 24),
  plot("arcot-meadows", "03", 40, 60, 3120000, "available", "west", false, 30),
  plot("arcot-meadows", "04", 30, 50, 1950000, "sold", "west", false, 24),
  plot("arcot-meadows", "05", 30, 40, 1560000, "reserved", "south", false, 24),
  plot("javadi-grove", "J1", 30, 40, 1440000, "available", "north", true, 24),
  plot("javadi-grove", "J2", 30, 50, 1800000, "available", "east", false, 24),
  plot("arunai-court", "C1", 40, 50, 2600000, "available", "west", false, 30),
  plot("arunai-court", "C2", 40, 60, 3240000, "available", "north", true, 30),
];

export function matches(layout, filters, inventory = plots) {
  if (filters.district && layout.district.en !== filters.district) return [];
  if (filters.locality && layout.locality.en !== filters.locality) return [];
  return inventory.filter(p => p.layout === layout.slug && p.status === "available"
    && (!filters.budget || (p.price != null && p.price <= Number(filters.budget)))
    && (!filters.size || (p.area != null && (filters.size === "small" ? p.area < 1200 : filters.size === "medium" ? p.area >= 1200 && p.area < 1800 : p.area >= 1800))));
}

export const rupees = value => "₹" + value.toLocaleString("en-IN");
export function lakh(value, lang) {
  return "₹" + Number((value / 100000).toFixed(2)).toLocaleString("en-IN") + (lang === "ta" ? " லட்சம்" : " lakh");
}
export function queryLink(path, query) {
  const search = new URLSearchParams(Object.entries(query).filter(([, v]) => typeof v === "string" && v));
  return path + (search.size ? "?" + search : "");
}
export function visitUrl(layout, plot, lang, origin, phone = "") {
  if (!plot || plot.status !== "available") return null;
  const link = origin + sitePath("") + queryLink("/layouts/" + layout.slug, { plot: plot.number, lang: lang === "ta" ? lang : "" });
  const place = layout.name[lang] + ", " + layout.locality[lang];
  const message = lang === "ta" ? place + " பகுதியில் உள்ள மனை " + plot.number + " ஐ நேரில் பார்க்க விரும்புகிறேன்." : "I'd like to arrange a site visit for plot " + plot.number + " at " + place + ".";
  return "https://wa.me/" + (/^[1-9]\d{6,14}$/.test(phone) ? phone : "") + "?text=" + encodeURIComponent(message + "\n" + link);
}
