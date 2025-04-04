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
    <div className="max-w-3xl mx-auto p-8 bg-white rounded-lg shadow-xl">
      <h2 className="text-3xl font-semibold text-center mb-8 text-gray-900">
        Récapitulatif de votre réservation
      </h2>

      <Card className="mb-6 border border-gray-200 rounded-lg shadow-md hover:shadow-lg transition-all">
        <CardHeader className="bg-gray-100 py-4 px-6 rounded-t-lg">
          <CardTitle className="text-xl font-semibold text-gray-800">
            Détails de la commande
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {bookings.map((booking) => {
              const ticket = tickets.find((t) => t.id === booking.ticketType);
              if (!ticket) return null;

              return (
                <div
                  key={booking.ticketType}
                  className="flex justify-between items-center py-3 border-b border-gray-200"
                >
                  <div>
                    <p className="font-medium text-gray-800">{ticket.name}</p>
                    <p className="text-sm text-gray-600">
                      {booking.quantity} x {ticket.price}€
                    </p>
                  </div>
                  <p className="font-bold text-gray-900">
                    {ticket.price * booking.quantity}€
                  </p>
                </div>
              );
            })}

            <div className="flex justify-between items-center pt-6 border-t border-gray-200">
              <p className="font-bold text-gray-900">Total</p>
              <p className="text-2xl font-bold text-primary">{totalAmount}€</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between gap-6 mt-8">
        <Button
          variant="outline"
          onClick={onBack}
          className="w-full sm:w-auto py-3 px-6 text-sm font-medium bg-gray-100 border border-gray-300 text-gray-700 hover:bg-gray-200 transition-colors rounded-full"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Modifier
        </Button>
        <Button
          onClick={onConfirm}
          className="w-full sm:w-auto py-3 px-6 text-sm font-medium bg-primary text-white hover:bg-primary/90 transition duration-300 rounded-full"
        >
          <Check className="mr-2 h-4 w-4" />
          Confirmer la réservation
        </Button>
      </div>
    </div>
  );
}
