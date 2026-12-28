function add(text) {
  fireEvent.input(screen.getByLabelText("New todo"), { target: { value: text } });
  fireEvent.click(screen.getByRole("button", { name: "Add" }));
}

test("adds a todo with the Add button and clears the input", async () => {
  await render();
  add("Buy milk");
  expect(screen.getAllByRole("listitem")).toHaveLength(1);
  expect(screen.getByRole("checkbox", { name: "Buy milk" })).toBeTruthy();
  expect(screen.getByLabelText("New todo").value).toBe("");
});

test("Enter in the input adds a todo", async () => {
  await render();
  const input = screen.getByLabelText("New todo");
  fireEvent.input(input, { target: { value: "Walk the dog" } });
  fireEvent.keyDown(input, { key: "Enter" });
  expect(screen.getByRole("checkbox", { name: "Walk the dog" })).toBeTruthy();
});

test("ignores empty and whitespace-only input, and trims text", async () => {
  await render();
  add("");
  add("   ");
  expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  add("  Read  ");
  expect(screen.getByRole("checkbox", { name: "Read" })).toBeTruthy();
});

test("toggling one todo leaves the others alone and updates the count", async () => {
  await render();
  add("One");
  add("Two");
  expect(screen.getByText("2 items left")).toBeTruthy();
  fireEvent.click(screen.getByRole("checkbox", { name: "One" }));
  expect(screen.getByRole("checkbox", { name: "One" }).checked).toBe(true);
  expect(screen.getByRole("checkbox", { name: "Two" }).checked).toBe(false);
  expect(screen.getByText("1 item left")).toBeTruthy();
});

test("deletes a todo", async () => {
  await render();
  add("Keep");
  add("Drop");
  fireEvent.click(screen.getByRole("button", { name: "Delete Drop" }));
  expect(screen.queryByRole("checkbox", { name: "Drop" })).toBeNull();
  expect(screen.getByRole("checkbox", { name: "Keep" })).toBeTruthy();
});

test("filters show active and completed todos", async () => {
  await render();
  add("Done task");
  add("Open task");
  fireEvent.click(screen.getByRole("checkbox", { name: "Done task" }));
  fireEvent.click(screen.getByRole("button", { name: "Active" }));
  expect(screen.getByRole("button", { name: "Active" }).getAttribute("aria-pressed")).toBe("true");
  expect(screen.queryByRole("checkbox", { name: "Done task" })).toBeNull();
  expect(screen.getByRole("checkbox", { name: "Open task" })).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Completed" }));
  expect(screen.getByRole("checkbox", { name: "Done task" })).toBeTruthy();
  expect(screen.queryByRole("checkbox", { name: "Open task" })).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "All" }));
  expect(screen.getAllByRole("listitem")).toHaveLength(2);
});

test("renders todo text as text, not HTML", async () => {
  await render();
  add("<b>bold</b>");
  expect(screen.getByRole("checkbox", { name: "<b>bold</b>" })).toBeTruthy();
});

test("keeps todos across a reload", async () => {
  await render();
  add("Persist me");
  fireEvent.click(screen.getByRole("checkbox", { name: "Persist me" }));
  await render(); // a fresh page with the same localStorage
  expect(screen.getByRole("checkbox", { name: "Persist me" }).checked).toBe(true);
});
