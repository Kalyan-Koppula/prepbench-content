import { render, screen, fireEvent, waitFor, act } from "@testing-library/react";
import App from "./App";

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const titles = () => screen.queryAllByRole("listitem").map((li) => li.textContent.trim());
const page = (n) => Array.from({ length: 10 }, (_, i) => ({ id: (n - 1) * 10 + i + 1, title: `Post ${(n - 1) * 10 + i + 1}` }));

// A fake IntersectionObserver: records observed elements; scrollToEnd()
// reports every observed element as visible.
function fakeObserver(win) {
  const observers = [];
  // In the browser test runner, `window` and the global the component sees can differ: set both.
  win.IntersectionObserver = globalThis.IntersectionObserver = class {
    constructor(callback) {
      this.callback = callback;
      this.targets = new Set();
      observers.push(this);
    }
    observe(el) {
      this.targets.add(el);
    }
    unobserve(el) {
      this.targets.delete(el);
    }
    disconnect() {
      this.targets.clear();
    }
    takeRecords() {
      return [];
    }
  };
  return {
    scrollToEnd() {
      for (const o of observers) if (o.targets.size) o.callback([...o.targets].map((target) => ({ target, isIntersecting: true, intersectionRatio: 1 })), o);
    },
  };
}

let io;
function setup(fetchPosts) {
  io = fakeObserver(window);
  window.fetchPosts = fetchPosts;
  render(<App />);
}
const scrollToEnd = () => act(async () => io.scrollToEnd());

test("loads the first page on open", async () => {
  const fetchPosts = jest.fn(async (n) => ({ items: page(n), hasMore: true }));
  await setup(fetchPosts);
  await waitFor(() => expect(titles()).toHaveLength(10));
  expect(titles()[0]).toBe("Post 1");
  expect(fetchPosts.mock.calls[0][0]).toBe(1);
});

test("reaching the bottom appends the next page", async () => {
  const fetchPosts = jest.fn(async (n) => ({ items: page(n), hasMore: true }));
  await setup(fetchPosts);
  await waitFor(() => expect(titles()).toHaveLength(10));
  await scrollToEnd();
  await waitFor(() => expect(titles()).toHaveLength(20));
  expect(titles()[19]).toBe("Post 20");
  expect(fetchPosts.mock.calls.map((c) => c[0])).toEqual([1, 2]);
});

test("shows Loading… while a page loads", async () => {
  let resolve;
  await setup(jest.fn(() => new Promise((r) => (resolve = r))));
  await waitFor(() => expect(screen.getByText("Loading…")).toBeTruthy());
  await act(async () => resolve({ items: page(1), hasMore: true }));
  await waitFor(() => expect(titles()).toHaveLength(10));
  expect(screen.queryByText("Loading…")).toBeNull();
});

test("never requests the same page twice while it's loading", async () => {
  const pending = [];
  const fetchPosts = jest.fn((n) => (n === 1 ? Promise.resolve({ items: page(1), hasMore: true }) : new Promise((r) => pending.push(r))));
  await setup(fetchPosts);
  await waitFor(() => expect(titles()).toHaveLength(10));
  await scrollToEnd();
  await scrollToEnd();
  await scrollToEnd();
  await wait(50);
  expect(fetchPosts).toHaveBeenCalledTimes(2);
  await act(async () => pending[0]({ items: page(2), hasMore: true }));
  await waitFor(() => expect(titles()).toHaveLength(20));
});

test("stops at the end of the feed", async () => {
  const fetchPosts = jest.fn(async (n) => ({ items: page(n), hasMore: n < 2 }));
  await setup(fetchPosts);
  await waitFor(() => expect(titles()).toHaveLength(10));
  await scrollToEnd();
  await waitFor(() => expect(screen.getByText("You've reached the end")).toBeTruthy());
  await scrollToEnd();
  await wait(50);
  expect(fetchPosts).toHaveBeenCalledTimes(2);
  expect(titles()).toHaveLength(20);
});

test("shows an error with Retry, which loads the same page again", async () => {
  let failNext = true;
  const fetchPosts = jest.fn(async (n) => {
    if (n === 2 && failNext) {
      failNext = false;
      throw new Error("offline");
    }
    return { items: page(n), hasMore: true };
  });
  await setup(fetchPosts);
  await waitFor(() => expect(titles()).toHaveLength(10));
  await scrollToEnd();
  await waitFor(() => expect(screen.getByText("Couldn't load posts")).toBeTruthy());
  fireEvent.click(screen.getByRole("button", { name: "Retry" }));
  await waitFor(() => expect(titles()).toHaveLength(20));
  expect(fetchPosts.mock.calls.map((c) => c[0])).toEqual([1, 2, 2]);
  expect(screen.queryByText("Couldn't load posts")).toBeNull();
});
