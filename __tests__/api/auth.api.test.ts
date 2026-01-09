import { NextRequest } from "next/server";

// Mock prisma
jest.mock("@/lib/prisma", () => ({
  prisma: {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
  },
}));

// Mock auth functions
jest.mock("@/lib/auth", () => ({
  hashPassword: jest.fn(),
  comparePassword: jest.fn(),
  generateToken: jest.fn(),
  verifyToken: jest.fn(),
}));

import { prisma } from "@/lib/prisma";
import { comparePassword, generateToken, hashPassword } from "@/lib/auth";
import { POST as loginHandler } from "@/app/api/auth/login/route";
import { POST as registerHandler } from "@/app/api/auth/register/route";

describe("Auth API Routes", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("POST /api/auth/login", () => {
    it("should reject login with invalid email", async () => {
      (prisma.user.findUnique as jest.Mock).mockResolvedValue(null);

      const req = new Request(new URL("http://localhost/api/auth/login"), {
        method: "POST",
        body: JSON.stringify({ email: "noone@example.com", password: "pass" }),
        headers: { "content-type": "application/json" },
      });

      const res = await loginHandler(req as any);
      expect(res.status).toBe(401);
    });

    it("should reject login with invalid password", async () => {
      (prisma.user.findUnique as jest.Mock).mockResolvedValue({
        id: "u1",
        email: "a@b.com",
        name: "User",
        passwordHash: "hash",
        createdAt: new Date(),
      });
      (comparePassword as jest.Mock).mockResolvedValue(false);

      const req = new Request(new URL("http://localhost/api/auth/login"), {
        method: "POST",
        body: JSON.stringify({ email: "a@b.com", password: "wrong" }),
        headers: { "content-type": "application/json" },
      });

      const res = await loginHandler(req as any);
      expect(res.status).toBe(401);
    });

    it("should reject invalid request body", async () => {
      const req = new Request(new URL("http://localhost/api/auth/login"), {
        method: "POST",
        body: JSON.stringify({}),
        headers: { "content-type": "application/json" },
      });

      const res = await loginHandler(req as any);
      expect(res.status).toBe(400);
    });
  });

  describe("POST /api/auth/register", () => {
    it("should reject registration with existing email", async () => {
      (prisma.user.findUnique as jest.Mock).mockResolvedValue({ id: "u1" });

      const req = new Request(new URL("http://localhost/api/auth/register"), {
        method: "POST",
        body: JSON.stringify({
          name: "User",
          email: "a@b.com",
          password: "pass123",
        }),
        headers: { "content-type": "application/json" },
      });

      const res = await registerHandler(req as any);
      expect(res.status).toBe(409);
    });

    it("should reject registration with invalid data", async () => {
      const req = new Request(new URL("http://localhost/api/auth/register"), {
        method: "POST",
        body: JSON.stringify({}),
        headers: { "content-type": "application/json" },
      });

      const res = await registerHandler(req as any);
      expect(res.status).toBe(400);
    });
  });
});
