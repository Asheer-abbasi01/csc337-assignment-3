import events from "@/data/events.json";

export type CampusEvent = {
  id: string;
  title: string;
  category: string;
  date: string;
  venue: string;
  description: string;
};

export function getEvents(): CampusEvent[] {
  return events;
}

export function getEventById(id: string): CampusEvent | undefined {
  return events.find((event) => event.id === id);
}
