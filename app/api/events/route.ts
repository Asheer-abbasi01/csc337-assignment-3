import { addEvent, getEvents } from "@/lib/events";

// Route Handler: GET /api/events returns all events as JSON.
export function GET() {
  return Response.json(getEvents());
}

// POST /api/events adds a new event (organiser feature).
export async function POST(request: Request) {
  const body = await request.json();
  const event = { id: String(getEvents().length + 1), ...body };
  addEvent(event);
  return Response.json(event, { status: 201 });
}
