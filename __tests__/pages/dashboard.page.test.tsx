import React from "react";
import { render } from "@testing-library/react";
import DashboardPage from "@/app/dashboard/page";
import "@testing-library/jest-dom";

jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
  }),
}));

jest.mock("@/hooks/use-auth", () => ({
  useAuth: () => ({
    user: { id: "1", name: "John Doe", email: "john@test.com" },
    loading: false,
    logout: jest.fn(),
  }),
}));

jest.mock("@/hooks/use-api", () => ({
  useApi: () => ({
    get: jest.fn().mockResolvedValue({
      tasks: [
        {
          id: "1",
          title: "Task 1",
          description: "Test task",
          status: "TODO",
          priority: "HIGH",
          tags: ["test"],
          dueDate: new Date().toISOString(),
          userId: "1",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
    }),
    post: jest.fn(),
    patch: jest.fn(),
    delete: jest.fn(),
  }),
}));

describe("Dashboard Page", () => {
  it("renders dashboard page without crashing", () => {
    const { container } = render(<DashboardPage />);
    expect(container).toBeTruthy();
  });
});
