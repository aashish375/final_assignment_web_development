import React, { useState, useEffect } from "react";
import { getRestaurants } from "../api/api";
import RestaurantCard from "../components/RestaurantCard";

function Restaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchRestaurants = async (q = "") => {
    setLoading(true);
    const data = await getRestaurants(q);
    setRestaurants(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchRestaurants();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Restaurants</h2>
      <input
        placeholder="Search restaurants..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ marginBottom: "10px", padding: "6px" }}
      />
      <button onClick={() => fetchRestaurants(query)} style={{ marginLeft: "8px" }}>Search</button>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "15px", marginTop: "10px" }}>
          {restaurants.map((r) => <RestaurantCard key={r._id} restaurant={r} />)}
        </div>
      )}
    </div>
  );
}

export default Restaurants;
