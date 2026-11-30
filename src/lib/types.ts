/** Types des réponses de l'API tickets-manage-api (Spring Boot). */

export type EventStatus = "Draft" | "Published" | "Canceled";
export type TicketType = "VIP" | "Standard" | "Early_Bird";
export type ReservationStatus = "Pending" | "Validated" | "Rejected" | "Archived";
export type Role = "ADMIN" | "USER";

export interface Page<T> {
  content: T[];
  totalElements: number;
}

/** Élément de GET /events/all/page */
export interface EventSummary {
  eventId: number;
  title: string;
  description: string | null;
  date: string; // AAAA-MM-JJ
  time: string; // HH:mm:ss
  location: string;
  status: EventStatus;
  organizerName: string | null;
}

export interface Ticket {
  ticketId: number;
  type: TicketType;
  price: number;
  availableQuantity: number;
  maxPerUser: number;
}

/** Élément de GET /tickets/events/grouped */
export interface EventWithTickets {
  eventId: number;
  title: string;
  tickets: Ticket[];
}

/** Réponse de GET /events/event/{id} */
export interface EventDetail extends Omit<EventSummary, "organizerName"> {
  id_organizer?: { name?: string } | null;
  ticket?: Ticket[];
}

/** Réponse de POST /users/login */
export interface LoginResponse {
  token: string;
  tokenType: string;
  expiresIn: number; // secondes
  role: Role;
}

/** Réponse de GET /users/me */
export interface Me {
  idUser: number;
  name: string;
  email: string;
  role: Role;
}

/** Élément de GET /reservation/me */
export interface MyReservation {
  reservationId: number;
  status: ReservationStatus;
  ticketQuantity: number;
  reservationDate: string;
  ticketId: number | null;
  ticketType: TicketType | null;
  unitPrice: number;
  amount: number;
  eventId: number | null;
  eventTitle: string | null;
  eventDate: string | null;
  eventTime: string | null;
  eventLocation: string | null;
}
