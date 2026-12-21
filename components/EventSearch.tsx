"use client";

import { useState } from "react";
import Link from "next/link";
import type { CampusEvent } from "@/lib/events";

// Client Component: keeps the search text and category in state.
export default function EventSearch({ events }: { events: CampusEvent[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", ...new Set(events.map((event) => event.category))];

  const filtered = events.filter(
    (event) =>
      event.title.toLowerCase().includes(query.toLowerCase()) &&
      (category === "All" || event.category === category)
  );

  return (
    <div>
      <div className="filters">
        <input
          type="text"
          placeholder="Search events..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <p className="muted">Showing {filtered.length} of {events.length} events</p>

      <div className="grid">
        {filtered.map((event) => (
          <Link key={event.id} href={`/events/${event.id}`} className="card">
            <span className="tag">{event.category}</span>
            <h3>{event.title}</h3>
            <p className="muted">
              {event.date} | {event.venue}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
