import { useState } from "react";

const TREE = [
  { name: "README.md" },
  {
    name: "src",
    children: [
      { name: "index.js" },
      { name: "App.jsx" },
      {
        name: "components",
        children: [{ name: "Modal.jsx" }, { name: "Button.jsx" }, { name: "forms", children: [{ name: "Input.jsx" }] }],
      },
      { name: "utils", children: [] },
    ],
  },
  { name: "package.json" },
  { name: "public", children: [{ name: "index.html" }, { name: "favicon.svg" }] },
];

const isFolder = (node) => Array.isArray(node.children);
const sorted = (nodes) =>
  [...nodes].sort((a, b) => Number(isFolder(b)) - Number(isFolder(a)) || a.name.localeCompare(b.name, undefined, { sensitivity: "base" }));

function allFolderPaths(nodes, parent = "") {
  return nodes.filter(isFolder).flatMap((n) => {
    const path = parent + n.name;
    return [path, ...allFolderPaths(n.children, path + "/")];
  });
}

const buttonStyle = { border: 0, background: "none", font: "inherit", padding: "2px 4px", cursor: "pointer", textAlign: "left" };

function Tree({ nodes, parent, expanded, toggle, selected, select }) {
  return (
    <ul style={{ listStyle: "none", paddingLeft: parent ? 16 : 0, margin: 0 }}>
      {sorted(nodes).map((node) => {
        const path = parent + node.name;
        if (!isFolder(node)) {
          return (
            <li key={path}>
              <button aria-current={selected === path ? "true" : undefined} onClick={() => select(path)} style={{ ...buttonStyle, background: selected === path ? "#e6f0ff" : "none" }}>
                <span aria-hidden="true">📄 </span>
                {node.name}
              </button>
            </li>
          );
        }
        const open = expanded.has(path);
        return (
          <li key={path}>
            <button aria-expanded={open} onClick={() => toggle(path)} style={buttonStyle}>
              <span aria-hidden="true">{open ? "▾ 📂 " : "▸ 📁 "}</span>
              {node.name}
            </button>
            {open && <Tree nodes={node.children} parent={path + "/"} expanded={expanded} toggle={toggle} selected={selected} select={select} />}
          </li>
        );
      })}
    </ul>
  );
}

export default function App() {
  const [expanded, setExpanded] = useState(() => new Set());
  const [selected, setSelected] = useState(null);

  function toggle(path) {
    setExpanded((prev) => {
      const next = new Set(prev);
      next.has(path) ? next.delete(path) : next.add(path);
      return next;
    });
  }

  return (
    <main style={{ fontFamily: "sans-serif", margin: 24 }}>
      <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
        <button onClick={() => setExpanded(new Set(allFolderPaths(TREE)))}>Expand all</button>
        <button onClick={() => setExpanded(new Set())}>Collapse all</button>
      </div>
      <nav aria-label="Files">
        <Tree nodes={TREE} parent="" expanded={expanded} toggle={toggle} selected={selected} select={setSelected} />
      </nav>
      <p>{selected ? `Selected: ${selected}` : "No file selected"}</p>
    </main>
  );
}
