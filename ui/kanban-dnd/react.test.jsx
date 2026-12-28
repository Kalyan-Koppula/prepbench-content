import { render, screen, fireEvent, within } from "@testing-library/react";
import App from "./App";

const column = (name) => screen.getByRole("region", { name });
const titleOf = (li) => {
  const copy = li.cloneNode(true);
  copy.querySelectorAll("button").forEach((b) => b.remove());
  return copy.textContent.trim();
};
const cards = (name) => within(column(name)).queryAllByRole("listitem").map(titleOf);
const card = (title) => screen.getByText(title).closest("li");
const move = (title, dir) => fireEvent.click(within(card(title)).getByRole("button", { name: `Move ${dir}` }));

function makeTransfer() {
  return {
    data: {},
    setData(type, value) {
      this.data[type] = value;
    },
    getData(type) {
      return this.data[type] ?? "";
    },
    effectAllowed: "all",
    dropEffect: "move",
  };
}
function drag(title, target, { drop = true } = {}) {
  const dataTransfer = makeTransfer();
  const source = card(title);
  fireEvent.dragStart(source, { dataTransfer });
  fireEvent.dragEnter(target, { dataTransfer });
  fireEvent.dragOver(target, { dataTransfer });
  if (drop) fireEvent.drop(target, { dataTransfer });
  fireEvent.dragEnd(source, { dataTransfer });
}
const listOf = (name) => within(column(name)).getByRole("list");

test("renders three columns with their cards, all draggable", () => {
  render(<App />);
  expect(cards("To do")).toEqual(["Write spec", "Design API"]);
  expect(cards("In progress")).toEqual(["Build login"]);
  expect(cards("Done")).toEqual(["Set up repo"]);
  expect(card("Write spec").getAttribute("draggable")).toBe("true");
});

test("dropping on a column's empty space moves the card to its end", () => {
  render(<App />);
  drag("Write spec", listOf("Done"));
  expect(cards("To do")).toEqual(["Design API"]);
  expect(cards("Done")).toEqual(["Set up repo", "Write spec"]);
});

test("dropping on a card inserts before it", () => {
  render(<App />);
  drag("Design API", card("Build login"));
  expect(cards("In progress")).toEqual(["Design API", "Build login"]);
});

test("dragging within a column reorders it", () => {
  render(<App />);
  fireEvent.input(screen.getByLabelText("New card"), { target: { value: "Write tests" } });
  fireEvent.click(screen.getByRole("button", { name: "Add card" }));
  drag("Write tests", card("Write spec"));
  expect(cards("To do")).toEqual(["Write tests", "Write spec", "Design API"]);
  drag("Write spec", card("Write spec"));
  expect(cards("To do")).toEqual(["Write tests", "Write spec", "Design API"]);
});

test("a drag that ends without a drop changes nothing", () => {
  render(<App />);
  drag("Write spec", listOf("Done"), { drop: false });
  expect(cards("To do")).toEqual(["Write spec", "Design API"]);
  expect(cards("Done")).toEqual(["Set up repo"]);
});

test("Move left and Move right change columns and are disabled at the edges", () => {
  render(<App />);
  expect(within(card("Write spec")).getByRole("button", { name: "Move left" }).disabled).toBe(true);
  expect(within(card("Set up repo")).getByRole("button", { name: "Move right" }).disabled).toBe(true);
  move("Write spec", "right");
  expect(cards("In progress")).toEqual(["Build login", "Write spec"]);
  move("Build login", "left");
  expect(cards("To do")).toEqual(["Design API", "Build login"]);
});

test("Move up and Move down reorder within the column", () => {
  render(<App />);
  expect(within(card("Write spec")).getByRole("button", { name: "Move up" }).disabled).toBe(true);
  expect(within(card("Design API")).getByRole("button", { name: "Move down" }).disabled).toBe(true);
  move("Write spec", "down");
  expect(cards("To do")).toEqual(["Design API", "Write spec"]);
  move("Write spec", "up");
  expect(cards("To do")).toEqual(["Write spec", "Design API"]);
});

test("Add card appends to To do and ignores blank titles", () => {
  render(<App />);
  fireEvent.input(screen.getByLabelText("New card"), { target: { value: "  " } });
  fireEvent.click(screen.getByRole("button", { name: "Add card" }));
  expect(cards("To do")).toHaveLength(2);
  fireEvent.input(screen.getByLabelText("New card"), { target: { value: "Deploy" } });
  fireEvent.click(screen.getByRole("button", { name: "Add card" }));
  expect(cards("To do")).toEqual(["Write spec", "Design API", "Deploy"]);
});
