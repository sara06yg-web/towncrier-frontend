import { useState } from "react";

const MAX = 280; 

export default function NewTweetForm({ onSubmit }) {
  const [user, setUser] = useState("sara");
  const [text, setText] = useState("");

  const remaining = MAX - text.length;
  const tooLong = remaining < 0;
  const empty = text.trim().length === 0;

  async function handleSubmit(e) {
    e.preventDefault();
    if (empty || tooLong) return; 
    await onSubmit({ user, text: text.trim() });
    setText("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "grid",
        gap: 8,
        marginBottom: 16,
        maxWidth: 500
      }}
    >
      <input
        value={user}
        onChange={(e) => setUser(e.target.value)}
        placeholder="username"
        style={{ padding: 8, border: "1px solid #ccc", borderRadius: 8 }}
      />
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What’s happening?"
        rows={3}
        style={{
          padding: 8,
          border: "1px solid #ccc",
          borderRadius: 8,
          resize: "vertical"
        }}
      />
      {/* Character counter here */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span
          style={{
            fontSize: 12,
            color: tooLong ? "crimson" : "#666"
          }}
        >
          {remaining} characters left
        </span>
      </div>
      <button
        type="submit"
        disabled={empty || tooLong}
        style={{
          padding: "8px 12px",
          borderRadius: 8,
          border: "1px solid #222",
          cursor: empty || tooLong ? "not-allowed" : "pointer",
          background: empty || tooLong ? "#eee" : "white"
        }}
      >
        Cry
      </button>
    </form>
  );
}


