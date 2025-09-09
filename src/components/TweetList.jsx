export default function TweetList({ tweets, onLike, onDelete }) {
  if (!tweets?.length) return <p>No cries yet.</p>;

  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 600 }}>
      {tweets.map(t => (
        <div key={t.id} style={{ border: "1px solid #ddd", borderRadius: 12, padding: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <strong>@{t.user}</strong>
            <small>{new Date(t.createdAt).toLocaleString()}</small>
          </div>
          <p style={{ margin: "8px 0" }}>{t.text}</p>
          <div style={{ display: "flex", gap: 8 }}>
           <button onClick={() => onLike(t.id, +1)} style={{ padding: "4px 8px", borderRadius: 8, border: "1px solid #222" }}>
            📣 {t.likes ?? 0}
            </button>

            <button onClick={() => onLike(t.id, -1)} style={{ padding: "4px 8px", borderRadius: 8, border: "1px solid #222" }}>
              Undo
            </button>
            <button onClick={() => onDelete(t.id)} style={{ marginLeft: "auto", padding: "4px 8px", borderRadius: 8, border: "1px solid #b00", color: "#b00" }}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
