// Simple fixed-window rate limiter kept in server memory.
// Each client (by IP address) may make `limit` requests per `windowMs`.
// Note: memory is per server instance, so on Vercel each instance counts
// separately. A shared store (for example Redis) is needed for a strict limit.
type Window = { count: number; resetAt: number };

const windows = new Map<string, Window>();

export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const current = windows.get(key);

  if (!current || now > current.resetAt) {
    windows.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfter: 0 };
  }

  current.count += 1;
  if (current.count > limit) {
    return { allowed: false, retryAfter: Math.ceil((current.resetAt - now) / 1000) };
  }
  return { allowed: true, retryAfter: 0 };
}

export function clientIp(request: Request): string {
  // On Vercel, x-forwarded-for is set by the platform and holds the real client IP.
  return request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
}
