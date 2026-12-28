import { render, screen, fireEvent, within } from "@testing-library/react";
import App from "./App";

const names = () =>
  screen
    .getAllByRole("row")
    .map((row) => within(row).queryAllByRole("cell"))
    .filter((cells) => cells.length === 3)
    .map((cells) => cells[0].textContent.trim());
const sortBy = (col) => fireEvent.click(screen.getByRole("button", { name: new RegExp(`^${col}`) }));
const header = (col) => screen.getByRole("columnheader", { name: new RegExp(`^${col}`) });
const filter = (text) => fireEvent.input(screen.getByLabelText("Filter"), { target: { value: text } });
const btn = (name) => screen.getByRole("button", { name });

test("shows the first five rows in the original order", () => {
  render(<App />);
  expect(names()).toEqual(["Asha Rao", "Ben Ortiz", "Chen Wei", "Divya Nair", "Elif Kaya"]);
  expect(screen.getByText("Page 1 of 3")).toBeTruthy();
  expect(btn("Previous").disabled).toBe(true);
});

test("Next and Previous move between pages and stop at the ends", () => {
  render(<App />);
  fireEvent.click(btn("Next"));
  expect(names()[0]).toBe("Farah Haddad");
  fireEvent.click(btn("Next"));
  expect(names()).toEqual(["Kofi Mensah", "Lena Fischer"]);
  expect(screen.getByText("Page 3 of 3")).toBeTruthy();
  expect(btn("Next").disabled).toBe(true);
  fireEvent.click(btn("Previous"));
  expect(screen.getByText("Page 2 of 3")).toBeTruthy();
});

test("a column cycles ascending, descending, then back to the original order", () => {
  render(<App />);
  sortBy("Salary");
  expect(names()[0]).toBe("Hana Sato");
  expect(header("Salary").getAttribute("aria-sort")).toBe("ascending");
  sortBy("Salary");
  expect(names()[0]).toBe("Chen Wei");
  expect(header("Salary").getAttribute("aria-sort")).toBe("descending");
  sortBy("Salary");
  expect(names()[0]).toBe("Asha Rao");
  expect(["none", null]).toContain(header("Salary").getAttribute("aria-sort"));
});

test("sorting by text is alphabetical and keeps ties in their original order", () => {
  render(<App />);
  sortBy("Department");
  expect(names().slice(0, 3)).toEqual(["Ben Ortiz", "Goran Petrov", "Lena Fischer"]);
  sortBy("Name");
  sortBy("Name");
  expect(names()[0]).toBe("Lena Fischer");
  expect(["none", null]).toContain(header("Department").getAttribute("aria-sort"));
});

test("sorting returns to page 1", () => {
  render(<App />);
  fireEvent.click(btn("Next"));
  sortBy("Name");
  expect(screen.getByText("Page 1 of 3")).toBeTruthy();
  expect(names()[0]).toBe("Asha Rao");
});

test("the filter matches name or department, ignoring case, and returns to page 1", () => {
  render(<App />);
  fireEvent.click(btn("Next"));
  filter("DESIGN");
  expect(names()).toEqual(["Ben Ortiz", "Goran Petrov", "Lena Fischer"]);
  expect(screen.getByText("Page 1 of 1")).toBeTruthy();
  filter("kim");
  expect(names()).toEqual(["Jade Kim"]);
});

test("filter and sort combine", () => {
  render(<App />);
  filter("sales");
  sortBy("Salary");
  sortBy("Salary");
  expect(names()).toEqual(["Kofi Mensah", "Elif Kaya", "Hana Sato"]);
});

test("shows an empty state when nothing matches", () => {
  render(<App />);
  filter("zzz");
  expect(names()).toEqual([]);
  expect(screen.getByText("No matching employees")).toBeTruthy();
  expect(screen.getByText("Page 1 of 1")).toBeTruthy();
  expect(btn("Next").disabled).toBe(true);
});
