import { render, screen, fireEvent, waitFor, act } from "@testing-library/react";
import App from "./App";

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const input = () => screen.getByRole("combobox", { name: "Country" });
const type = (value) => fireEvent.input(input(), { target: { value } });
const key = (k) => fireEvent.keyDown(input(), { key: k });
const options = () => screen.queryAllByRole("option").map((o) => o.textContent.trim());
const resolvesTo = (names) => jest.fn(async (q) => names.filter((n) => n.toLowerCase().includes(q.toLowerCase())));

function setup(search) {
  window.searchCountries = search;
  render(<App />);
}

test("waits until typing stops, then searches once for the final text", async () => {
  const search = resolvesTo(["India", "Indonesia"]);
  await setup(search);
  type("i");
  await wait(80);
  type("in");
  await wait(80);
  type("ind");
  await wait(150);
  expect(search).toHaveBeenCalledTimes(0);
  await waitFor(() => expect(search).toHaveBeenCalledTimes(1));
  expect(search.mock.calls[0][0]).toBe("ind");
});

test("shows matches as options in an expanded listbox", async () => {
  await setup(resolvesTo(["India", "Indonesia", "Spain"]));
  type("ind");
  await waitFor(() => expect(options()).toEqual(["India", "Indonesia"]));
  expect(screen.getByRole("listbox")).toBeTruthy();
  expect(input().getAttribute("aria-expanded")).toBe("true");
});

test("shows Loading… while the search is pending, then No results", async () => {
  let resolve;
  await setup(jest.fn(() => new Promise((r) => (resolve = r))));
  type("zz");
  await waitFor(() => expect(screen.getByText("Loading…")).toBeTruthy());
  await act(async () => resolve([]));
  await waitFor(() => expect(screen.getByText("No results")).toBeTruthy());
  expect(screen.queryByText("Loading…")).toBeNull();
});

test("shows an error message when the search fails", async () => {
  await setup(jest.fn(() => Promise.reject(new Error("offline"))));
  type("in");
  await waitFor(() => expect(screen.getByText("Something went wrong")).toBeTruthy());
});

test("arrow keys move the highlight, wrapping, and Enter chooses", async () => {
  const search = resolvesTo(["India", "Indonesia", "Ireland"]);
  await setup(search);
  type("i");
  await waitFor(() => expect(options()).toHaveLength(3));
  key("ArrowDown");
  const india = screen.getByRole("option", { name: "India" });
  expect(india.getAttribute("aria-selected")).toBe("true");
  expect(input().getAttribute("aria-activedescendant")).toBe(india.id);
  key("ArrowDown");
  key("ArrowDown");
  key("ArrowDown"); // past the end: back to India
  expect(screen.getByRole("option", { name: "India" }).getAttribute("aria-selected")).toBe("true");
  key("ArrowUp"); // before the start: Ireland
  expect(screen.getByRole("option", { name: "Ireland" }).getAttribute("aria-selected")).toBe("true");
  key("Enter");
  expect(input().value).toBe("Ireland");
  expect(screen.queryByRole("listbox")).toBeNull();
  await wait(400);
  expect(search).toHaveBeenCalledTimes(1);
});

test("clicking an option chooses it without searching again", async () => {
  const search = resolvesTo(["Canada", "Chile", "China"]);
  await setup(search);
  type("ch");
  await waitFor(() => expect(options()).toEqual(["Chile", "China"]));
  fireEvent.click(screen.getByRole("option", { name: "China" }));
  expect(input().value).toBe("China");
  expect(screen.queryByRole("listbox")).toBeNull();
  await wait(400);
  expect(search).toHaveBeenCalledTimes(1);
});

test("Escape closes the list and clearing the input doesn't search", async () => {
  const search = resolvesTo(["India", "Indonesia"]);
  await setup(search);
  type("in");
  await waitFor(() => expect(options()).toHaveLength(2));
  key("Escape");
  expect(screen.queryByRole("listbox")).toBeNull();
  type("");
  await wait(400);
  expect(search).toHaveBeenCalledTimes(1);
});

test("a slow response for an older query never replaces newer results", async () => {
  const pending = {};
  const search = jest.fn((q) => new Promise((r) => (pending[q] = r)));
  await setup(search);
  type("in");
  await waitFor(() => expect(search).toHaveBeenCalledTimes(1));
  type("ind");
  await waitFor(() => expect(search).toHaveBeenCalledTimes(2));
  await act(async () => pending.ind(["India", "Indonesia"]));
  await waitFor(() => expect(options()).toEqual(["India", "Indonesia"]));
  await act(async () => pending.in(["India", "Indonesia", "Ireland", "Spain"]));
  await wait(50);
  expect(options()).toEqual(["India", "Indonesia"]);
});
