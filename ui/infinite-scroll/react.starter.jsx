import { useState } from "react";

// Provided: resolves to { items, hasMore } after a short delay. Tests replace it.
window.fetchPosts ??= (page) =>
  new Promise((resolve) =>
    setTimeout(() => resolve({ items: Array.from({ length: 10 }, (_, i) => ({ id: (page - 1) * 10 + i + 1, title: `Post ${(page - 1) * 10 + i + 1}` })), hasMore: page < 5 }), 500)
  );

export default function App() {
  const [posts, setPosts] = useState([]);

  // TODO: load page 1, observe a sentinel to load more, Loading… / end / error + Retry

  return (
    <main style={{ fontFamily: "sans-serif", maxWidth: 420, margin: "24px auto" }}>
      <h1>Feed</h1>
      <ul>
        {posts.map((p) => (
          <li key={p.id}>{p.title}</li>
        ))}
      </ul>
    </main>
  );
}
