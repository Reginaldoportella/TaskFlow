import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";

// Throw in production and staging if JWT_SECRET is not defined
const isSecureEnv = ["production", "staging"].includes(
  process.env.NODE_ENV || ""
);
if (isSecureEnv && !JWT_SECRET) {
  throw new Error(
    `Missing JWT_SECRET environment variable in ${process.env.NODE_ENV}`
  );
}

export interface JWTPayload {
  userId: string;
  email: string;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function comparePassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function generateToken(payload: JWTPayload): string {
  // Use fallback only in test/development; fail if missing in secure environments
  const secret =
    JWT_SECRET ??
    (process.env.NODE_ENV === "test" ? "fallback-secret-key" : undefined);
  if (!secret) {
    throw new Error("JWT_SECRET is required for token generation");
  }
  return jwt.sign(payload, secret, { expiresIn: JWT_EXPIRES_IN as any });
}

export function verifyToken(token: string): JWTPayload | null {
  const secret =
    JWT_SECRET ??
    (process.env.NODE_ENV === "test" ? "fallback-secret-key" : undefined);
  if (!secret) {
    throw new Error("JWT_SECRET is required for token verification");
  }
  try {
    return jwt.verify(token, secret) as JWTPayload;
  } catch {
    return null;
  }
}
