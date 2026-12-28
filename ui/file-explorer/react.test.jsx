import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

const CONTROLS = ["Expand all", "Collapse all"];
const visible = () =>
  screen
    .getAllByRole("button")
    .map((b) => b.textContent.replace(/[^\w.\- ]/g, "").trim())
    .filter((name) => !CONTROLS.includes(name));
const item = (name) => screen.getByRole("button", { name });
const click = (...names) => names.forEach((n) => fireEvent.click(item(n)));

test("shows the top level with folders first, each group sorted ignoring case", () => {
  render(<App />);
  expect(visible()).toEqual(["public", "src", "package.json", "README.md"]);
});

test("folders start collapsed and open on click, sorted inside", () => {
  render(<App />);
  expect(item("src").getAttribute("aria-expanded")).toBe("false");
  expect(screen.queryByRole("button", { name: "components" })).toBeNull();
  click("src");
  expect(item("src").getAttribute("aria-expanded")).toBe("true");
  expect(visible()).toEqual(["public", "src", "components", "utils", "App.jsx", "index.js", "package.json", "README.md"]);
});

test("nested folders open, and an empty folder opens to nothing", () => {
  render(<App />);
  click("src", "components", "forms");
  expect(item("Input.jsx")).toBeTruthy();
  const before = visible().length;
  click("utils");
  expect(item("utils").getAttribute("aria-expanded")).toBe("true");
  expect(visible()).toHaveLength(before);
});

test("collapsing a folder hides its contents and remembers open sub-folders", () => {
  render(<App />);
  click("src", "components");
  click("src");
  expect(screen.queryByRole("button", { name: "components" })).toBeNull();
  expect(screen.queryByRole("button", { name: "Button.jsx" })).toBeNull();
  click("src");
  expect(item("components").getAttribute("aria-expanded")).toBe("true");
  expect(item("Button.jsx")).toBeTruthy();
});

test("clicking a file selects it by its full path", () => {
  render(<App />);
  click("src", "components", "Button.jsx");
  expect(item("Button.jsx").getAttribute("aria-current")).toBe("true");
  expect(screen.getByText("Selected: src/components/Button.jsx")).toBeTruthy();
  click("public", "index.html");
  expect(screen.getByText("Selected: public/index.html")).toBeTruthy();
  expect(item("Button.jsx").getAttribute("aria-current")).not.toBe("true");
});

test("Expand all opens every level and Collapse all closes them", () => {
  render(<App />);
  click("Expand all");
  expect(item("Input.jsx")).toBeTruthy();
  expect(item("favicon.svg")).toBeTruthy();
  click("Collapse all");
  expect(visible()).toEqual(["public", "src", "package.json", "README.md"]);
});
