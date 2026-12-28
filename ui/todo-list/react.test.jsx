import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

beforeEach(() => localStorage.clear());

function add(text) {
  fireEvent.input(screen.getByLabelText("New todo"), { target: { value: text } });
  fireEvent.click(screen.getByRole("button", { name: "Add" }));
}

test("adds a todo with the Add button and clears the input", () => {
  render(<App />);
  add("Buy milk");
  expect(screen.getAllByRole("listitem")).toHaveLength(1);
  expect(screen.getByRole("checkbox", { name: "Buy milk" })).toBeTruthy();
  expect(screen.getByLabelText("New todo").value).toBe("");
});

test("Enter in the input adds a todo", () => {
  render(<App />);
  const input = screen.getByLabelText("New todo");
  fireEvent.input(input, { target: { value: "Walk the dog" } });
  fireEvent.keyDown(input, { key: "Enter" });
  expect(screen.getByRole("checkbox", { name: "Walk the dog" })).toBeTruthy();
});

test("ignores empty and whitespace-only input, and trims text", () => {
  render(<App />);
  add("");
  add("   ");
  expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  add("  Read  ");
  expect(screen.getByRole("checkbox", { name: "Read" })).toBeTruthy();
});

test("toggling one todo leaves the others alone and updates the count", () => {
  render(<App />);
  add("One");
  add("Two");
  expect(screen.getByText("2 items left")).toBeTruthy();
  fireEvent.click(screen.getByRole("checkbox", { name: "One" }));
  expect(screen.getByRole("checkbox", { name: "One" }).checked).toBe(true);
  expect(screen.getByRole("checkbox", { name: "Two" }).checked).toBe(false);
  expect(screen.getByText("1 item left")).toBeTruthy();
});

test("deletes a todo", () => {
  render(<App />);
  add("Keep");
  add("Drop");
  fireEvent.click(screen.getByRole("button", { name: "Delete Drop" }));
  expect(screen.queryByRole("checkbox", { name: "Drop" })).toBeNull();
  expect(screen.getByRole("checkbox", { name: "Keep" })).toBeTruthy();
});

test("filters show active and completed todos", () => {
  render(<App />);
  add("Done task");
  add("Open task");
  fireEvent.click(screen.getByRole("checkbox", { name: "Done task" }));
  fireEvent.click(screen.getByRole("button", { name: "Active" }));
  expect(screen.getByRole("button", { name: "Active" }).getAttribute("aria-pressed")).toBe("true");
  expect(screen.queryByRole("checkbox", { name: "Done task" })).toBeNull();
  expect(screen.getByRole("checkbox", { name: "Open task" })).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Completed" }));
  expect(screen.getByRole("checkbox", { name: "Done task" })).toBeTruthy();
  expect(screen.queryByRole("checkbox", { name: "Open task" })).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "All" }));
  expect(screen.getAllByRole("listitem")).toHaveLength(2);
});

test("renders todo text as text, not HTML", () => {
  render(<App />);
  add("<b>bold</b>");
  expect(screen.getByRole("checkbox", { name: "<b>bold</b>" })).toBeTruthy();
});

test("keeps todos across a reload", () => {
  const first = render(<App />);
  add("Persist me");
  fireEvent.click(screen.getByRole("checkbox", { name: "Persist me" }));
  first.unmount();
  render(<App />);
  expect(screen.getByRole("checkbox", { name: "Persist me" }).checked).toBe(true);
});
