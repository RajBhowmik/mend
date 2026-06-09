const BASE = "/api";

let token = null;
try {
  token = localStorage.getItem("mend_token");
} catch {
  token = null;
}

export function setToken(next) {
  token = next;
  try {
    if (next) localStorage.setItem("mend_token", next);
    else localStorage.removeItem("mend_token");
  } catch {
    /* ignore */
  }
}

export function getToken() {
  return token;
}

async function request(path, { method = "GET", body, auth = false } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (auth && token) headers.Authorization = `Bearer ${token}`;
  let res;
  try {
    res = await fetch(`${BASE}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("Lost connection. Try again.");
  }
  let data = null;
  const text = await res.text();
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
  }
  if (!res.ok) {
    throw new Error((data && data.error) || "Something didn't work. Try again.");
  }
  return data;
}

// Auth
export const register = (payload) => request("/auth/register", { method: "POST", body: payload });
export const login = (payload) => request("/auth/login", { method: "POST", body: payload });
export const fetchMe = () => request("/auth/me", { auth: true });

// Catalog
export const fetchProducts = () => request("/products");
export const fetchProduct = (slug) => request(`/products/${slug}`);
export const fetchIngredients = (slug) => request(`/products/${slug}/ingredients`);

// Commerce
export const createOrder = (payload) => request("/orders", { method: "POST", body: payload, auth: true });
export const fetchOrders = () => request("/orders", { auth: true });

// Audience
export const joinWaitlist = (payload) => request("/waitlist", { method: "POST", body: payload });
export const requestGuide = (payload) => request("/guide/request", { method: "POST", body: payload });

// Content
export const fetchVideos = () => request("/videos");

// Skin log
export const fetchSkinLogs = () => request("/skinlogs", { auth: true });
export const createSkinLog = (payload) => request("/skinlogs", { method: "POST", body: payload, auth: true });
export const deleteSkinLog = (id) => request(`/skinlogs/${id}`, { method: "DELETE", auth: true });