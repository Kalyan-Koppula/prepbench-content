import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

const tab = (name) => screen.getByRole("tab", { name });

test("renders three tabs in a tablist with Overview selected", () => {
  render(<App />);
  expect(screen.getByRole("tablist")).toBeTruthy();
  expect(screen.getAllByRole("tab").map((t) => t.textContent)).toEqual(["Overview", "Specs", "Reviews"]);
  expect(tab("Overview").getAttribute("aria-selected")).toBe("true");
  expect(tab("Specs").getAttribute("aria-selected")).toBe("false");
});

test("shows only the selected panel, labelled by its tab", () => {
  render(<App />);
  const panels = screen.getAllByRole("tabpanel");
  expect(panels).toHaveLength(1);
  expect(screen.getByRole("tabpanel", { name: "Overview" }).textContent).toContain("A lightweight daypack");
});

test("clicking a tab selects it and swaps the panel", () => {
  render(<App />);
  fireEvent.click(tab("Specs"));
  expect(tab("Specs").getAttribute("aria-selected")).toBe("true");
  expect(tab("Overview").getAttribute("aria-selected")).toBe("false");
  expect(screen.getAllByRole("tabpanel")).toHaveLength(1);
  expect(screen.getByRole("tabpanel", { name: "Specs" }).textContent).toContain("20 litres");
});

test("only the selected tab is in the tab order", () => {
  render(<App />);
  fireEvent.click(tab("Reviews"));
  expect(tab("Reviews").tabIndex).toBe(0);
  expect(tab("Overview").tabIndex).toBe(-1);
  expect(tab("Specs").tabIndex).toBe(-1);
});

test("ArrowRight and ArrowLeft move selection and focus, wrapping at the ends", () => {
  render(<App />);
  tab("Overview").focus();
  fireEvent.keyDown(tab("Overview"), { key: "ArrowRight" });
  expect(tab("Specs").getAttribute("aria-selected")).toBe("true");
  expect(document.activeElement).toBe(tab("Specs"));
  fireEvent.keyDown(tab("Specs"), { key: "ArrowLeft" });
  fireEvent.keyDown(tab("Overview"), { key: "ArrowLeft" });
  expect(tab("Reviews").getAttribute("aria-selected")).toBe("true");
  expect(document.activeElement).toBe(tab("Reviews"));
  fireEvent.keyDown(tab("Reviews"), { key: "ArrowRight" });
  expect(tab("Overview").getAttribute("aria-selected")).toBe("true");
});

test("Home and End jump to the first and last tab", () => {
  render(<App />);
  tab("Overview").focus();
  fireEvent.keyDown(tab("Overview"), { key: "End" });
  expect(tab("Reviews").getAttribute("aria-selected")).toBe("true");
  expect(document.activeElement).toBe(tab("Reviews"));
  fireEvent.keyDown(tab("Reviews"), { key: "Home" });
  expect(tab("Overview").getAttribute("aria-selected")).toBe("true");
  expect(screen.getByRole("tabpanel", { name: "Overview" })).toBeTruthy();
});
