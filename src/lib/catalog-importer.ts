export type MasterProductionKind = "movie" | "series";
export type SeriesLifecycleStatus =
  | "en_emision"
  | "finalizada"
  | "cancelada"
  | "pendiente_estreno";

export type ImageAuthorizationStatus = "approved" | "pending_review" | "rejected";
export type AllowedCatalogSource = "wikidata" | "commons" | "tmdb_licensed";

export interface ImageRightsRecord {
  url: string;
  author: string;
  source: string;
  license: string;
  licenseUrl: string;
  attribution: string;
  commercialUseAllowed: boolean;
  verifiedAt: string;
  authorizationStatus: ImageAuthorizationStatus;
  isBroken?: boolean;
}

export interface FieldProvenanceRecord {
  fieldName: string;
  sourceName: string;
  sourceUrl: string;
  licenseNote: string;
  fetchedAt: string;
}

export interface MasterCatalogEntry {
  internalId: string;
  wikidataQid?: string;
  slug: string;
  productionKind: MasterProductionKind;
  originalTitle: string;
  internationalTitle: string;
  spanishTitle: string;
  releaseYear: number;
  releaseDate: string;
  originalLanguage: string;
  genres: string[];
  countries: string[];
  region: "latam" | "na" | "eu" | "asia" | "other";
  durationOrEpisodes: string;
  productionStatus: string;
  directorsOrCreators: string[];
  cast: string[];
  synopsis: string;
  primaryImage?: ImageRightsRecord;
  secondaryImages: ImageRightsRecord[];
  provenance: FieldProvenanceRecord[];
  updatedAt: string;
  popularityScore: number;
  ratingScore: number;
  isClassic21stCentury?: boolean;
  isRecentRelease?: boolean;
  seriesDetails?: {
    seasonsCount: number;
    episodesCount: number;
    startYear: number;
    endYear?: number;
    seriesStatus: SeriesLifecycleStatus;
  };
}

export interface ImporterOptions {
  minYear?: number;
  maxYear?: number;
  allowLicensedCommercialTmdb?: boolean;
  blockedSourceDomains?: string[];
}

export interface QualityAuditReport {
  totalInput: number;
  acceptedCount: number;
  rejectedDuplicates: number;
  rejectedOutOfRangeOrInvalid: number;
  authorizedImagesCount: number;
  fallbackToOriginalArtCount: number;
  incompleteRecords: Array<{ slug: string; missingFields: string[] }>;
}

const DEFAULT_BLOCKED_DOMAINS = [
  "imdb.com",
  "media-imdb.com",
  "googleusercontent.com",
  "gstatic.com",
];

export function isAuthorizedImage(
  img: ImageRightsRecord | undefined,
  blockedDomains: string[] = DEFAULT_BLOCKED_DOMAINS,
): img is ImageRightsRecord {
  if (!img || !img.url) return false;
  if (img.isBroken) return false;
  if (img.authorizationStatus !== "approved") return false;
  if (!img.commercialUseAllowed) return false;

  const lowerUrl = img.url.toLowerCase();
  if (blockedDomains.some((domain) => lowerUrl.includes(domain))) {
    return false;
  }
  return true;
}

export function auditAndDeduplicateCatalog(
  entries: MasterCatalogEntry[],
  options: ImporterOptions = {},
): { items: MasterCatalogEntry[]; report: QualityAuditReport } {
  const minYear = options.minYear ?? 2000;
  const maxYear = options.maxYear ?? 2026;
  const blockedDomains = [
    ...DEFAULT_BLOCKED_DOMAINS,
    ...(options.blockedSourceDomains ?? []),
  ];

  const seenKeys = new Set<string>();
  const accepted: MasterCatalogEntry[] = [];
  const incompleteRecords: Array<{ slug: string; missingFields: string[] }> = [];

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
      Number.isNaN(raw.releaseYear) ||
      raw.releaseYear < minYear ||
      raw.releaseYear > maxYear
    ) {
      rejectedOutOfRangeOrInvalid += 1;
      continue;
    }

    const dedupeKey = raw.wikidataQid
      ? `qid:${raw.wikidataQid.toUpperCase()}`
      : `title:${raw.slug.toLowerCase()}:${raw.releaseYear}`;

    if (seenKeys.has(dedupeKey)) {
      rejectedDuplicates += 1;
      continue;
    }
    seenKeys.add(dedupeKey);

    const hasValidPrimary = isAuthorizedImage(raw.primaryImage, blockedDomains);
    const validSecondary = (raw.secondaryImages ?? []).filter((img) =>
      isAuthorizedImage(img, blockedDomains),
    );

    if (hasValidPrimary) {
      authorizedImagesCount += 1;
    } else {
      fallbackToOriginalArtCount += 1;
    }

    const missingFields: string[] = [];
    if (!raw.synopsis || raw.synopsis.trim().length < 20) missingFields.push("synopsis");
    if (!raw.genres || raw.genres.length === 0) missingFields.push("genres");
    if (!raw.countries || raw.countries.length === 0) missingFields.push("countries");
    if (!raw.directorsOrCreators || raw.directorsOrCreators.length === 0) {
      missingFields.push("directorsOrCreators");
    }
    if (!raw.provenance || raw.provenance.length === 0) missingFields.push("provenance");

    if (missingFields.length > 0) {
      incompleteRecords.push({ slug: raw.slug, missingFields });
    }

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

export function buildWikidataSparqlQuery(startYear = 2000, endYear = 2026): string {
  return `
SELECT DISTINCT ?item ?itemLabel ?date ?countryLabel ?genreLabel WHERE {
  ?item wdt:P31/wdt:P279* wd:Q11424 ;
        wdt:P577 ?date .
  BIND(YEAR(?date) AS ?year)
  FILTER(?year >= ${startYear} && ?year <= ${endYear})
  OPTIONAL { ?item wdt:P495 ?country. }
  OPTIONAL { ?item wdt:P136 ?genre. }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "es,en". }
}
LIMIT 100
`.trim();
}

export function buildWikimediaCommonsSearchUrl(query: string): string {
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    generator: "search",
    gsrnamespace: "6",
    gsrsearch: query,
    gsrlimit: "10",
    prop: "imageinfo",
    iiprop: "url|extmetadata|size",
    origin: "*",
  });
  return `https://commons.wikimedia.org/w/api.php?${params.toString()}`;
}
