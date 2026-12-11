import fs from "fs";

const BLOCKED_DOMAINS = [
  "imdb.com",
  "media-imdb.com",
  "googleusercontent.com",
  "gstatic.com",
];

function isAuthorizedImage(img) {
  if (!img || !img.url || img.isBroken) return false;
  if (img.authorizationStatus !== "approved" || !img.commercialUseAllowed) return false;
  const lower = img.url.toLowerCase();
  return !BLOCKED_DOMAINS.some((domain) => lower.includes(domain));
}

function auditAndDeduplicateCatalog(entries, minYear = 2000, maxYear = 2026) {
  const seen = new Set();
  const accepted = [];
  const incompleteRecords = [];
  let rejectedDuplicates = 0;
  let rejectedOutOfRangeOrInvalid = 0;
  let authorizedImagesCount = 0;
  let fallbackToOriginalArtCount = 0;

  for (const raw of entries) {
    if (
      !raw.slug ||
      !raw.spanishTitle ||
      !raw.originalTitle ||
      typeof raw.releaseYear !== "number" ||
      raw.releaseYear < minYear ||
      raw.releaseYear > maxYear
    ) {
      rejectedOutOfRangeOrInvalid += 1;
      continue;
    }

    const key = raw.wikidataQid
      ? `qid:${raw.wikidataQid.toUpperCase()}`
      : `title:${raw.slug.toLowerCase()}:${raw.releaseYear}`;

    if (seen.has(key)) {
      rejectedDuplicates += 1;
      continue;
    }
    seen.add(key);

    const hasValidPrimary = isAuthorizedImage(raw.primaryImage);
    const validSecondary = (raw.secondaryImages || []).filter(isAuthorizedImage);

    if (hasValidPrimary) authorizedImagesCount += 1;
    else fallbackToOriginalArtCount += 1;

    const missingFields = [];
    if (!raw.synopsis || raw.synopsis.trim().length < 20) missingFields.push("synopsis");
    if (!raw.genres || raw.genres.length === 0) missingFields.push("genres");
    if (!raw.countries || raw.countries.length === 0) missingFields.push("countries");
    if (!raw.directorsOrCreators || raw.directorsOrCreators.length === 0) missingFields.push("directorsOrCreators");
    if (!raw.provenance || raw.provenance.length === 0) missingFields.push("provenance");
    if (missingFields.length > 0) incompleteRecords.push({ slug: raw.slug, missingFields });

    accepted.push({
      ...raw,
      primaryImage: hasValidPrimary ? raw.primaryImage : undefined,
      secondaryImages: validSecondary,
    });
  }

  return {
    items: accepted,
    report: {
      totalInput: entries.length,
      acceptedCount: accepted.length,
      rejectedDuplicates,
      rejectedOutOfRangeOrInvalid,
      authorizedImagesCount,
      fallbackToOriginalArtCount,
      incompleteRecords,
    },
  };
}

const SEED_ENTRIES = [
  {
    internalId: "cin-2001-01",
    wikidataQid: "Q213275",
    slug: "el-hijo-de-la-novia",
    productionKind: "movie",
    originalTitle: "El hijo de la novia",
    internationalTitle: "Son of the Bride",
    spanishTitle: "El hijo de la novia",
    releaseYear: 2001,
    releaseDate: "2001-08-16",
    originalLanguage: "Español",
    genres: ["Drama", "Comedia"],
    countries: ["Argentina", "España"],
    region: "latam",
    durationOrEpisodes: "123 min",
    productionStatus: "released",
    directorsOrCreators: ["Juan José Campanella"],
    cast: ["Ricardo Darín", "Héctor Alterio", "Norma Aleandro"],
    synopsis:
      "Un restaurador en crisis emocional replantea su vida, su pareja y su relación con su madre mientras intenta cumplir su deseo de casarse por iglesia.",
    secondaryImages: [],
    provenance: [
      {
        fieldName: "metadata",
        sourceName: "Wikidata (CC0)",
        sourceUrl: "https://www.wikidata.org/wiki/Q213275",
        licenseNote: "CC0 1.0 Universal",
        fetchedAt: "2026-12-11",
      },
    ],
    updatedAt: "2026-12-11",
    popularityScore: 91,
    ratingScore: 8.6,
    isClassic21stCentury: true,
  },
  {
    internalId: "cin-2009-01",
    wikidataQid: "Q183492",
    slug: "el-secreto-de-sus-ojos",
    productionKind: "movie",
    originalTitle: "El secreto de sus ojos",
    internationalTitle: "The Secret in Their Eyes",
    spanishTitle: "El secreto de sus ojos",
    releaseYear: 2009,
    releaseDate: "2009-08-13",
    originalLanguage: "Español",
    genres: ["Drama", "Misterio"],
    countries: ["Argentina", "España"],
    region: "latam",
    durationOrEpisodes: "129 min",
    productionStatus: "released",
    directorsOrCreators: ["Juan José Campanella"],
    cast: ["Ricardo Darín", "Soledad Villamil", "Guillermo Francella"],
    synopsis:
      "Un oficial de justicia retirado escribe una novela sobre un caso de asesinato sin resolver ocurrido décadas atrás, reabriendo heridas judiciales y personales.",
    secondaryImages: [],
    provenance: [
      {
        fieldName: "metadata",
        sourceName: "Wikidata (CC0)",
        sourceUrl: "https://www.wikidata.org/wiki/Q183492",
        licenseNote: "CC0 1.0 Universal",
        fetchedAt: "2026-12-11",
      },
    ],
    updatedAt: "2026-12-11",
    popularityScore: 95,
    ratingScore: 8.9,
    isClassic21stCentury: true,
  },
  {
    internalId: "cin-2019-01",
    wikidataQid: "Q56649749",
    slug: "parasitos",
    productionKind: "movie",
    originalTitle: "기생충 (Gisaengchung)",
    internationalTitle: "Parasite",
    spanishTitle: "Parásitos",
    releaseYear: 2019,
    releaseDate: "2019-05-30",
    originalLanguage: "Coreano",
    genres: ["Drama", "Thriller"],
    countries: ["Corea del Sur"],
    region: "asia",
    durationOrEpisodes: "132 min",
    productionStatus: "released",
    directorsOrCreators: ["Bong Joon-ho"],
    cast: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong"],
    synopsis:
      "Los integrantes de una familia de bajos recursos se infiltran progresivamente en el hogar de una familia adinerada, desencadenando una cadena imprevisible de consecuencias.",
    secondaryImages: [],
    provenance: [
      {
        fieldName: "metadata",
        sourceName: "Wikidata (CC0)",
        sourceUrl: "https://www.wikidata.org/wiki/Q56649749",
        licenseNote: "CC0 1.0 Universal",
        fetchedAt: "2026-12-11",
      },
    ],
    updatedAt: "2026-12-11",
    popularityScore: 97,
    ratingScore: 9.0,
    isClassic21stCentury: true,
  },
  {
    internalId: "cin-2024-01",
    wikidataQid: "Q124655752",
    slug: "aun-estoy-aqui",
    productionKind: "movie",
    originalTitle: "Ainda Estou Aqui",
    internationalTitle: "I'm Still Here",
    spanishTitle: "Aún estoy aquí",
    releaseYear: 2024,
    releaseDate: "2024-11-07",
    originalLanguage: "Portugués",
    genres: ["Drama", "Biografía"],
    countries: ["Brasil"],
    region: "latam",
    durationOrEpisodes: "137 min",
    productionStatus: "released",
    directorsOrCreators: ["Walter Salles"],
    cast: ["Fernanda Torres", "Selton Mello"],
    synopsis:
      "En el Río de Janeiro de comienzos de los años setenta, Eunice Paiva reconstruye su familia y su voz pública tras la desaparición forzada de su esposo.",
    secondaryImages: [],
    provenance: [
      {
        fieldName: "metadata",
        sourceName: "Wikidata (CC0)",
        sourceUrl: "https://www.wikidata.org/wiki/Q124655752",
        licenseNote: "CC0 1.0 Universal",
        fetchedAt: "2026-12-11",
      },
    ],
    updatedAt: "2026-12-11",
    popularityScore: 93,
    ratingScore: 8.8,
    isRecentRelease: true,
  },
];

const { items, report } = auditAndDeduplicateCatalog(SEED_ENTRIES, 2000, 2026);
fs.mkdirSync("data", { recursive: true });
fs.writeFileSync(
  "data/master-catalog-seed.json",
  JSON.stringify({ generatedAt: new Date().toISOString(), report, items }, null, 2),
  "utf8",
);
console.log("Auditoría de catálogo semilla completada:", JSON.stringify(report));
