"use client";

import { useState, useEffect } from "react";
import type { WebSocket } from "ws";

import { z } from "zod";

import { string } from "zod";

interface TichetAvailability {
  remaining: number;
  total: number;
}

export function useTicketAvailability(eventId: string, ticketType: string) {
  const [availability, setAvailability] = useState<TichetAvailability>({
    remaining: 0,
    total: 0,
  });

  const [socket, setSocket] = useState<WebSocket | null>(null);

  useEffect(() => {
    const socket = new WebSocket(process.env.NEXT_PUBLIC_WS_URL!);

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);

      if (
        data.type === "ticketUpdate" &&
        data.eventId === eventId &&
        data.ticketType === ticketType
      ) {
        setAvailability((prev) => ({
          ...prev,
          remaining: prev.remaining - data.quantity,
        }));
      }
    };
    setSocket(null);
    return () => socket.close();
  }, [eventId, ticketType]);
  return availability;
}
