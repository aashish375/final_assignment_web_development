const API_BASE = "http://localhost:4000/api";

export async function getRestaurants(q = "") {
  const url = `${API_BASE}/restaurants${q ? `?q=${encodeURIComponent(q)}` : ""}`;
  const res = await fetch(url);
  return res.json();
}

export async function getRestaurant(id) {
  const res = await fetch(`${API_BASE}/restaurants/${id}`);
  return res.json();
}

export async function postReview(id, body) {
  const res = await fetch(`${API_BASE}/restaurants/${id}/reviews`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  return res.json();
}

export async function login(body) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  return res.json();
}

export async function register(body) {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  return res.json();
}

// Menu items API
export async function getMenuItems(restaurantId) {
  const res = await fetch(`${API_BASE}/menu/${restaurantId}/items`);
  return res.json();
}

export async function addMenuItem(restaurantId, body) {
  const res = await fetch(`${API_BASE}/menu/${restaurantId}/items`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  return res.json();
}

export async function updateMenuItem(itemId, body) {
  const res = await fetch(`${API_BASE}/menu/items/${itemId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  return res.json();
}

export async function deleteMenuItem(itemId) {
  const res = await fetch(`${API_BASE}/menu/items/${itemId}`, {
    method: "DELETE"
  });
  return res.json();
}

// Favorites API
export async function addFavorite(restaurantId, userId) {
  const res = await fetch(`${API_BASE}/favorites/${restaurantId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId })
  });
  return res.json();
}

export async function removeFavorite(restaurantId, userId) {
  const res = await fetch(`${API_BASE}/favorites/${restaurantId}`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId })
  });
  return res.json();
}

export async function checkFavorite(restaurantId, userId) {
  const res = await fetch(`${API_BASE}/favorites/check/${restaurantId}?userId=${userId}`);
  return res.json();
}

export async function getUserFavorites(userId) {
  const res = await fetch(`${API_BASE}/favorites/user/${userId}`);
  return res.json();
}
