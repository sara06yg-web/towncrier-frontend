import { useEffect, useState } from "react";
import api, { getTweets, createTweet, likeTweet, deleteTweet } from "./api";
import NewTweetForm from "./components/NewTweetForm";
import TweetList from "./components/TweetList";

export default function App() {
  const [tweets, setTweets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  const [health, setHealth] = useState(null); // { ok, app } from backend "/"
  const [apiBase] = useState((import.meta.env.VITE_API_URL || "").replace(/\/+$/, ""));

  async function checkHealth() {
    try {
      const res = await api.get("/");
      setHealth(res.data);
      console.log("Health check:", res.data);
    } catch (e) {
      console.error("Health check failed:", e?.message);
      setHealth({ ok: false, error: e?.message || "health failed" });
    }
  }

  async function load() {
    try {
      setErr(null);
      setLoading(true);
      const data = await getTweets();
      setTweets(data);
    } catch (e) {
      setErr(e.message || "Failed to load");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    // run both on first render
    checkHealth();
    load();
  }, []);

  async function handleCreate({ user, text }) {
    await createTweet({ user, text });
    await load();
  }

  async function handleLike(id, delta) {
    await likeTweet(id, delta);
    setTweets(prev =>
      prev.map(t => (t.id === id ? { ...t, likes: Math.max(0, (t.likes || 0) + delta) } : t))
    );
  }

  async function handleDelete(id) {
    await deleteTweet(id);
    setTweets(prev => prev.filter(t => t.id !== id));
  }

  return (
    <div className="app">
      <div className="header">
        <h1 className="title">TownCrier</h1>
      </div>

      {err && <div className="card">{err}</div>}

      <NewTweetForm onSubmit={handleCreate} />
      {loading
        ? <div className="card">Loading…</div>
        : <TweetList tweets={tweets} onLike={handleLike} onDelete={handleDelete} />}
    </div>
  );
}



