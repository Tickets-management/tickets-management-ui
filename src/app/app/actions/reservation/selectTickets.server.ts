"use server";

import { WebSocket } from "ws";
import { z } from "zod";
import { auth } from "@/app/utils/reservation";
import { checkAvailability } from "@/app/utils/reservation";
import { calculateTotal } from "@/app/utils/reservation";

const ticketSchema = z.object({
  eventId: z.string(),
  ticketType: z.enum(["VIP", "STANDARD", "EARLY_BIRD"]),
  quantity: z.number().min(1),
});

export async function selectTickets(fromData: FormData, socket: WebSocket) {
  const { eventId, ticketType, quantity } = ticketSchema.parse({
    eventId: fromData.get("eventId"),
    ticketType: fromData.get("ticketType"),
    quantity: parseInt(fromData.get("quantity") as string),
  });

  // Vérifie la disponibilité et le rôle utilisateur
  const availability = await checkAvailability(eventId, ticketType, quantity);
  const { user } = await auth();

  if (!user || !availability.hasEnough) {
    return {
      error: "Échec de la réservation",
      details: !user ? "Connexion requise" : "Quantité indisponible",
    };
  }

  // Envoie une mise à jour WebSocket
  socket.emit("ticketUpdate", {
    eventId,
    ticketType,
    quantity,
    action: "RESERVED",
  });

  return {
    success: true,
    availableTickets: availability.remaining,
    totalCost: calculateTotal(ticketType, quantity),
  };
}
