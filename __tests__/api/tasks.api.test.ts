import { NextRequest } from "next/server";

jest.mock("@/lib/prisma", () => ({
  prisma: {
    task: {
      create: jest.fn(),
      findMany: jest.fn(),
      count: jest.fn(),
    },
  },
}));

jest.mock("@/lib/middleware", () => ({
  authenticate: jest.fn(),
}));

import { prisma } from "@/lib/prisma";
import { authenticate } from "@/lib/middleware";
import { POST as tasksPost } from "@/app/api/tasks/route";

describe("Tasks API Routes", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("POST /api/tasks should reject task creation without title", async () => {
    (authenticate as jest.Mock).mockResolvedValue({ userId: "user-1" });

    const req = new Request(new URL("http://localhost/api/tasks"), {
      method: "POST",
      body: JSON.stringify({}),
      headers: { "content-type": "application/json" },
    });

    const res = await tasksPost(req as any);
    expect(res.status).toBe(400);
  });

  it("POST /api/tasks should reject task creation with invalid priority", async () => {
    (authenticate as jest.Mock).mockResolvedValue({ userId: "user-1" });

    const req = new Request(new URL("http://localhost/api/tasks"), {
      method: "POST",
      body: JSON.stringify({ title: "T", priority: "invalid" }),
      headers: { "content-type": "application/json" },
    });

    const res = await tasksPost(req as any);
    expect(res.status).toBe(400);
  });
});
