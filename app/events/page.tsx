import { getEvents } from "@/lib/events";
import EventSearch from "@/components/EventSearch";

// Server Component: loads the event data from the local JSON file on the server.
export default function EventsPage() {
  const events = getEvents();

  return (
    <section>
      <h1>All Events</h1>
      <p className="muted">{events.length} events loaded on the server.</p>
      <EventSearch events={events} />
    </section>
  );
}
