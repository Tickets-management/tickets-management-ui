export type TicketType = {
  id: string;
  name: string;
  description: string;
  price: number;
  available: number;
};

export type Booking = {
  ticketType: string;
  quantity: number;
};
