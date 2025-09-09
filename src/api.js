import axios from "axios";

const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true, 
});

export default api;


export async function getTweets() {
  const { data } = await api.get("/api/tweets");
  return data; 
}

export async function createTweet({ user, text }) {
  const { data } = await api.post("/api/tweets", { user, text });
  return data; 
}

export async function likeTweet(id, delta = 1) {
  const { data } = await api.put(`/api/tweets/${id}/like`, { delta });
  return data; 
}

export async function deleteTweet(id) {
  await api.delete(`/api/tweets/${id}`); 
}

