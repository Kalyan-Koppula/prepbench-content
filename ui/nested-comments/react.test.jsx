import { render, screen, fireEvent, within } from "@testing-library/react";
import App from "./App";

const comment = (text) => screen.getByText(text).closest("article");
const thread = (text) => comment(text).closest("li");
const inComment = (text, name) => within(comment(text)).getByRole("button", { name });
const reply = (text, author, body) => {
  fireEvent.click(inComment(text, "Reply"));
  fireEvent.input(screen.getByLabelText(`Reply to ${author}`), { target: { value: body } });
  fireEvent.click(screen.getByRole("button", { name: "Post reply" }));
};

test("renders the flat list as a tree", () => {
  render(<App />);
  expect(thread("Has anyone tried the new build?").contains(comment("Nice, what machine are you on?"))).toBe(true);
  expect(thread("Yes, startup is much faster.").contains(comment("Nice, what machine are you on?"))).toBe(true);
  expect(thread("It crashes on my laptop.").contains(comment("Nice, what machine are you on?"))).toBe(false);
  expect(thread("The docs link on the homepage is broken.").contains(comment("It crashes on my laptop."))).toBe(false);
  expect(within(comment("It crashes on my laptop.")).getByText("Ana")).toBeTruthy();
});

test("replying adds the reply under its parent and closes the box", () => {
  render(<App />);
  reply("It crashes on my laptop.", "Ana", "Which OS?");
  expect(thread("It crashes on my laptop.").contains(comment("Which OS?"))).toBe(true);
  expect(within(comment("Which OS?")).getByText("You")).toBeTruthy();
  expect(screen.queryByLabelText("Reply to Ana")).toBeNull();
});

test("blank replies are ignored and Cancel closes the box", () => {
  render(<App />);
  fireEvent.click(inComment("It crashes on my laptop.", "Reply"));
  fireEvent.input(screen.getByLabelText("Reply to Ana"), { target: { value: "   " } });
  fireEvent.click(screen.getByRole("button", { name: "Post reply" }));
  expect(screen.getAllByRole("article")).toHaveLength(5);
  fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
  expect(screen.queryByLabelText("Reply to Ana")).toBeNull();
});

test("replies can be hidden and shown, with a count of every reply below", () => {
  render(<App />);
  expect(inComment("Yes, startup is much faster.", "Hide 1 reply")).toBeTruthy();
  fireEvent.click(inComment("Has anyone tried the new build?", "Hide 3 replies"));
  expect(screen.queryByText("It crashes on my laptop.")).toBeNull();
  expect(screen.queryByText("Nice, what machine are you on?")).toBeNull();
  fireEvent.click(inComment("Has anyone tried the new build?", "Show 3 replies"));
  expect(screen.getByText("Nice, what machine are you on?")).toBeTruthy();
});

test("a new reply updates every ancestor's count and reopens a collapsed parent", () => {
  render(<App />);
  fireEvent.click(inComment("Yes, startup is much faster.", "Hide 1 reply"));
  reply("Yes, startup is much faster.", "Leo", "Same here");
  expect(screen.getByText("Same here")).toBeTruthy();
  expect(inComment("Yes, startup is much faster.", "Hide 2 replies")).toBeTruthy();
  expect(inComment("Has anyone tried the new build?", "Hide 4 replies")).toBeTruthy();
});

test("delete removes a leaf, and leaves a placeholder for a comment with replies", () => {
  render(<App />);
  fireEvent.click(inComment("The docs link on the homepage is broken.", "Delete"));
  expect(screen.queryByText("The docs link on the homepage is broken.")).toBeNull();
  fireEvent.click(inComment("Yes, startup is much faster.", "Delete"));
  expect(screen.queryByText("Yes, startup is much faster.")).toBeNull();
  expect(screen.getByText("[deleted]")).toBeTruthy();
  expect(screen.getByText("Nice, what machine are you on?")).toBeTruthy();
  expect(within(comment("[deleted]")).queryByRole("button", { name: "Reply" })).toBeNull();
});

test("deleting the last reply under a placeholder removes the placeholder", () => {
  render(<App />);
  fireEvent.click(inComment("Yes, startup is much faster.", "Delete"));
  fireEvent.click(inComment("Nice, what machine are you on?", "Delete"));
  expect(screen.queryByText("[deleted]")).toBeNull();
  expect(inComment("Has anyone tried the new build?", "Hide 1 reply")).toBeTruthy();
});

test("posts a new top-level comment, shown as text", () => {
  render(<App />);
  fireEvent.input(screen.getByLabelText("New comment"), { target: { value: "<b>Ship it</b>" } });
  fireEvent.click(screen.getByRole("button", { name: "Post comment" }));
  const added = comment("<b>Ship it</b>");
  expect(thread("Has anyone tried the new build?").contains(added)).toBe(false);
  expect(screen.getAllByRole("article").at(-1)).toBe(added);
  expect(screen.getByLabelText("New comment").value).toBe("");
});
