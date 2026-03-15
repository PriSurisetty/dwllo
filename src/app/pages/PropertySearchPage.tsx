import { useEffect, useState } from "react";
import { fetchListings } from "../../lib/repliers";

export function PropertySearchPage() {
  const [city, setCity] = useState("Austin");
  const [listings, setListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  async function loadListings(searchCity: string) {
    setLoading(true);
    try {
      const data = await fetchListings(searchCity);
      setListings(data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }

  useEffect(() => {
    loadListings(city);
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    loadListings(city);
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Property Search</h1>

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", gap: "10px", marginBottom: "20px" }}
      >
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city"
          style={{
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "10px",
          }}
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p>Loading properties...</p>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "20px",
        }}
      >
        {listings.map((property) => (
          <div
            key={property.mlsNumber}
            style={{
              border: "1px solid #e5e5e5",
              borderRadius: "12px",
              overflow: "hidden",
              background: "white",
            }}
          >
            {/* PROPERTY IMAGE */}
          <img
              src={`https://cdn.repliers.io/${property.images?.[0]}`}
              alt="Property"
              style={{
                width: "100%",
                height: "180px",
                objectFit: "cover",
              }}
            />
            <div style={{ padding: "1rem" }}>
              {/* ADDRESS */}
              <h3 style={{ fontSize: "16px", marginBottom: "6px" }}>
                {property.address?.streetNumber} {property.address?.streetName}
              </h3>

              {/* PRICE */}
              <p style={{ fontWeight: "bold", fontSize: "18px" }}>
                ${property.listPrice?.toLocaleString()}
              </p>

              {/* BEDS / BATHS / SQFT */}
              <p style={{ color: "#666", marginTop: "4px" }}>
                {property.details?.numBedrooms} bd •{" "}
                {property.details?.numBathrooms} ba •{" "}
                {property.details?.sqft?.toLocaleString()} sqft
              </p>

              {/* PROPERTY TYPE */}
              <p style={{ color: "#666", marginTop: "4px" }}>
                {property.class} • {property.type}
              </p>

              {/* MLS */}
              <p style={{ fontSize: "12px", color: "#999", marginTop: "6px" }}>
                MLS: {property.mlsNumber}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}