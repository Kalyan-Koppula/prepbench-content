import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

const cell = (r, c) => screen.getByRole("button", { name: `Row ${r}, column ${c}` });
const play = (...moves) => moves.forEach(([r, c]) => fireEvent.click(cell(r, c)));
const text = (r, c) => cell(r, c).textContent.trim();

test("starts with nine empty cells and X to move", () => {
  render(<App />);
  for (let r = 1; r <= 3; r++) for (let c = 1; c <= 3; c++) expect(text(r, c)).toBe("");
  expect(screen.getByText("Next player: X")).toBeTruthy();
});

test("players alternate, starting with X", () => {
  render(<App />);
  play([1, 1]);
  expect(text(1, 1)).toBe("X");
  expect(screen.getByText("Next player: O")).toBeTruthy();
  play([2, 2]);
  expect(text(2, 2)).toBe("O");
  expect(screen.getByText("Next player: X")).toBeTruthy();
});

test("clicking a taken cell changes nothing and keeps the turn", () => {
  render(<App />);
  play([1, 1], [1, 1]);
  expect(text(1, 1)).toBe("X");
  expect(screen.getByText("Next player: O")).toBeTruthy();
});

test("detects a row win and then ignores clicks", () => {
  render(<App />);
  play([1, 1], [2, 1], [1, 2], [2, 2], [1, 3]);
  expect(screen.getByText("Winner: X")).toBeTruthy();
  play([3, 3]);
  expect(text(3, 3)).toBe("");
});

test("detects a diagonal win for O", () => {
  render(<App />);
  play([1, 2], [1, 3], [1, 1], [2, 2], [3, 3], [3, 1]);
  expect(screen.getByText("Winner: O")).toBeTruthy();
});

test("a full board with no line is a draw", () => {
  render(<App />);
  // X O X / X O O / O X X
  play([1, 1], [1, 2], [1, 3], [2, 2], [2, 1], [2, 3], [3, 2], [3, 1], [3, 3]);
  expect(screen.getByText("Draw")).toBeTruthy();
});

test("a win on the last move is a win, not a draw", () => {
  render(<App />);
  // X O O / O O X / X X X: the ninth move completes the bottom row.
  play([1, 1], [1, 2], [2, 3], [1, 3], [3, 1], [2, 1], [3, 2], [2, 2], [3, 3]);
  expect(screen.getByText("Winner: X")).toBeTruthy();
});

test("Restart clears the board and gives X the first move", () => {
  render(<App />);
  play([1, 1], [2, 2]);
  fireEvent.click(screen.getByRole("button", { name: "Restart" }));
  expect(text(1, 1)).toBe("");
  expect(text(2, 2)).toBe("");
  expect(screen.getByText("Next player: X")).toBeTruthy();
});
