import { render, screen } from "@testing-library/react";
import { Field, FormMessage } from "./Field";

describe("Field", () => {
  it("ties the label to the input and passes input props through", () => {
    render(<Field label="Email Address" type="email" required defaultValue="a@b.co" />);
    const input = screen.getByLabelText("Email Address");
    expect(input).toHaveAttribute("type", "email");
    expect(input).toBeRequired();
    expect(input).toHaveValue("a@b.co");
  });

  it("uses the id it is given", () => {
    render(<Field label="Password" id="pw" type="password" />);
    expect(screen.getByLabelText("Password")).toHaveAttribute("id", "pw");
  });

  it("marks the input invalid and announces the error", () => {
    render(<Field label="Password" type="password" error="Use at least 8 characters." />);
    const input = screen.getByLabelText("Password");
    expect(input).toHaveAttribute("aria-invalid", "true");
    const error = screen.getByText("Use at least 8 characters.");
    expect(input.getAttribute("aria-describedby")).toContain(error.getAttribute("id"));
  });

  it("is not marked invalid without an error", () => {
    render(<Field label="Full Name" />);
    expect(screen.getByLabelText("Full Name")).not.toHaveAttribute("aria-invalid");
  });

  it("ties a hint to the input", () => {
    render(<Field label="Password" type="password" hint="At least 8 characters." />);
    const hint = screen.getByText("At least 8 characters.");
    expect(screen.getByLabelText("Password").getAttribute("aria-describedby")).toContain(
      hint.getAttribute("id")
    );
  });
});

describe("FormMessage", () => {
  it("announces errors straight away", () => {
    render(<FormMessage tone="error">Invalid credentials.</FormMessage>);
    expect(screen.getByRole("alert")).toHaveTextContent("Invalid credentials.");
  });

  it("announces warnings politely", () => {
    render(<FormMessage tone="warning">Please select at least one item</FormMessage>);
    expect(screen.getByRole("status")).toHaveTextContent("Please select at least one item");
  });
});
