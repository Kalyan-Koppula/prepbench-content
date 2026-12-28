import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

const box = (n) => screen.getByLabelText(`Digit ${n} of 6`);
const values = () => [1, 2, 3, 4, 5, 6].map((n) => box(n).value).join(",");
const type = (n, value) => fireEvent.input(box(n), { target: { value } });
const paste = (n, text) => fireEvent.paste(box(n), { clipboardData: { getData: () => text } });

test("renders six empty, labelled boxes", () => {
  render(<App />);
  expect(values()).toBe(",,,,,");
});

test("typing a digit fills the box and moves to the next", () => {
  render(<App />);
  box(1).focus();
  type(1, "4");
  expect(box(1).value).toBe("4");
  expect(document.activeElement).toBe(box(2));
});

test("ignores anything that isn't a digit", () => {
  render(<App />);
  box(1).focus();
  type(1, "a");
  expect(box(1).value).toBe("");
  expect(document.activeElement).toBe(box(1));
});

test("Backspace clears a filled box, or clears and moves back from an empty one", () => {
  render(<App />);
  box(1).focus();
  type(1, "1");
  type(2, "2");
  expect(document.activeElement).toBe(box(3));
  fireEvent.keyDown(box(3), { key: "Backspace" });
  expect(document.activeElement).toBe(box(2));
  expect(box(2).value).toBe("");
  type(2, "7");
  box(2).focus();
  fireEvent.keyDown(box(2), { key: "Backspace" });
  expect(box(2).value).toBe("");
  expect(document.activeElement).toBe(box(2));
  expect(box(1).value).toBe("1");
});

test("arrow keys move between boxes", () => {
  render(<App />);
  box(3).focus();
  fireEvent.keyDown(box(3), { key: "ArrowRight" });
  expect(document.activeElement).toBe(box(4));
  fireEvent.keyDown(box(4), { key: "ArrowLeft" });
  fireEvent.keyDown(box(3), { key: "ArrowLeft" });
  expect(document.activeElement).toBe(box(2));
});

test("pasting fills every box, ignores non-digits, and completes the code", () => {
  render(<App />);
  box(1).focus();
  paste(1, "12-34 56");
  expect(values()).toBe("1,2,3,4,5,6");
  expect(document.activeElement).toBe(box(6));
  expect(screen.getByText("Code entered: 123456")).toBeTruthy();
});

test("pasting into a later box fills from there and drops the overflow", () => {
  render(<App />);
  box(3).focus();
  paste(3, "987654");
  expect(values()).toBe(",,9,8,7,6");
  expect(screen.queryByText(/Code entered/)).toBeNull();
});

test("typing all six digits shows the code", () => {
  render(<App />);
  box(1).focus();
  "482913".split("").forEach((d, i) => type(i + 1, d));
  expect(screen.getByText("Code entered: 482913")).toBeTruthy();
});
