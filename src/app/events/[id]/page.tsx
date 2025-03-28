"use client";

import { useState } from "react";
import { Calendar, MapPin, Users, Ticket } from "lucide-react";

export default function EventDetails({ params }: { params: { id: string } }) {
  const [selectedTicketType, setSelectedTicketType] = useState("standard");
  const [quantity, setQuantity] = useState(1);

  const event = {
    id: params.id,
    title: "Summer Music Festival 2024",
    description:
      "Join us for an unforgettable summer music experience featuring top artists from around the world. Enjoy live performances, food vendors, and amazing atmosphere.",
    date: "July 15, 2024",
    time: "2:00 PM",
    location: "Central Park, New York",
    image:
      "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&auto=format&fit=crop",
    organizer: "EventPro Productions",
    ticketTypes: [
      {
        id: "vip",
        name: "VIP",
        price: 299.99,
        available: 50,
        perks: [
          "Premium viewing area",
          "Exclusive lounge access",
          "Meet & Greet",
        ],
      },
      {
        id: "standard",
        name: "Standard",
        price: 99.99,
        available: 200,
        perks: ["General admission", "Access to food vendors"],
      },
      {
        id: "early-bird",
        name: "Early Bird",
        price: 79.99,
        available: 0,
        perks: ["General admission", "Limited time offer"],
      },
    ],
  };

  const selectedType = event.ticketTypes.find(
    (t) => t.id === selectedTicketType
  );
  const total = selectedType ? selectedType.price * quantity : 0;

  return (
    <div className="min-h-screen bg-background pt-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Event Header */}
        <div className="relative h-[400px] rounded-xl overflow-hidden mb-8">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <h1 className="text-4xl font-bold text-white mb-4">
              {event.title}
            </h1>
            <div className="flex items-center space-x-6 text-white">
              <div className="flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                <span>
                  {event.date} at {event.time}
                </span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-5 h-5 mr-2" />
                <span>{event.location}</span>
              </div>
              <div className="flex items-center">
                <Users className="w-5 h-5 mr-2" />
                <span>By {event.organizer}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Event Details */}
          <div className="lg:col-span-2">
            <div className="bg-card rounded-lg p-6 mb-8">
              <h2 className="text-2xl font-semibold mb-4">About This Event</h2>
              <p className="text-muted-foreground">{event.description}</p>
            </div>
          </div>

          {/* Ticket Selection */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-lg p-6 sticky top-24">
              <h2 className="text-2xl font-semibold mb-6">Select Tickets</h2>

              <div className="space-y-4 mb-6">
                {event.ticketTypes.map((type) => (
                  <div
                    key={type.id}
                    className={`p-4 rounded-lg border cursor-pointer transition ${
                      selectedTicketType === type.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    } ${
                      type.available === 0
                        ? "opacity-50 cursor-not-allowed"
                        : ""
                    }`}
                    onClick={() =>
                      type.available > 0 && setSelectedTicketType(type.id)
                    }
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold">{type.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          ${type.price}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-sm text-muted-foreground">
                          {type.available > 0
                            ? `${type.available} available`
                            : "Sold Out"}
                        </span>
                      </div>
                    </div>
                    <ul className="text-sm text-muted-foreground">
                      {type.perks.map((perk, index) => (
                        <li key={index} className="flex items-center">
                          <Ticket className="w-4 h-4 mr-2" />
                          {perk}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">
                  Quantity
                </label>
                <select
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full p-2 rounded-md border border-input bg-background"
                >
                  {[1, 2, 3, 4, 5].map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? "ticket" : "tickets"}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-between items-center text-lg font-semibold mb-4">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <button
                className="w-full py-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition"
                onClick={() =>
                  alert("Booking functionality will be implemented!")
                }
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
