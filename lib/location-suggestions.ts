import { COUNTRIES } from "@/components/CountrySelect";

/** Curated City, Country pairs for lightweight form autocomplete. */
export const CITY_COUNTRY_SUGGESTIONS = [
  "New York, USA",
  "Los Angeles, USA",
  "Chicago, USA",
  "San Francisco, USA",
  "Austin, USA",
  "Miami, USA",
  "London, UK",
  "Manchester, UK",
  "Berlin, Germany",
  "Munich, Germany",
  "Paris, France",
  "Lyon, France",
  "Toronto, Canada",
  "Vancouver, Canada",
  "Sydney, Australia",
  "Melbourne, Australia",
  "Tokyo, Japan",
  "Osaka, Japan",
  "Mumbai, India",
  "Delhi, India",
  "Bangalore, India",
  "Singapore, Singapore",
  "Dubai, UAE",
  "Amsterdam, Netherlands",
  "Rotterdam, Netherlands",
  "Madrid, Spain",
  "Barcelona, Spain",
  "Rome, Italy",
  "Milan, Italy",
  "Lisbon, Portugal",
  "Stockholm, Sweden",
  "Copenhagen, Denmark",
  "Oslo, Norway",
  "Zurich, Switzerland",
  "Vienna, Austria",
  "Dublin, Ireland",
  "Seoul, South Korea",
  "Bangkok, Thailand",
  "Jakarta, Indonesia",
  "Manila, Philippines",
  "Sao Paulo, Brazil",
  "Mexico City, Mexico",
  "Buenos Aires, Argentina",
  "Lagos, Nigeria",
  "Nairobi, Kenya",
  "Cape Town, South Africa",
  "Cairo, Egypt",
  "Istanbul, Turkey",
  "Tel Aviv, Israel",
  "Hong Kong, China",
] as const;

const MAX_RESULTS = 8;

/**
 * Suggest City, Country matches first, then country-only.
 * Free text always allowed — suggestions are optional.
 */
export function filterLocationSuggestions(query: string): string[] {
  const q = query.trim().toLowerCase();
  if (q.length < 1) return [];

  const cities = CITY_COUNTRY_SUGGESTIONS.filter((item) =>
    item.toLowerCase().includes(q),
  );

  const countries = COUNTRIES.filter((country) =>
    country.toLowerCase().includes(q),
  ).filter(
    (country) =>
      !cities.some((c) => c.toLowerCase().endsWith(`, ${country.toLowerCase()}`)),
  );

  return [...cities, ...countries].slice(0, MAX_RESULTS);
}
