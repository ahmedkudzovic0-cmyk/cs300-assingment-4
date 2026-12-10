import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import App from "./App.jsx";

test("shows an error when title is empty", async () => {
  render(<App />);
  await userEvent.click(screen.getByRole("button", { name: "Add book" }));
  expect(screen.getByText("Enter a title.")).toBeInTheDocument();
});

test("adds a book when the form is valid", async () => {
  render(<App />);
  await userEvent.type(screen.getByLabelText("Title"), "Dune");
  await userEvent.type(screen.getByLabelText("Author"), "Frank Herbert");
  await userEvent.click(screen.getByRole("button", { name: "Add book" }));
  expect(screen.getByText("Dune")).toBeInTheDocument();
});