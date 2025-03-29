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
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-center mb-8">
        Sélection des Billets
      </h2>
      <div className="grid gap-6 md:grid-cols-3">
        {tickets.map((ticket) => (
          <Card key={ticket.id} className="relative overflow-hidden">
            <CardHeader>
              <div className="absolute top-4 right-4">
                <Ticket className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>{ticket.name}</CardTitle>
              <CardDescription>{ticket.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{ticket.price}€</p>
              <p className="text-sm text-muted-foreground mt-1">
                {ticket.available} billets disponibles
              </p>
            </CardContent>
            <CardFooter className="flex items-center gap-4">
              <Input
                type="number"
                min="0"
                max={ticket.available}
                value={quantities[ticket.id]}
                onChange={(e) =>
                  handleQuantityChange(ticket.id, e.target.value)
                }
                className="w-24"
              />
              <span className="text-sm text-muted-foreground">
                Total: {ticket.price * quantities[ticket.id]}€
              </span>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="mt-8 text-center">
        <p className="text-xl mb-4">Total: {totalAmount}€</p>
        <Button
          size="lg"
          onClick={handleSubmit}
          disabled={Object.values(quantities).every((q) => q === 0)}
        >
          Continuer
        </Button>
      </div>
    </div>
  );
}
