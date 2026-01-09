import React, { useEffect } from "react";
import { render, waitFor } from "@testing-library/react";

const pushMock = jest.fn();
const mockedRouter = { push: pushMock };
jest.mock("next/navigation", () => ({
  useRouter: () => mockedRouter,
}));

import { useAuth } from "@/hooks/use-auth";

function HookDisplay() {
  const { user, loading, logout } = useAuth();
  return (
    <div>
      <div data-testid="user">{JSON.stringify(user)}</div>
      <div data-testid="loading">{String(loading)}</div>
      <button data-testid="logout" onClick={logout}>
        out
      </button>
    </div>
  );
}

describe("useAuth", () => {
  beforeEach(() => {
    localStorage.clear();
    jest.resetAllMocks();
  });

  it("redirects to login when missing token or user", async () => {
    render(<HookDisplay />);

    await waitFor(() => {
      expect(pushMock).toHaveBeenCalledWith("/login");
    });
  });

  it("parses user when localStorage has user", async () => {
    const user = { id: "u", name: "User" };
    localStorage.setItem("token", "tok");
    localStorage.setItem("user", JSON.stringify(user));

    const { getByTestId } = render(<HookDisplay />);

    await waitFor(() => {
      expect(getByTestId("user").textContent).toBe(JSON.stringify(user));
      expect(getByTestId("loading").textContent).toBe("false");
    });
  });

  it("logout clears storage and redirects", async () => {
    localStorage.setItem("token", "tok");
    localStorage.setItem("user", JSON.stringify({ id: "u" }));

    const { getByTestId } = render(<HookDisplay />);

    await waitFor(() => {
      expect(getByTestId("loading").textContent).toBe("false");
    });

    getByTestId("logout").click();
    expect(localStorage.getItem("token")).toBeNull();
    expect(localStorage.getItem("user")).toBeNull();
    expect(pushMock).toHaveBeenCalledWith("/login");
  });
});
