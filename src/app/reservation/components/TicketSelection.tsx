"use client";

import { useState } from "react";
import { Button } from "@/src/components/ui/button";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Ticket } from "lucide-react";
import { TicketType, Booking } from "../types";

interface TicketSelectionProps {
  tickets: TicketType[];
  onNext: (booking: Booking[]) => void;
}

export default function TicketSelection({
  tickets,
  onNext,
}: TicketSelectionProps) {
  const [quantities, setQuantities] = useState<Record<string, number>>(
    Object.fromEntries(tickets.map((ticket) => [ticket.id, 0]))
  );

  const handleQuantityChange = (ticketId: string, value: string) => {
    const quantity = Math.max(
      0,
      Math.min(
        parseInt(value) || 0,
        tickets.find((t) => t.id === ticketId)?.available || 0
      )
    );
    setQuantities((prev) => ({ ...prev, [ticketId]: quantity }));
  };

  const handleSubmit = () => {
    const bookings = Object.entries(quantities)
      .filter(([_, quantity]) => quantity > 0)
      .map(([ticketId, quantity]) => ({
        ticketType: ticketId,
        quantity,
      }));

    if (bookings.length > 0) {
      onNext(bookings);
    }
  };

  const totalAmount = tickets.reduce(
    (sum, ticket) => sum + quantities[ticket.id] * ticket.price,
    0
  );

  return (
    <div className="max-w-5xl mx-auto p-8 bg-white rounded-xl shadow-xl">
      <h2 className="text-4xl font-semibold text-center mb-12 text-gray-900">
        Sélection des Billets
      </h2>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {tickets.map((ticket) => (
          <Card
            key={ticket.id}
            className="relative border border-gray-200 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 ease-in-out"
          >
            <CardHeader
              className={`${
                ticket.name === "Early Bird"
                  ? "bg-blue-600"
                  : ticket.name === "Standard"
                  ? "bg-green-600"
                  : "bg-yellow-500"
              } text-white py-6 px-8`}
            >
              <div className="absolute top-4 right-4">
                <Ticket className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-xl font-semibold">
                {ticket.name}
              </CardTitle>
              <CardDescription className="text-sm">
                {ticket.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="px-6 py-4">
              <p className="text-2xl font-bold text-gray-800">
                {ticket.price}€
              </p>
              <p className="text-sm text-gray-600 mt-2">
                {ticket.available} billets disponibles
              </p>
            </CardContent>
            <CardFooter className="flex justify-between items-center py-4 px-6 bg-gray-100">
              <Input
                aria-label={`Quantité de billets pour ${ticket.name}`}
                type="number"
                min="0"
                max={ticket.available}
                value={quantities[ticket.id]}
                onChange={(e) =>
                  handleQuantityChange(ticket.id, e.target.value)
                }
                className="w-24 border border-gray-300 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
              />
              <span className="text-sm text-gray-600">
                Total: {ticket.price * quantities[ticket.id]}€
              </span>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="mt-12 text-center">
        <p className="text-xl font-semibold mb-6 text-gray-900">
          Total: {totalAmount}€
        </p>
        <Button
          size="lg"
          onClick={handleSubmit}
          disabled={Object.values(quantities).every((q) => q === 0)}
          className="bg-primary text-white hover:bg-primary/90 px-8 py-3 rounded-full transition duration-300"
        >
          Continuer
        </Button>
      </div>
    </div>
  );
}
