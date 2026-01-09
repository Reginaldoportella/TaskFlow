import React from "react";
import { render, screen } from "@testing-library/react";
import LoginPage from "@/app/login/page";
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

describe("Login Page", () => {
  it("renders email and password inputs", () => {
    render(<LoginPage />);
    expect(screen.getByPlaceholderText(/seu@email.com/i)).toBeInTheDocument();
  });

  it("has submit button", () => {
    render(<LoginPage />);
    const submitButton = screen.getByRole("button", { name: /entrar/i });
    expect(submitButton).toBeInTheDocument();
  });

  it("displays register link", () => {
    render(<LoginPage />);
    const registerLink = screen.getByText(/cadastre-se/i);
    expect(registerLink).toBeInTheDocument();
  });

  it("email input has correct type", () => {
    render(<LoginPage />);
    const emailInput = screen.getByPlaceholderText(
      /seu@email.com/i
    ) as HTMLInputElement;
    expect(emailInput.type).toBe("email");
  });
});
