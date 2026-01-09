import { jest } from "@jest/globals";

describe("Auth (production & expiration)", () => {
  const OLD_ENV = process.env;

  afterEach(() => {
    process.env = { ...OLD_ENV };
    jest.resetModules();
  });

  it("throws when JWT_SECRET is missing in production", () => {
    jest.resetModules();
    const originalNodeEnv = process.env.NODE_ENV;
    Object.defineProperty(process.env, 'NODE_ENV', { value: 'production', writable: true });
    delete process.env.JWT_SECRET;

    try {
      expect(() => require("@/lib/auth")).toThrow(/Missing JWT_SECRET/);
    } finally {
      Object.defineProperty(process.env, 'NODE_ENV', { value: originalNodeEnv, writable: true });
    }
  });

  it("token expires according to JWT_EXPIRES_IN", async () => {
    jest.resetModules();
    const originalNodeEnv = process.env.NODE_ENV;
    Object.defineProperty(process.env, 'NODE_ENV', { value: 'test', writable: true });
    process.env.JWT_SECRET = "test-secret-expire";
    process.env.JWT_EXPIRES_IN = "1s";

    const auth = require("@/lib/auth");

    const payload = { userId: "u1", email: "x@x.com" };
    const token = auth.generateToken(payload);

    // immediately valid
    expect(auth.verifyToken(token)).toBeDefined();

    // wait for expiration
    await new Promise((r) => setTimeout(r, 1100));

    expect(auth.verifyToken(token)).toBeNull();
  });
});
