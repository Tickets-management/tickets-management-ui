"use client";

import { Button } from "@/src/components/ui/button";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Booking, TicketType } from "../types";
import { Check, ArrowLeft } from "lucide-react";

interface BookingSummaryProps {
  bookings: Booking[];
  tickets: TicketType[];
  onBack: () => void;
  onConfirm: () => void;
}

export default function BookingSummary({
  bookings,
  tickets,
  onBack,
  onConfirm,
}: BookingSummaryProps) {
  const totalAmount = bookings.reduce((sum, booking) => {
    const ticket = tickets.find((t) => t.id === booking.ticketType);
    return sum + (ticket?.price || 0) * booking.quantity;
  }, 0);

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-center mb-8">
        Récapitulatif de votre réservation
      </h2>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Détails de la commande</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {bookings.map((booking) => {
              const ticket = tickets.find((t) => t.id === booking.ticketType);
              if (!ticket) return null;

              return (
                <div
                  key={booking.ticketType}
                  className="flex justify-between items-center py-2 border-b"
                >
                  <div>
                    <p className="font-medium">{ticket.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {booking.quantity} x {ticket.price}€
                    </p>
                  </div>
                  <p className="font-bold">
                    {ticket.price * booking.quantity}€
                  </p>
                </div>
              );
            })}

            <div className="flex justify-between items-center pt-4">
              <p className="font-bold">Total</p>
              <p className="text-2xl font-bold">{totalAmount}€</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between gap-4">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Modifier
        </Button>
        <Button onClick={onConfirm}>
          <Check className="mr-2 h-4 w-4" />
          Confirmer la réservation
        </Button>
      </div>
    </div>
  );
}
