import { getEvents } from "@/lib/events";

// Route Handler: GET /api/events returns all events as JSON.
export function GET() {
  return Response.json(getEvents());
}
