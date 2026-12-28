import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

const trigger = () => screen.getByRole("button", { name: "Delete account" });
function openDialog() {
  trigger().focus();
  fireEvent.click(trigger());
  return screen.getByRole("dialog", { name: "Delete your account?" });
}
const press = (key, init = {}) => fireEvent.keyDown(document.activeElement, { key, ...init });

test("the dialog opens from the trigger, as a labelled modal", () => {
  render(<App />);
  expect(screen.queryByRole("dialog")).toBeNull();
  const dialog = openDialog();
  expect(dialog.getAttribute("aria-modal")).toBe("true");
  expect(dialog.textContent).toContain("This can't be undone.");
});

test("opening moves focus to Cancel", () => {
  render(<App />);
  openDialog();
  expect(document.activeElement).toBe(screen.getByRole("button", { name: "Cancel" }));
});

test("Tab and Shift+Tab wrap around inside the dialog", () => {
  render(<App />);
  openDialog();
  const cancel = screen.getByRole("button", { name: "Cancel" });
  const del = screen.getByRole("button", { name: "Delete" });
  press("Tab", { shiftKey: true });
  expect(document.activeElement).toBe(del);
  press("Tab");
  expect(document.activeElement).toBe(cancel);
});

test("Escape closes the dialog and returns focus to the trigger", () => {
  render(<App />);
  openDialog();
  press("Escape");
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(document.activeElement).toBe(trigger());
});

test("Cancel closes the dialog and returns focus to the trigger", () => {
  render(<App />);
  openDialog();
  fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(document.activeElement).toBe(trigger());
  expect(screen.queryByText("Account deleted")).toBeNull();
});

test("a backdrop click closes it, a click inside does not", () => {
  render(<App />);
  const dialog = openDialog();
  fireEvent.click(dialog);
  fireEvent.click(screen.getByText("This can't be undone."));
  expect(screen.getByRole("dialog")).toBeTruthy();
  fireEvent.click(dialog.parentElement);
  expect(screen.queryByRole("dialog")).toBeNull();
});

test("Delete closes the dialog and shows the result", () => {
  render(<App />);
  openDialog();
  fireEvent.click(screen.getByRole("button", { name: "Delete" }));
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(screen.getByText("Account deleted")).toBeTruthy();
});
