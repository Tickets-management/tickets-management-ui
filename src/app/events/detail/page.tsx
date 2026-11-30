"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Calendar, MapPin, Users, Ticket } from "lucide-react";
import axios from "axios";

type TicketType = {
  id: number;
  name: string;
  price: number;
  availableQuantity: number;
  perks: string[];
};

type EventDetail = {
  eventId: number;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  image: string;
  organizer: string;
  ticketTypes: TicketType[];
};

/** Export statique : l'identifiant passe dans l'URL (/events/detail?id=12) plutôt que dans le chemin. */
export default function EventDetailsPage() {
  return (
    <Suspense>
      <EventDetails />
    </Suspense>
  );
}

function EventDetails() {
  const id = useSearchParams().get("id");
  const [event, setEvent] = useState<EventDetail | null>(null);
  const [selectedTicketType, setSelectedTicketType] = useState<number | null>(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/events/event/${id}`);
        const data = response.data;

        const formattedEvent: EventDetail = {
          eventId: data.eventId,
          title: data.title,
          description: data.description,
          date: data.date,
          time: data.time.slice(0, 5),
          location: data.location,
          image: data.images?.[0]?.imageUrl || "",
          organizer: data.id_organizer?.name || "",
          ticketTypes: data.ticket.map((t: TicketType & { perks?: string[] }) => ({
            id: t.id,
            name: t.name,
            price: t.price,
            availableQuantity: t.availableQuantity,
            perks: t.perks || [], // si ton backend ne fournit pas `perks`, tu peux en générer à partir du type de billet
          })),
        };

        setEvent(formattedEvent);
        if (formattedEvent.ticketTypes.length > 0) {
          setSelectedTicketType(formattedEvent.ticketTypes[0].id);
        }
      } catch (error) {
        console.error("Erreur lors de la récupération de l'événement :", error);
      }
    };

    fetchEvent();
  }, [id]);

  if (!event) {
    return <div className="min-h-screen flex justify-center items-center">Chargement...</div>;
  }

  const selectedType = event.ticketTypes.find((t) => t.id === selectedTicketType);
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
            <h1 className="text-4xl font-bold text-white mb-4">{event.title}</h1>
            <div className="flex items-center space-x-6 text-white">
              <div className="flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                <span>
                  {event.date} à {event.time}
                </span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-5 h-5 mr-2" />
                <span>{event.location}</span>
              </div>
              <div className="flex items-center">
                <Users className="w-5 h-5 mr-2" />
                <span>Par {event.organizer}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Event Details */}
          <div className="lg:col-span-2">
            <div className="bg-card rounded-lg p-6 mb-8">
              <h2 className="text-2xl font-semibold mb-4">À propos de l’événement</h2>
              <p className="text-muted-foreground">{event.description}</p>
            </div>
          </div>

          {/* Ticket Selection */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-lg p-6 sticky top-24">
              <h2 className="text-2xl font-semibold mb-6">Sélectionner un billet</h2>

              <div className="space-y-4 mb-6">
                {event.ticketTypes.map((type) => (
                  <div
                    key={type.id}
                    className={`p-4 rounded-lg border cursor-pointer transition ${
                      selectedTicketType === type.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    } ${type.availableQuantity === 0 ? "opacity-50 cursor-not-allowed" : ""}`}
                    onClick={() => type.availableQuantity > 0 && setSelectedTicketType(type.id)}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold">{type.name}</h3>
                        <p className="text-sm text-muted-foreground">${type.price}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-sm text-muted-foreground">
                          {type.availableQuantity > 0
                            ? `${type.availableQuantity} disponibles`
                            : "Épuisé"}
                        </span>
                      </div>
                    </div>
                    <ul className="text-sm text-muted-foreground">
                      {(type.perks.length ? type.perks : ["Accès standard"]).map((perk, index) => (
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
                <label className="block text-sm font-medium mb-2">Quantité</label>
                <select
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full p-2 rounded-md border border-input bg-background"
                >
                  {[1, 2, 3, 4, 5].map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? "billet" : "billets"}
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
                  alert(`Réservation de ${quantity} billet(s) "${selectedType?.name}" !`)
                }
              >
                Réserver maintenant
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
