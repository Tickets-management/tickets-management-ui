"use server";

import { getServerSession } from "next-auth/next";
import { z } from "zod";
import { WebSocket } from "ws";

export const auth = async () => {
  const session = await getServerSession();
  return { user: session?.user };
};

export const checkAvailability = async (
  eventId: string,
  ticketType: string,
  quantity: number
) => {
  // Implémentation réelle avec votre base de données
  return {
    hasEnough: true,
    remaining: 100 - quantity,
  };
};

export const calculateTotal = async (ticketType: string, quantity: number) => {
  const prices = {
    VIP: 100000,
    STANDARD: 50000,
    EARLY_BIRD: 30000,
  };
  return prices[ticketType as keyof typeof prices] * quantity;
};

export const validateAndProcess = async (formData: FormData) => {
  const schema = z.object({
    eventId: z.string(),
    ticketType: z.enum(["VIP", "STANDARD", "EARLY_BIRD"]),
    quantity: z.number().min(1),
  });

  const { eventId, ticketType, quantity } = schema.parse({
    eventId: formData.get("eventId"),
    ticketType: formData.get("ticketType"),
    quantity: parseInt(formData.get("quantity") as string),
  });

  return {
    eventId,
    ticketType,
    quantity,
    userId: (await getServerSession())!.user?.name,
  };
};

export async function saveReservation(reservation: any) {
  // Implémentation réelle avec votre base de données
  console.log("Reservation sauvegardée:", reservation);
}

export async function selectTickets(
  fromData: FormData,
  socket: WebSocket
): Promise<
  | {
      error: string;
      details: string;
      success?: undefined;
      availableTickets?: undefined;
      totalCost?: undefined;
    }
  | {}
> {
  /* implementation of selectTickets goes here */
  const { eventId, ticketType, quantity, userId } = await validateAndProcess(
    fromData
  );
  const availability = await checkAvailability(eventId, ticketType, quantity);
  if (!availability.hasEnough) {
    return {
      error: "Not enough tickets available",
      details: `Only ${availability.remaining} tickets of type ${ticketType} available`,
    };
  } else {
    const totalCost = await calculateTotal(ticketType, quantity);
    await saveReservation({
      eventId,
      ticketType,
      quantity,
      userId,
      totalCost,
    });
    return {
      success: true,
      details: `Réservation effectuée avec succès`,
      availableTickets: availability.remaining,
      totalCost,
    };
  }
}
