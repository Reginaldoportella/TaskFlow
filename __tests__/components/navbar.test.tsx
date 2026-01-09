import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Navbar } from "@/components/navbar";
import { useAuth } from "@/hooks/use-auth";

jest.mock("@/hooks/use-auth");

describe("Navbar Component", () => {
  const mockLogout = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("When user is logged in", () => {
    beforeEach(() => {
      (useAuth as jest.Mock).mockReturnValue({
        user: {
          id: "user-1",
          name: "John Doe",
          email: "john@example.com",
          createdAt: new Date(),
        },
        logout: mockLogout,
      });
    });

    it("renders navbar when user is logged in", () => {
      render(<Navbar />);

      expect(screen.getByText("TaskFlow")).toBeInTheDocument();
    });

    it("displays user name", () => {
      render(<Navbar />);

      expect(screen.getByText("John Doe")).toBeInTheDocument();
    });
  });

  describe("When user is not logged in", () => {
    beforeEach(() => {
      (useAuth as jest.Mock).mockReturnValue({
        user: null,
        logout: mockLogout,
      });
    });

    it("does not render navbar when user is null", () => {
      const { container } = render(<Navbar />);

      expect(container.firstChild).toBeNull();
    });
  });
});
