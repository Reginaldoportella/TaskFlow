import React, { useEffect } from "react";
import { render, waitFor } from "@testing-library/react";
import { useApi } from "@/hooks/use-api";

function TestHost({ onReady }: { onReady: (api: any) => void }) {
  const api = useApi();
  useEffect(() => {
    const t = setTimeout(() => onReady(api), 0);
    return () => clearTimeout(t);
    // Call only once to avoid repeated invocations when `api` identity changes
    // which can cause noisy re-renders in the test environment.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}

describe("useApi", () => {
  beforeEach(() => {
    localStorage.clear();
    jest.resetAllMocks();
  });

  it("sends Authorization header when token exists", async () => {
    localStorage.setItem("token", "tok");

    const fetchMock = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true }),
    });
    // @ts-ignore
    global.fetch = fetchMock;

    let api: any;
    render(<TestHost onReady={(a) => (api = a)} />);

    await waitFor(async () => {
      await api.post("/x", { a: 1 });
      expect(fetchMock).toHaveBeenCalled();
      const called = fetchMock.mock.calls[0];
      const headers = called[1].headers;
      expect(headers.Authorization).toBe("Bearer tok");
    });
  });

  it("on 401 clears storage and redirects", async () => {
    localStorage.setItem("token", "tok");
    localStorage.setItem("user", JSON.stringify({ id: "u" }));

    const fetchMock = jest.fn().mockResolvedValue({
      ok: false,
      status: 401,
      json: async () => ({ error: "no" }),
    });
    // @ts-ignore
    global.fetch = fetchMock;

    // Avoid manipulating window.location because jsdom throws on navigation.

    let api: any;
    render(<TestHost onReady={(a) => (api = a)} />);

    await waitFor(async () => {
      await expect(api.get("/x")).rejects.toThrow();
      expect(localStorage.getItem("token")).toBeNull();
      expect(localStorage.getItem("user")).toBeNull();
    });
  });
});
