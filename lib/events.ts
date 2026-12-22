import data from "@/data/events.json";

export type CampusEvent = {
  id: string;
  title: string;
  category: string;
  date: string;
  venue: string;
  description: string;
};

// In-memory copy of the JSON file. New events added through the API live here
// until the server restarts (a demo store; a real app would use a database).
const events: CampusEvent[] = [...data];

export function getEvents(): CampusEvent[] {
  return events;
}

export function getEventById(id: string): CampusEvent | undefined {
  return events.find((event) => event.id === id);
}

export function addEvent(event: CampusEvent): CampusEvent {
  events.push(event);
  return event;
}
