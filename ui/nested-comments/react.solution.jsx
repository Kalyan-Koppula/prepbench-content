import { useMemo, useRef, useState } from "react";

const COMMENTS = [
  { id: 1, parentId: null, author: "Maya", text: "Has anyone tried the new build?" },
  { id: 2, parentId: 1, author: "Leo", text: "Yes, startup is much faster." },
  { id: 3, parentId: 2, author: "Maya", text: "Nice, what machine are you on?" },
  { id: 4, parentId: 1, author: "Ana", text: "It crashes on my laptop." },
  { id: 5, parentId: null, author: "Raj", text: "The docs link on the homepage is broken." },
];

const ME = "You";
const plural = (n) => `${n} ${n === 1 ? "reply" : "replies"}`;

// Remove a comment; a childless placeholder parent goes with it.
function removeComment(list, id) {
  const target = list.find((c) => c.id === id);
  if (list.some((c) => c.parentId === id)) return list.map((c) => (c.id === id ? { ...c, deleted: true } : c));
  const next = list.filter((c) => c.id !== id);
  const parent = next.find((c) => c.id === target.parentId);
  if (parent?.deleted && !next.some((c) => c.parentId === parent.id)) return removeComment(next, parent.id);
  return next;
}

function ReplyForm({ author, onPost, onCancel }) {
  const [text, setText] = useState("");
  return (
    <div style={{ margin: "8px 0" }}>
      <textarea aria-label={`Reply to ${author}`} value={text} onChange={(e) => setText(e.target.value)} rows={2} style={{ width: "100%" }} autoFocus />
      <button onClick={() => text.trim() && onPost(text.trim())}>Post reply</button> <button onClick={onCancel}>Cancel</button>
    </div>
  );
}

function Thread({ comment, replies, ctx }) {
  const kids = replies.get(comment.id) ?? [];
  const total = ctx.countBelow(comment.id);
  const hidden = ctx.collapsed.has(comment.id);
  return (
    <li style={{ marginTop: 8 }}>
      <article style={{ borderLeft: "2px solid #ddd", paddingLeft: 8 }}>
        {comment.deleted ? (
          <p style={{ color: "#888" }}>[deleted]</p>
        ) : (
          <>
            <strong>{comment.author}</strong>
            <p style={{ margin: "4px 0" }}>{comment.text}</p>
            <button onClick={() => ctx.setReplyingTo(comment.id)}>Reply</button> <button onClick={() => ctx.remove(comment.id)}>Delete</button>{" "}
          </>
        )}
        {total > 0 && <button onClick={() => ctx.toggle(comment.id)}>{hidden ? `Show ${plural(total)}` : `Hide ${plural(total)}`}</button>}
        {ctx.replyingTo === comment.id && <ReplyForm author={comment.author} onPost={(text) => ctx.reply(comment.id, text)} onCancel={() => ctx.setReplyingTo(null)} />}
      </article>
      {kids.length > 0 && !hidden && (
        <ul style={{ listStyle: "none", paddingLeft: 20 }}>
          {kids.map((k) => (
            <Thread key={k.id} comment={k} replies={replies} ctx={ctx} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function App() {
  const [comments, setComments] = useState(COMMENTS);
  const [collapsed, setCollapsed] = useState(() => new Set());
  const [replyingTo, setReplyingTo] = useState(null);
  const [draft, setDraft] = useState("");
  const nextId = useRef(Math.max(...COMMENTS.map((c) => c.id)) + 1);

  // parentId -> replies, in original order. Derived, never stored.
  const children = useMemo(() => {
    const map = new Map();
    for (const c of comments) map.set(c.parentId, [...(map.get(c.parentId) ?? []), c]);
    return map;
  }, [comments]);

  function countBelow(id) {
    return (children.get(id) ?? []).reduce((n, c) => n + 1 + countBelow(c.id), 0);
  }

  function add(parentId, text) {
    setComments((list) => [...list, { id: nextId.current++, parentId, author: ME, text }]);
  }

  const ctx = {
    collapsed,
    replyingTo,
    setReplyingTo,
    countBelow,
    toggle: (id) =>
      setCollapsed((prev) => {
        const next = new Set(prev);
        next.has(id) ? next.delete(id) : next.add(id);
        return next;
      }),
    reply(id, text) {
      add(id, text);
      setReplyingTo(null);
      setCollapsed((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    },
    remove: (id) => setComments((list) => removeComment(list, id)),
  };

  return (
    <main style={{ fontFamily: "sans-serif", maxWidth: 560, margin: "24px auto" }}>
      <h1>Discussion</h1>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {(children.get(null) ?? []).map((c) => (
          <Thread key={c.id} comment={c} replies={children} ctx={ctx} />
        ))}
      </ul>
      <textarea aria-label="New comment" value={draft} onChange={(e) => setDraft(e.target.value)} rows={3} style={{ width: "100%", marginTop: 16 }} />
      <button
        onClick={() => {
          if (!draft.trim()) return;
          add(null, draft.trim());
          setDraft("");
        }}
      >
        Post comment
      </button>
    </main>
  );
}
