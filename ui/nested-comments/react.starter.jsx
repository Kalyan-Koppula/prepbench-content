import { useState } from "react";

const COMMENTS = [
  { id: 1, parentId: null, author: "Maya", text: "Has anyone tried the new build?" },
  { id: 2, parentId: 1, author: "Leo", text: "Yes, startup is much faster." },
  { id: 3, parentId: 2, author: "Maya", text: "Nice, what machine are you on?" },
  { id: 4, parentId: 1, author: "Ana", text: "It crashes on my laptop." },
  { id: 5, parentId: null, author: "Raj", text: "The docs link on the homepage is broken." },
];

export default function App() {
  const [comments, setComments] = useState(COMMENTS);

  // TODO: build the tree from parentId, recursive rendering, Reply form,
  // Hide/Show N replies, Delete (placeholder when it has replies), New comment

  return (
    <main style={{ fontFamily: "sans-serif", maxWidth: 560, margin: "24px auto" }}>
      <ul>
        {comments.map((c) => (
          <li key={c.id}>
            <article>
              <strong>{c.author}</strong>
              <p>{c.text}</p>
            </article>
          </li>
        ))}
      </ul>
    </main>
  );
}
