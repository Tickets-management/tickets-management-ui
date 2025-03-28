// app/page.tsx
"use client";

import { Calendar, MapPin, Search, Ticket } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const upcomingEvents = [
    {
      id: 1,
      title: "Summer Music Festival 2024",
      date: "July 15, 2024",
      location: "Central Park, New York",
      image:
        "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&auto=format&fit=crop",
      category: "Music",
      availableTickets: 150,
    },
    {
      id: 2,
      title: "Tech Conference 2024",
      date: "August 20, 2024",
      location: "Convention Center, San Francisco",
      image:
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop",
      category: "Technology",
      availableTickets: 200,
    },
    {
      id: 3,
      title: "Food & Wine Festival",
      date: "September 5, 2024",
      location: "Waterfront Park, Miami",
      image:
        "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&auto=format&fit=crop",
      category: "Food",
      availableTickets: 100,
    },
  ];

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1600&auto=format&fit=crop"
            alt="Hero background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <h1 className="text-5xl font-bold text-white mb-6">
            Discover Amazing Events Near You
          </h1>
          <p className="text-xl text-gray-200 mb-8">
            Book tickets for the most exciting events in your city
          </p>

          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search for events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-full bg-white/90 backdrop-blur-sm text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-8">Upcoming Events</h2>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-8">
          <button className="px-4 py-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition">
            All Events
          </button>
          <button className="px-4 py-2 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/90 transition">
            Music
          </button>
          <button className="px-4 py-2 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/90 transition">
            Technology
          </button>
          <button className="px-4 py-2 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/90 transition">
            Food
          </button>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {upcomingEvents.map((event) => (
            <div
              key={event.id}
              className="group bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition"
            >
              <div className="relative h-48">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
                <div className="flex items-center text-muted-foreground mb-2">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center text-muted-foreground mb-4">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>{event.location}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center text-sm">
                    <Ticket className="w-4 h-4 mr-1" />
                    {event.availableTickets} tickets left
                  </span>
                  <button className="px-4 py-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
