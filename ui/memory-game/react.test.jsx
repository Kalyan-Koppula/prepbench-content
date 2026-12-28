import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

const DECK = ["A", "B", "C", "D", "E", "F", "A", "B", "C", "D", "E", "F"];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const card = (n) => screen.getByRole("button", { name: `Card ${n}` });
const shown = (n) => card(n).textContent.trim();
const flip = (...ns) => ns.forEach((n) => fireEvent.click(card(n)));

function setup() {
  window.MEMORY_CARDS = DECK;
  render(<App />);
}

test("deals twelve face-down cards", async () => {
  await setup();
  for (let n = 1; n <= 12; n++) expect(shown(n)).toBe("");
  expect(screen.getByText("Moves: 0")).toBeTruthy();
});

test("a matching pair stays face up and can't be clicked again", async () => {
  await setup();
  flip(1, 7);
  expect(shown(1)).toBe("A");
  expect(shown(7)).toBe("A");
  expect(card(1).disabled).toBe(true);
  expect(card(7).disabled).toBe(true);
  expect(screen.getByText("Moves: 1")).toBeTruthy();
  await wait(800);
  expect(shown(1)).toBe("A");
});

test("a mismatched pair is shown, then turned back after the pause", async () => {
  await setup();
  flip(1, 2);
  expect(shown(1)).toBe("A");
  expect(shown(2)).toBe("B");
  expect(screen.getByText("Moves: 1")).toBeTruthy();
  await wait(900);
  expect(shown(1)).toBe("");
  expect(shown(2)).toBe("");
});

test("clicks during the pause are ignored", async () => {
  await setup();
  flip(1, 2, 3);
  expect(shown(3)).toBe("");
  await wait(900);
  flip(3);
  expect(shown(3)).toBe("C");
  expect(screen.getByText("Moves: 1")).toBeTruthy();
});

test("clicking the same card twice is not a pair", async () => {
  await setup();
  flip(4, 4);
  expect(shown(4)).toBe("D");
  expect(screen.getByText("Moves: 0")).toBeTruthy();
  flip(10);
  expect(shown(10)).toBe("D");
  expect(screen.getByText("Moves: 1")).toBeTruthy();
});

test("finding every pair wins, and Play again deals a fresh game", async () => {
  await setup();
  flip(1, 7, 2, 8, 3, 9, 4, 10, 5, 11, 6, 12);
  expect(screen.getByText("You won in 6 moves!")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Play again" }));
  expect(screen.getByText("Moves: 0")).toBeTruthy();
  expect(shown(1)).toBe("");
  expect(card(1).disabled).toBe(false);
  expect(screen.queryByText(/You won/)).toBeNull();
});
