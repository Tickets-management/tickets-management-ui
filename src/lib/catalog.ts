import { api } from "./api";
import type { EventDetail, EventSummary, EventWithTickets, Page, Ticket } from "./types";

/** Événement publié tel qu'affiché dans le catalogue, avec ses billets. */
export interface CatalogEvent extends EventSummary {
  tickets: Ticket[];
  /** Prix le plus bas, null si aucun billet */
  minPrice: number | null;
  /** Billets encore disponibles, tous types confondus */
  remaining: number;
}

const summarize = <T extends { tickets: Ticket[] }>(event: T) => ({
  ...event,
  minPrice: event.tickets.length ? Math.min(...event.tickets.map((ticket) => ticket.price)) : null,
  remaining: event.tickets.reduce((sum, ticket) => sum + ticket.availableQuantity, 0),
});

/** Tous les événements publiés, triés par date, avec leurs billets (2 appels en parallèle). */
export const loadCatalog = async (): Promise<CatalogEvent[]> => {
  const [events, grouped] = await Promise.all([
    api.get<Page<EventSummary>>("/events/all/page", {
      params: { page: 0, size: 500, sortBy: "date", direction: "asc", status: "Published" },
    }),
    api.get<EventWithTickets[]>("/tickets/events/grouped", { params: { page: 0, size: 500 } }),
  ]);
  const ticketsByEvent = new Map(grouped.data.map((event) => [event.eventId, event.tickets]));

  return events.data.content
    .filter((event) => event.status === "Published")
    .map((event) => summarize({ ...event, tickets: ticketsByEvent.get(event.eventId) ?? [] }));
};

export interface EventPage extends CatalogEvent {
  organizerName: string | null;
}

/** Fiche d'un événement ; les billets sont triés du moins cher au plus cher. */
export const loadEvent = async (id: string): Promise<EventPage> => {
  const { data } = await api.get<EventDetail>(`/events/event/${encodeURIComponent(id)}`);
  const tickets = [...(data.ticket ?? [])].sort((a, b) => a.price - b.price);
  return summarize({
    eventId: data.eventId,
    title: data.title,
    description: data.description,
    date: data.date,
    time: data.time,
    location: data.location,
    status: data.status,
    organizerName: data.id_organizer?.name ?? null,
    tickets,
  });
};
