import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import App from "./App";

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const bar = () => screen.getByRole("progressbar", { name: "Upload progress" });
const value = () => Number(bar().getAttribute("aria-valuenow"));
const set = (v) => fireEvent.input(screen.getByLabelText("Set progress"), { target: { value: v } });

test("starts at 0 with the full ARIA range", () => {
  render(<App />);
  expect(value()).toBe(0);
  expect(bar().getAttribute("aria-valuemin")).toBe("0");
  expect(bar().getAttribute("aria-valuemax")).toBe("100");
  expect(screen.getByText("0%")).toBeTruthy();
});

test("Set progress updates the bar and the text", () => {
  render(<App />);
  set("45");
  expect(value()).toBe(45);
  expect(screen.getByText("45%")).toBeTruthy();
});

test("clamps to 0..100 and shows Upload complete at 100", () => {
  render(<App />);
  set("150");
  expect(value()).toBe(100);
  expect(screen.getByText("Upload complete")).toBeTruthy();
  set("-20");
  expect(value()).toBe(0);
  set("abc");
  expect(value()).toBe(0);
});

test("Start upload fills the bar over time, then stops at 100", async () => {
  render(<App />);
  set("70");
  fireEvent.click(screen.getByRole("button", { name: "Start upload" }));
  expect(screen.getByRole("button", { name: "Start upload" }).disabled).toBe(true);
  await wait(350);
  expect(value() >= 10 && value() <= 60).toBe(true);
  await waitFor(() => expect(value()).toBe(100), { timeout: 2000 });
  expect(screen.getByText("Upload complete")).toBeTruthy();
  await waitFor(() => expect(screen.getByRole("button", { name: "Start upload" }).disabled).toBe(false));
});

test("Cancel stops the upload and resets to 0", async () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Start upload" }));
  await wait(250);
  fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
  expect(value()).toBe(0);
  await wait(250);
  expect(value()).toBe(0);
  expect(screen.getByRole("button", { name: "Start upload" }).disabled).toBe(false);
});
