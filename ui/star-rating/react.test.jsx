import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

const star = (n) => screen.getByRole("radio", { name: `${n} ${n === 1 ? "star" : "stars"}` });

test("renders five labelled radios in a group, with no rating", () => {
  render(<App />);
  expect(screen.getByRole("group", { name: "Rate this product" })).toBeTruthy();
  expect(screen.getAllByRole("radio")).toHaveLength(5);
  expect(star(1)).toBeTruthy();
  expect(star(5)).toBeTruthy();
  expect(screen.getByText("No rating yet")).toBeTruthy();
});

test("clicking a star commits the rating", () => {
  render(<App />);
  fireEvent.click(star(3));
  expect(star(3).checked).toBe(true);
  expect(screen.getByText("Good (3 of 5)")).toBeTruthy();
  fireEvent.click(star(5));
  expect(star(3).checked).toBe(false);
  expect(screen.getByText("Excellent (5 of 5)")).toBeTruthy();
});

test("hovering previews a rating without committing it", () => {
  render(<App />);
  fireEvent.click(star(2));
  fireEvent.mouseOver(star(4));
  expect(screen.getByText("Very good (4 of 5)")).toBeTruthy();
  expect(star(2).checked).toBe(true);
  expect(star(4).checked).toBe(false);
});

test("leaving the group restores the committed rating", () => {
  render(<App />);
  fireEvent.click(star(1));
  fireEvent.mouseOver(star(5));
  fireEvent.mouseOut(screen.getByRole("group", { name: "Rate this product" }));
  expect(screen.getByText("Poor (1 of 5)")).toBeTruthy();
});

test("hover then leave with no rating goes back to the empty state", () => {
  render(<App />);
  fireEvent.mouseOver(star(3));
  expect(screen.getByText("Good (3 of 5)")).toBeTruthy();
  fireEvent.mouseOut(screen.getByRole("group", { name: "Rate this product" }));
  expect(screen.getByText("No rating yet")).toBeTruthy();
});

test("Clear rating removes the rating", () => {
  render(<App />);
  fireEvent.click(star(4));
  fireEvent.click(screen.getByRole("button", { name: "Clear rating" }));
  expect(screen.getByText("No rating yet")).toBeTruthy();
  expect(screen.getAllByRole("radio").some((r) => r.checked)).toBe(false);
});
