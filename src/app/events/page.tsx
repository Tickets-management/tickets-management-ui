"use client";

import { useState } from "react";
import { Calendar, MapPin, Search, Ticket } from "lucide-react";
import Link from "next/link";

export default function Events() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const events = [
    {
      id: 1,
      title: "Summer Music Festival 2024",
      date: "July 15, 2025",
      location: "Central Park, New York",
      image:
        "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&auto=format&fit=crop",
      category: "Music",
      price: 299.99,
      availableTickets: 150,
    },
    {
      id: 2,
      title: "Tech Conference 2025",
      date: "August 20, 2024",
      location: "Convention Center, San Francisco",
      image:
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop",
      category: "Technology",
      price: 99.99,
      availableTickets: 200,
    },
    {
      id: 3,
      title: "Food & Wine Festival",
      date: "September 5, 2025",
      location: "Waterfront Park, Miami",
      image:
        "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&auto=format&fit=crop",
      category: "Food",
      price: 149.99,
      availableTickets: 100,
    },
    {
      id: 4,
      title: "Art Exhibition 2025",
      date: "October 10, 2025",
      location: "Modern Art Museum, Chicago",
      image:
        "https://images.unsplash.com/photo-1531243269054-5ebf6f34081e?w=800&auto=format&fit=crop",
      category: "Art",
      price: 49.99,
      availableTickets: 300,
    },
    {
      id: 5,
      title: "Comedy Night Special",
      date: "November 15, 2025",
      location: "Laugh Factory, Los Angeles",
      image:
        "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=800&auto=format&fit=crop",
      category: "Entertainment",
      price: 79.99,
      availableTickets: 250,
    },
    {
      id: 6,
      title: "Sports Championship",
      date: "December 20, 2025",
      location: "Sports Arena, Dallas",
      image:
        "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&auto=format&fit=crop",
      category: "Sports",
      price: 199.99,
      availableTickets: 1000,
    },
    {
      id: 7,
      title: "Manalazy vita Web3",
      date: "April 10, 2026",
      location: "Palais de Sport, Antananarivo",
      image:
        "https://imagedelivery.net/9bJyCbB5zXavioY-Ay5L6w/ticketplace/image/event/5T52b7BF13e50U064S1Q39724Z8825/w=450,h=600",
      category: "Music",
      price: 399.99,
      availableTickets: 120,
    },
    {
      id: 8,
      title: "Robotic Contest",
      date: "May 25, 2025",
      location: "Technopark, Paris",
      image:
        "https://th.bing.com/th/id/OIP.u02CwrzlEZMiBHg9QQcA_gHaE7?w=626&h=417&rs=1&pid=ImgDetMain",
      category: "Technology",
      price: 249.99,
      availableTickets: 50,
    },
    {
      id: 9,
      title: "La finale",
      date: "June 15, 2026",
      location: "Barikadimy sradium, Mada",
      image:
        "https://th.bing.com/th?id=OIF.km1uYRieaM4%2fkvrOID5hRQ&w=280&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7",
      category: "Sports",
      price: 499.99,
      availableTickets: 50000,
    },
    {
      id: 10,
      title: " Day of Leonard de Vinci",
      date: "July 20, 2025",
      location: "Modern Art Museum, New York",
      image:
        "https://res.cloudinary.com/dk-find-out/image/upload/q_80,w_1920,f_auto/A-Getty-148277064_oysal9.jpg",
      category: "Art",
      price: 59.99,
      availableTickets: 150,
    },
  ];

  const categories = [
    "all",
    "Music",
    "Technology",
    "Food",
    "Art",
    "Entertainment",
    "Sports",
  ];

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || event.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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
              placeholder="Recherchez des événements par nom ou par lieu..."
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
                    href={`/reservation/${event.id}`}
                    className="px-6 py-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition"
                  >
                    Réserver maintenant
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
