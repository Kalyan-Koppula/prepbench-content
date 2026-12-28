const header = (name) => screen.getByRole("button", { name: new RegExp(name) });
const openRegions = () => screen.queryAllByRole("region").map((r) => r.textContent.trim());

test("starts with every section collapsed", async () => {
  await render();
  for (const name of ["Shipping", "Returns", "Warranty", "Payment"]) expect(header(name).getAttribute("aria-expanded")).toBe("false");
  expect(screen.queryAllByRole("region")).toHaveLength(0);
});

test("clicking a header opens its labelled region", async () => {
  await render();
  fireEvent.click(header("Returns"));
  expect(header("Returns").getAttribute("aria-expanded")).toBe("true");
  expect(screen.getByRole("region", { name: /Returns/ }).textContent).toContain("within 30 days");
});

test("clicking an open header closes it", async () => {
  await render();
  fireEvent.click(header("Shipping"));
  fireEvent.click(header("Shipping"));
  expect(header("Shipping").getAttribute("aria-expanded")).toBe("false");
  expect(screen.queryAllByRole("region")).toHaveLength(0);
});

test("single mode: opening a section closes the other one", async () => {
  await render();
  fireEvent.click(header("Shipping"));
  fireEvent.click(header("Warranty"));
  expect(header("Shipping").getAttribute("aria-expanded")).toBe("false");
  expect(openRegions()).toEqual(["Every bag is covered for two years against defects."]);
});

test("multiple mode: sections open independently", async () => {
  await render();
  fireEvent.click(screen.getByLabelText("Allow multiple open"));
  fireEvent.click(header("Shipping"));
  fireEvent.click(header("Payment"));
  expect(screen.queryAllByRole("region")).toHaveLength(2);
  fireEvent.click(header("Shipping"));
  expect(openRegions()).toEqual(["We accept cards, UPI and net banking."]);
});

test("switching back to single mode keeps only the most recently opened", async () => {
  await render();
  const toggle = screen.getByLabelText("Allow multiple open");
  fireEvent.click(toggle);
  fireEvent.click(header("Payment"));
  fireEvent.click(header("Returns"));
  fireEvent.click(toggle);
  expect(toggle.checked).toBe(false);
  expect(openRegions()).toEqual(["Return unused items within 30 days for a full refund."]);
  expect(header("Payment").getAttribute("aria-expanded")).toBe("false");
});
