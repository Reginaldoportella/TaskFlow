import React from "react";
import { render, screen } from "@testing-library/react";
import RegisterPage from "@/app/register/page";
import "@testing-library/jest-dom";

jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
  }),
}));

jest.mock("@/hooks/use-auth", () => ({
  useAuth: () => ({
    user: null,
    loading: false,
    logout: jest.fn(),
  }),
}));

jest.mock("@/hooks/use-api", () => ({
  useApi: () => ({
    post: jest.fn().mockResolvedValue({
      token: "mock-token",
      user: { id: "1", name: "User", email: "user@test.com" },
    }),
  }),
}));

describe("Register Page", () => {
  it("renders name and email inputs", () => {
    render(<RegisterPage />);
    expect(screen.getByPlaceholderText(/seu nome/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/seu@email.com/i)).toBeInTheDocument();
  });

  it("displays link to login page", () => {
    render(<RegisterPage />);
    const loginLink = screen.getByText(/faça login/i);
    expect(loginLink).toBeInTheDocument();
  });

  it("has submit button", () => {
    render(<RegisterPage />);
    const submitButton = screen.getByRole("button", { name: /criar conta/i });
    expect(submitButton).toBeInTheDocument();
  });

  it("name input has correct type", () => {
    render(<RegisterPage />);
    const nameInput = screen.getByPlaceholderText(
      /seu nome/i
    ) as HTMLInputElement;
    expect(nameInput.type).toBe("text");
  });

  it("email input has correct type", () => {
    render(<RegisterPage />);
    const emailInput = screen.getByPlaceholderText(
      /seu@email.com/i
    ) as HTMLInputElement;
    expect(emailInput.type).toBe("email");
  });
});
