import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getRestaurant, getMenuItems } from "../api/api";
import ReviewForm from "../components/ReviewForm";

function RestaurantDetails() {
  const { id } = useParams();
  const [restaurantData, setRestaurantData] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRestaurant = async () => {
    const data = await getRestaurant(id);
    setRestaurantData(data);
  };

  const fetchMenuItems = async () => {
    const items = await getMenuItems(id);
    setMenuItems(items);
    setLoading(false);
  };

  useEffect(() => {
    fetchRestaurant();
    fetchMenuItems();
  }, [id]);

  return (
    <div style={{ padding: "20px" }}>
      {!restaurantData || loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <h2>{restaurantData.restaurant.name}</h2>
          <p>{restaurantData.restaurant.description}</p>

          <h3>Menu Items</h3>
          {menuItems.length === 0 ? (
            <p>No menu items yet.</p>
          ) : (
            <ul>
              {menuItems.map((item) => (
                <li key={item._id}>
                  <b>{item.name}</b> — ${item.price.toFixed(2)} {item.description && `(${item.description})`}
                </li>
              ))}
            </ul>
          )}

          <h3>Reviews</h3>
          {restaurantData.reviews.length === 0 ? (
            <p>No reviews yet.</p>
          ) : (
            <ul>
              {restaurantData.reviews.map((rev) => (
                <li key={rev._id}><b>{rev.userId?.name || "User"}:</b> {rev.rating} ⭐ — {rev.text}</li>
              ))}
            </ul>
          )}

          <ReviewForm restaurantId={id} onPosted={(newRev) => setRestaurantData(prev => ({ ...prev, reviews: [...prev.reviews, newRev] }))} />
        </>
      )}
    </div>
  );
}

export default RestaurantDetails;
