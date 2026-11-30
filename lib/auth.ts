import { createHash, timingSafeEqual } from "node:crypto";

// Hash both sides so lengths match and timingSafeEqual never throws or leaks length.
const digest = (s: string) => createHash("sha256").update(s).digest();

export function checkPassword(input: string): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || typeof input !== "string") return false;
  return timingSafeEqual(digest(input), digest(expected));
}
