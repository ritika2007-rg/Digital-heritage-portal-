export type HeritageCategory =
  | 'Palaces'
  | 'Temples'
  | 'Caves'
  | 'Monuments'
  | 'Forts'
  | 'Museums'
  | 'Natural Heritage';

export type ModelKey =
  | 'mysore-palace'
  | 'murudeshwar-temple'
  | 'yana-caves'
  | 'taj-mahal';

export interface TourStop {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  historicalFact: string;
  viewpointNote: string;
  image: string;
  /** CSS object-position and scale to simulate focused visual inspection per stop */
  objectPosition: string;
  zoomScale: number;
}

export interface HeritageSite {
  id: ModelKey;
  accessionId: string;
  name: string;
  alternateName?: string;
  state: string;
  district: string;
  category: HeritageCategory;
  secondaryCategories?: HeritageCategory[];
  era: string;
  builtBy: string;
  architecturalStyle: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  address: string;
  image: string;
  imageAlt: string;
  shortDescription: string;
  historicalBackground: string;
  importance: string;
  conservationStatus: string;
  visitingHours: string;
  bestTimeToVisit: string;
  keyHighlights: string[];
  modelLabel: string;
  modelDescription: string;
  dimensionsSummary: string;
  sources: { label: string; url: string }[];
  tourStops: TourStop[];
}

export interface CulturalEvent {
  id: string;
  name: string;
  state: string;
  district: string;
  city: string;
  season: string;
  duration: string;
  relatedSiteId: ModelKey;
  image: string;
  imageAlt: string;
  shortDescription: string;
  description: string;
  culturalSignificance: string;
  traditions: string[];
  locationLabel: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  videos: {
    title: string;
    channel: string;
    duration: string;
    description: string;
    youtubeEmbedUrl: string;
    watchUrl: string;
  }[];
  officialLink: { label: string; url: string };
}

export type ContributionType =
  | 'Heritage Location Suggestion'
  | 'Historical Information'
  | 'Conservation Suggestion';

export interface ContributionSubmission {
  id: string;
  type: ContributionType;
  contributorName: string;
  email: string;
  siteName: string;
  state: string;
  district: string;
  description: string;
  submittedAt: string;
}

export interface StateOrUT {
  name: string;
  type: 'State' | 'Union Territory';
  region: string;
  districts: string[];
}
