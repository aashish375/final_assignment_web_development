import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getRestaurants, getMenuItems, addFavorite, removeFavorite, checkFavorite } from "../api/api";
import { useAuth } from "../AuthContext";
import "./Home.css";

function Home() {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const userId = localStorage.getItem("userId");
  const [restaurants, setRestaurants] = useState([]);
  const [restaurantMenus, setRestaurantMenus] = useState({});
  const [favorites, setFavorites] = useState(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isLoggedIn) {
      const fetchData = async () => {
        try {
          const data = await getRestaurants();
          console.log("API Response:", data);
          
          // Handle different response structures
          const restaurantList = Array.isArray(data) ? data : data.restaurants || [];
          console.log("Restaurants list:", restaurantList);
          
          setRestaurants(restaurantList);

          // Fetch menu items for each restaurant
          const menus = {};
          for (const restaurant of restaurantList) {
            const items = await getMenuItems(restaurant._id);
            console.log(`Menu items for ${restaurant.name}:`, items);
            menus[restaurant._id] = items;
          }
          setRestaurantMenus(menus);

          // Check which restaurants are favorited
          const favSet = new Set();
          for (const restaurant of restaurantList) {
            const fav = await checkFavorite(restaurant._id, userId);
            if (fav.isFavorited) {
              favSet.add(restaurant._id);
            }
          }
          setFavorites(favSet);
          
          setLoading(false);
        } catch (err) {
          console.error("Error fetching data:", err);
          setLoading(false);
        }
      };

      fetchData();
    } else {
      setLoading(false);
    }
  }, [isLoggedIn, userId]);

  const handleToggleFavorite = async (restaurantId) => {
    if (!userId) return;

    const isFavorited = favorites.has(restaurantId);
    try {
      if (isFavorited) {
        await removeFavorite(restaurantId, userId);
        setFavorites(prev => {
          const newSet = new Set(prev);
          newSet.delete(restaurantId);
          return newSet;
        });
      } else {
        await addFavorite(restaurantId, userId);
        setFavorites(prev => new Set(prev).add(restaurantId));
      }
    } catch (err) {
      console.error("Error toggling favorite:", err);
    }
  };

  // Not logged in - show a nicer hero
  if (!isLoggedIn) {
    return (
      <section className="home-hero">
        <div className="hero-inner">
          <div className="hero-text">
            <h1 className="hero-title">Find great food, delivered fast</h1>
            <p className="hero-subtitle">Explore nearby restaurants, view menus, and order your favorites in a few clicks.</p>

            <div className="hero-cta">
              <button className="btn-primary" onClick={() => navigate("/login")}>Order Now</button>
              <button className="btn-secondary" onClick={() => navigate("/restaurants")}>Explore Restaurants</button>
            </div>

            <div className="hero-features">
              <div className="feature-card">
                <h4>Quick Delivery</h4>
                <p>Meals in under 30 minutes</p>
              </div>
              <div className="feature-card">
                <h4>Top Rated</h4>
                <p>Hand-picked restaurants</p>
              </div>
              <div className="feature-card">
                <h4>Secure Payments</h4>
                <p>Safe and easy checkout</p>
              </div>
            </div>
          </div>

          <div style={{ flex: "0 0 360px" }}>
            <div style={{ background: "rgba(255,255,255,0.06)", padding: "18px", borderRadius: "12px", color: "#fff" }}>
              <h3 style={{ marginTop: 0 }}>Why choose us?</h3>
              <ul style={{ margin: 0, paddingLeft: "18px", lineHeight: "1.6" }}>
                <li>Curated restaurants</li>
                <li>Real user reviews</li>
                <li>Favorites and quick reorder</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Logged in - show restaurants and menus
  if (loading) {
    return (
      <div className="page-container">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <main className="page-container">
      <h1 className="page-title">Welcome to Restaurant Guide</h1>
      <p className="page-lead">Browse restaurants, see menus, and leave reviews!</p>

      <h2>Featured Restaurants</h2>
      {restaurants.length === 0 ? (
        <p className="no-results">No restaurants available.</p>
      ) : (
        <div className="rest-list">
          {restaurants.map((restaurant) => (
            <div key={restaurant._id} className="rest-card">
              {restaurant.image && <img src={restaurant.image} alt={restaurant.name} />}
              <div className="rest-card-body">
                <div className="rest-meta">
                  <div className="rest-name">{restaurant.name}</div>
                  <button
                    onClick={() => handleToggleFavorite(restaurant._id)}
                    className={`fav-btn ${favorites.has(restaurant._id) ? 'active' : ''}`}
                    title={favorites.has(restaurant._id) ? "Remove from favorites" : "Add to favorites"}
                    aria-pressed={favorites.has(restaurant._id)}
                  >
                    {favorites.has(restaurant._id) ? "❤️" : "🤍"}
                  </button>
                </div>
                <div className="rest-desc">{restaurant.description}</div>
                <div className="rest-info">
                  {restaurant.location && <div className="location">📍 {restaurant.location}</div>}
                  <div className="rating">{restaurant.averageRating && restaurant.averageRating > 0 ? `★ ${restaurant.averageRating}` : 'No rating'}</div>
                </div>

                <h4 style={{ margin: "8px 0" }}>Menu Items</h4>
                {restaurantMenus[restaurant._id] && restaurantMenus[restaurant._id].length > 0 ? (
                  <ul className="menu-list">
                    {restaurantMenus[restaurant._id].map((item) => (
                      <li key={item._id}><b>{item.name}</b> — ${item.price.toFixed(2)}{item.description && ` (${item.description})`}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="no-menu">No menu items yet.</p>
                )}

                <a className="details-link" href={`/restaurants/${restaurant._id}`}>View Details & Reviews</a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* About Us section */}
      <section className="about-section" aria-label="About us">
        <div className="about-inner">
          <h2>About Us</h2>
          <p>
            We curate the best restaurants in your city and bring their flavors to your doorstep.
            Our mission is to connect food lovers with exceptional dining experiences — fast, reliable,
            and easy to use.
          </p>

          <div className="about-grid">
            <div>
              <h4>Our Vision</h4>
              <p>Make great food accessible to everyone.</p>
            </div>
            <div>
              <h4>Contact</h4>
              <p>Email: <a href="mailto:hello@restaurantguide.example">hello@restaurantguide.example</a></p>
            </div>
            <div>
              <h4>Website</h4>
              <p><a href="/">www.restaurantguide.example</a></p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div>© {new Date().getFullYear()} Restaurant Guide</div>
          <div className="footer-links">
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
            <a href="/terms">Terms</a>
            <a href="/privacy">Privacy</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default Home;
