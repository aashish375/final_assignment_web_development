import React from "react";
import { Link } from "react-router-dom";

function RestaurantCard({ restaurant }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: "8px",
      padding: "10px",
      backgroundColor: "#fafafa",
      overflow: "hidden"
    }}>
      {restaurant.image && (
        <img
          src={restaurant.image}
          alt={restaurant.name}
          style={{
            width: "100%",
            height: "200px",
            objectFit: "cover",
            borderRadius: "8px",
            marginBottom: "10px"
          }}
        />
      )}
      <h3>{restaurant.name}</h3>
      <p>{restaurant.location}</p>
      <p>{restaurant.description?.slice(0, 80)}...</p>
      <Link to={`/restaurants/${restaurant._id}`}>View Details</Link>
    </div>
  );
}

export default RestaurantCard;
