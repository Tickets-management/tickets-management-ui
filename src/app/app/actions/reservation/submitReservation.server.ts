"use server";

import { redirect } from "next/navigation";
import { WebSocket } from "ws";
import { validateAndProcess } from "@/app/utils/reservation";
import { saveReservation } from "@/app/utils/reservation";

export async function submitReservation(formData: FormData, socket: WebSocket) {
  const reservation = await validateAndProcess(formData);

  await saveReservation(reservation);

  socket.emit("reservationConfirmed", {
    eventId: reservation.eventId,
    ticketType: reservation.ticketType,
  });

  return redirect("/reservation/confirm");
}
