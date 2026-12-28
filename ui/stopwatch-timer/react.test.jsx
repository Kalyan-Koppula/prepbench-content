import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

// Plain waits, not act(): the running interval queues a render every 25 ms,
// and act() keeps flushing until that queue is empty.
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const btn = (name) => screen.getByRole("button", { name });
function seconds() {
  const text = screen.getByRole("timer").textContent.trim();
  const m = text.match(/^(\d{2}):(\d{2})\.(\d{2})$/);
  if (!m) throw new Error(`timer shows "${text}", expected MM:SS.cc`);
  return Number(m[1]) * 60 + Number(m[2]) + Number(m[3]) / 100;
}

test("starts at 00:00.00 with Lap disabled", () => {
  render(<App />);
  expect(screen.getByRole("timer").textContent.trim()).toBe("00:00.00");
  expect(btn("Start")).toBeTruthy();
  expect(btn("Lap").disabled).toBe(true);
});

test("Start runs the clock and the button becomes Stop", async () => {
  render(<App />);
  fireEvent.click(btn("Start"));
  expect(btn("Stop")).toBeTruthy();
  await wait(300);
  const s = seconds();
  expect(s >= 0.2 && s < 1.5).toBe(true);
});

test("Stop freezes the display", async () => {
  render(<App />);
  fireEvent.click(btn("Start"));
  await wait(150);
  fireEvent.click(btn("Stop"));
  const frozen = screen.getByRole("timer").textContent;
  await wait(150);
  expect(screen.getByRole("timer").textContent).toBe(frozen);
  expect(btn("Start")).toBeTruthy();
});

test("starting again continues from where it stopped", async () => {
  render(<App />);
  fireEvent.click(btn("Start"));
  await wait(200);
  fireEvent.click(btn("Stop"));
  const first = seconds();
  fireEvent.click(btn("Start"));
  await wait(200);
  fireEvent.click(btn("Stop"));
  const total = seconds();
  expect(total - first >= 0.15).toBe(true);
  expect(total >= 0.35 && total < 2).toBe(true);
});

test("Lap records the current time in order", async () => {
  render(<App />);
  fireEvent.click(btn("Start"));
  await wait(100);
  fireEvent.click(btn("Lap"));
  await wait(100);
  fireEvent.click(btn("Lap"));
  const laps = screen.getAllByRole("listitem");
  expect(laps).toHaveLength(2);
  expect(laps[0].textContent).toContain("Lap 1");
  expect(laps[1].textContent).toContain("Lap 2");
});

test("Reset is disabled while running and clears time and laps", async () => {
  render(<App />);
  fireEvent.click(btn("Start"));
  expect(btn("Reset").disabled).toBe(true);
  await wait(100);
  fireEvent.click(btn("Lap"));
  fireEvent.click(btn("Stop"));
  fireEvent.click(btn("Reset"));
  expect(screen.getByRole("timer").textContent.trim()).toBe("00:00.00");
  expect(screen.queryAllByRole("listitem")).toHaveLength(0);
});
