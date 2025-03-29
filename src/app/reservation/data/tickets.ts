import { TicketType } from "../types";

export const tickets: TicketType[] = [
  {
    id: "standard",
    name: "Standard",
    description: "Accès standard à l'événement",
    price: 50,
    available: 100,
  },
  {
    id: "vip",
    name: "VIP",
    description: "Accès VIP avec places réservées",
    price: 150,
    available: 20,
  },
  {
    id: "premium",
    name: "Premium",
    description: "Expérience premium avec accès backstage",
    price: 250,
    available: 5,
  },
];
