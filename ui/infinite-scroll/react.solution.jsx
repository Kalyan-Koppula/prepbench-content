import { useEffect, useRef, useState } from "react";

// Provided: resolves to { items, hasMore } after a short delay. Tests replace it.
window.fetchPosts ??= (page) =>
  new Promise((resolve) =>
    setTimeout(() => resolve({ items: Array.from({ length: 10 }, (_, i) => ({ id: (page - 1) * 10 + i + 1, title: `Post ${(page - 1) * 10 + i + 1}` })), hasMore: page < 5 }), 500)
  );

export default function App() {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState("idle"); // idle | loading | error | done
  // Read by the observer callback, so it lives in a ref rather than state.
  const cursor = useRef({ page: 0, loading: false, hasMore: true });
  const sentinel = useRef(null);

  async function loadNext() {
    const c = cursor.current;
    if (c.loading || !c.hasMore) return;
    c.loading = true;
    setStatus("loading");
    try {
      const { items, hasMore } = await window.fetchPosts(c.page + 1);
      c.page += 1;
      c.hasMore = hasMore;
      setPosts((prev) => [...prev, ...items]);
      setStatus(hasMore ? "idle" : "done");
    } catch {
      setStatus("error");
    } finally {
      c.loading = false;
    }
  }
  const loadRef = useRef(loadNext);
  loadRef.current = loadNext;

  useEffect(() => {
    loadRef.current();
  }, []);

  // Re-observe after every page: a fresh observer reports straight away if the
  // sentinel is still on screen (a short first page), so loading continues.
  const done = status === "done";
  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) loadRef.current();
    }, { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, [done, posts.length]);

  return (
    <main style={{ fontFamily: "sans-serif", maxWidth: 420, margin: "24px auto" }}>
      <h1>Feed</h1>
      <ul style={{ padding: 0, listStyle: "none" }}>
        {posts.map((p) => (
          <li key={p.id} style={{ padding: "24px 12px", borderBottom: "1px solid #eee" }}>
            {p.title}
          </li>
        ))}
      </ul>
      {!done && <div ref={sentinel} style={{ height: 1 }} />}
      <div role="status" style={{ padding: 12, textAlign: "center", color: "#666" }}>
        {status === "loading" && "Loading…"}
        {status === "done" && "You've reached the end"}
        {status === "error" && "Couldn't load posts"}
      </div>
      {status === "error" && <button onClick={loadNext}>Retry</button>}
    </main>
  );
}
