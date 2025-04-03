import { TicketType } from "../types";

export const tickets: TicketType[] = [
  {
    id: "Early bird",
    name: "Early bird",
    description: "Accès anticipé à tarif réduit.",
    price: 50,
    available: 100,
  },
  {
    id: "Standard",
    name: "Standard",
    description: "Accès standard avec sièges libres.",
    price: 150,
    available: 20,
  },
  {
    id: "VIP",
    name: "VIP",
    description: "Accès VIP avec places réservées",
    price: 250,
    available: 5,
  },
];
