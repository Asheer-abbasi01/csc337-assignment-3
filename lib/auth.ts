import { timingSafeEqual } from "node:crypto";

// Checks the "Authorization: Bearer <key>" header against the server-only
// ADMIN_API_KEY environment variable. This check runs inside the Route Handler
// itself, so it cannot be skipped by bypassing middleware/proxy.
export function isAdmin(request: Request): boolean {
  const expected = process.env.ADMIN_API_KEY;
  if (!expected) return false; // fail closed if the key is not configured

  const header = request.headers.get("authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";

  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
