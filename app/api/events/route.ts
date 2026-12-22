import { z } from "zod";
import { addEvent, getEvents } from "@/lib/events";
import { isAdmin } from "@/lib/auth";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { newEventSchema } from "@/lib/schemas";

// Route Handler: GET /api/events returns all events as JSON.
export function GET() {
  return Response.json(getEvents());
}

// POST /api/events adds a new event (organisers only).
export async function POST(request: Request) {
  // 1. Rate limiting: at most 5 requests per minute from one IP address.
  const { allowed, retryAfter } = rateLimit(`post:${clientIp(request)}`, 5, 60_000);
  if (!allowed) {
    return Response.json(
      { error: "Too many requests. Try again later." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } }
    );
  }

  // 2. Authorization is checked here, in the handler, not only in middleware.
  if (!isAdmin(request)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  // 3. Never trust the request body: parse it safely, then validate it.
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Request body must be valid JSON" }, { status: 400 });
  }

  const result = newEventSchema.safeParse(body);
  if (!result.success) {
    return Response.json(
      { error: "Invalid input", details: z.flattenError(result.error).fieldErrors },
      { status: 400 }
    );
  }

  // 4. The server chooses the id; the client cannot set it.
  const event = addEvent({ id: String(getEvents().length + 1), ...result.data });
  return Response.json(event, { status: 201 });
}
