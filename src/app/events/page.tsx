"use client";

import { useState, useEffect } from "react";
import { Calendar, MapPin, Search, Ticket } from "lucide-react";
import Link from "next/link";
import axios from "axios";

type EventData = {
  id: number;
  title: string;
  date: string;
  location: string;
  image: string;
  category: string;
  price: number;
  availableTickets: number;
};

export default function Events() {
  const [events, setEvents] = useState<EventData[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);

  const categories = [
    "all",
    "Music",
    "Technology",
    "Food",
    "Art",
    "Entertainment",
    "Sports",
  ];

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.get("http://localhost:8080/events/event/paginate"); // adapte l’URL selon ton backend
        type ApiTicket = { price: number; availableQuantity: number };
        type ApiEvent = Omit<EventData, "id" | "time"> & {
          eventId: number;
          time: string;
          images?: { imageUrl?: string }[];
          ticket: ApiTicket[];
        };
        const realEvents: EventData[] = response.data.content.map((event: ApiEvent) => {
          const cheapestTicket = event.ticket.reduce((min: ApiTicket, current: ApiTicket) =>
            current.price < min.price ? current : min,
          event.ticket[0]);

          const totalAvailableTickets = event.ticket.reduce(
            (sum: number, ticket: ApiTicket) => sum + ticket.availableQuantity,
            0
          );

          return {
            id: event.eventId,
            title: event.title,
            date: `${event.date} ${event.time.slice(0, 5)}`,
            location: event.location,
            image: event.images?.[0]?.imageUrl || "https://via.placeholder.com/400",
            category: "unknown", // remplace si ta base fournit une catégorie
            price: cheapestTicket.price,
            availableTickets: totalAvailableTickets,
          };
        });

        setEvents(realEvents);
      } catch (error) {
        console.error("Erreur lors du chargement des événements :", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || event.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Chargement des événements...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4">Découvrir des événements</h1>
          <p className="text-muted-foreground text-lg">
            Trouvez et réservez des billets pour les événements les plus
            excitants près de chez vous.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-6">
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Recherchez des événements par title ou par lieu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full transition ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/90"
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              className="group bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition cursor-pointer"
            >
              <div className="relative h-48">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                  ${event.price}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition">
                  {event.title}
                </h3>
                <div className="space-y-2 text-muted-foreground">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center">
                    <Ticket className="w-4 h-4 mr-2" />
                    <span>{event.availableTickets} Billets disponibles</span>
                  </div>
                </div>

                {/* Reservation Button */}
                <div className="mt-4">
                  <Link
                    href={`/reservation?eventId=${event.id}`}
                    className="px-6 py-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition"
                  >
                    Réserver maintenant
                  </Link>
                </div>
                <div className="mt-4">
                <Link
                    href={`/events/detail?id=${event.id}`} // Lien dynamique
                    className="px-6 py-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition"
                  >
                    Voir les détails
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
