import Link from "next/link";
import { notFound } from "next/navigation";
import { getEventById } from "@/lib/events";

// Dynamic route: /events/[id]
export default async function EventDetailsPage({ params }: PageProps<"/events/[id]">) {
  const { id } = await params;
  const event = getEventById(id);

  if (!event) {
    notFound();
  }

  return (
    <article className="details">
      <span className="tag">{event.category}</span>
      <h1>{event.title}</h1>
      <p className="muted">
        {event.date} | {event.venue}
      </p>
      <p>{event.description}</p>
      <Link href="/events" className="button">
        Back to Events
      </Link>
    </article>
  );
}
