const REPLIERS_BASE_URL = "https://api.repliers.io";

export async function fetchListings(city = "Austin") {
  const params = new URLSearchParams({
    status: "A",
    city,
    resultsPerPage: "12",
    pageNum: "1",
  });

  const response = await fetch(`${REPLIERS_BASE_URL}/listings?${params}`, {
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "REPLIERS-API-KEY": import.meta.env.VITE_REPLIERS_API_KEY,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch listings");
  }

  const data = await response.json();

  return data.listings;
}