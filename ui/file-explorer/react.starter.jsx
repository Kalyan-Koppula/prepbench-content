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

export default function App() {
  // TODO: recursive tree, folders first + sorted, expand/collapse, select file, Expand all / Collapse all

  return (
    <main style={{ fontFamily: "sans-serif", margin: 24 }}>
      <ul>
        {TREE.map((node) => (
          <li key={node.name}>{node.name}</li>
        ))}
      </ul>
    </main>
  );
}
