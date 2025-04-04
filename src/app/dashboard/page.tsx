"use client";

/*import { useState } from "react";
import { Calendar, MapPin, Ticket, User, Settings, LogOut } from "lucide-react";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("upcoming");

  const userBookings = {
    upcoming: [
      {
        id: 1,
        eventTitle: "Summer Music Festival 2024",
        date: "July 15, 2024",
        location: "Central Park, New York",
        ticketType: "VIP",
        quantity: 2,
        totalPrice: 599.98,
        image:
          "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&auto=format&fit=crop",
      },
      {
        id: 2,
        eventTitle: "Tech Conference 2024",
        date: "August 20, 2024",
        location: "Convention Center, San Francisco",
        ticketType: "Standard",
        quantity: 1,
        totalPrice: 99.99,
        image:
          "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop",
      },
    ],
    past: [
      {
        id: 3,
        eventTitle: "Winter Music Festival",
        date: "December 15, 2023",
        location: "Madison Square Garden, New York",
        ticketType: "Standard",
        quantity: 2,
        totalPrice: 159.98,
        image:
          "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">*/
{
  /* Sidebar */
}
/*  <div className="md:col-span-1">
            <div className="bg-card rounded-lg p-6 sticky top-24">
              <div className="flex items-center space-x-4 mb-8">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="font-semibold">John Doe</h2>
                  <p className="text-sm text-muted-foreground">
                    john@example.com
                  </p>
                </div>
              </div>

              <nav className="space-y-2">
                <a
                  href="#"
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-primary/10 text-primary"
                >
                  <Ticket className="w-5 h-5" />
                  <span>My Tickets</span>
                </a>
                <a
                  href="#"
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-secondary transition"
                >
                  <Settings className="w-5 h-5" />
                  <span>Settings</span>
                </a>
                <a
                  href="#"
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-secondary transition text-destructive"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Logout</span>
                </a>
              </nav>
            </div>
          </div>*/

{
  /* Main Content */
}
/*  <div className="md:col-span-3">
            <div className="bg-card rounded-lg p-6">
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-bold">My Tickets</h1>
                <div className="flex space-x-2">
                  <button
                    className={`px-4 py-2 rounded-full transition ${
                      activeTab === "upcoming"
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/90"
                    }`}
                    onClick={() => setActiveTab("upcoming")}
                  >
                    Upcoming
                  </button>
                  <button
                    className={`px-4 py-2 rounded-full transition ${
                      activeTab === "past"
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/90"
                    }`}
                    onClick={() => setActiveTab("past")}
                  >
                    Past
                  </button>
                </div>
              </div>

              <div className="space-y-6">
                {(activeTab === "upcoming"
                  ? userBookings.upcoming
                  : userBookings.past
                ).map((booking) => (
                  <div
                    key={booking.id}
                    className="flex bg-background rounded-lg overflow-hidden"
                  >
                    <div className="w-48 h-48">
                      <img
                        src={booking.image}
                        alt={booking.eventTitle}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 p-6">
                      <h3 className="text-xl font-semibold mb-2">
                        {booking.eventTitle}
                      </h3>
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="flex items-center text-muted-foreground">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span>{booking.date}</span>
                        </div>
                        <div className="flex items-center text-muted-foreground">
                          <MapPin className="w-4 h-4 mr-2" />
                          <span>{booking.location}</span>
                        </div>
                        <div className="flex items-center text-muted-foreground">
                          <Ticket className="w-4 h-4 mr-2" />
                          <span>
                            {booking.ticketType} × {booking.quantity}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="font-semibold">
                            ${booking.totalPrice.toFixed(2)}
                          </span>
                        </div>
                      </div>
                      {activeTab === "upcoming" && (
                        <button className="px-4 py-2 rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90 transition">
                          Cancel Booking
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}*/

import { useState } from "react";
import {
  Calendar,
  MapPin,
  Ticket,
  User,
  Settings,
  LogOut,
  Download,
} from "lucide-react";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("upcoming");

  const userBookings = {
    upcoming: [
      {
        id: 1,
        eventTitle: "Summer Music Festival 2024",
        date: "July 15, 2024",
        location: "Central Park, New York",
        ticketType: "VIP",
        quantity: 2,
        totalPrice: 599.98,
        image:
          "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&auto=format&fit=crop",
      },
      {
        id: 2,
        eventTitle: "Tech Conference 2024",
        date: "August 20, 2024",
        location: "Convention Center, San Francisco",
        ticketType: "Standard",
        quantity: 1,
        totalPrice: 99.99,
        image:
          "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop",
      },

      {
        id: 3,
        eventTitle: "Food & Wine Festival",
        date: "October 5, 2024",
        location: "Waterfront Park, Miami",
        ticketType: "Standard",
        quantity: 4,
        totalPrice: 599.96,
        image:
          "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&auto=format&fit=crop",
      },
      {
        id: 5,
        eventTitle: "Comedy Night Extravaganza",
        date: "November 25, 2024",
        location: "Laugh Factory, Los Angeles",
        ticketType: "Premium",
        quantity: 3,
        totalPrice: 239.97,
        image:
          "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=800&auto=format&fit=crop",
      },
      {
        id: 6,
        eventTitle: "Sports Championship 2024",
        date: "December 15, 2024",
        location: "Sports Arena, Dallas",
        ticketType: "VIP",
        quantity: 2,
        totalPrice: 399.98,
        image:
          "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&auto=format&fit=crop",
      },
      // Nouvel événement ajouté
    ],
    past: [
      {
        id: 2,
        eventTitle: "Tech Conference 2024",
        date: "August 20, 2024",
        location: "Convention Center, San Francisco",
        ticketType: "Standard",
        quantity: 1,
        totalPrice: 99.99,
        image:
          "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop",
      },
    ],
  };

  const downloadTicket = (eventTitle: string) => {
    alert(`Téléchargement du billet pour : ${eventTitle}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <aside className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center space-x-4 mb-6">
              <User className="w-10 h-10 text-gray-600" />
              <div>
                <h2 className="font-bold">John Doe</h2>
                <p className="text-sm text-gray-500">john@example.com</p>
              </div>
            </div>
            <nav className="space-y-3">
              <button className="flex items-center space-x-3 w-full px-5 py-3 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white rounded-lg transition-transform transform hover:scale-105 hover:shadow-lg">
                <Ticket className="w-6 h-6" />
                <span className="font-semibold">Mes Billets</span>
              </button>

              <button className="flex items-center space-x-3 w-full px-5 py-3 bg-gradient-to-r from-gray-400 via-gray-500 to-gray-600 text-white rounded-lg transition-transform transform hover:scale-105 hover:shadow-lg">
                <Settings className="w-6 h-6" />
                <span className="font-semibold">Paramètres</span>
              </button>

              <button className="flex items-center space-x-3 w-full px-5 py-3 bg-gradient-to-r from-red-400 via-red-500 to-red-600 text-white rounded-lg transition-transform transform hover:scale-105 hover:shadow-lg">
                <LogOut className="w-6 h-6" />
                <span className="font-semibold">Déconnexion</span>
              </button>
            </nav>
          </aside>

          <main className="md:col-span-3">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex justify-between items-center mb-6">
                <h1 className="text-xl font-bold">Mes Billets</h1>
                <div className="flex space-x-3">
                  <button
                    className={`px-4 py-2 rounded-lg transition ${
                      activeTab === "upcoming"
                        ? "bg-blue-500 text-white"
                        : "bg-gray-200 text-gray-700"
                    }`}
                    onClick={() => setActiveTab("upcoming")}
                  >
                    À venir
                  </button>
                  <button
                    className={`px-4 py-2 rounded-lg transition ${
                      activeTab === "past"
                        ? "bg-blue-500 text-white"
                        : "bg-gray-200 text-gray-700"
                    }`}
                    onClick={() => setActiveTab("past")}
                  >
                    Passés
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {(activeTab === "upcoming"
                  ? userBookings.upcoming
                  : userBookings.past
                ).map((booking) => (
                  <div
                    key={booking.id}
                    className="flex bg-gray-50 rounded-lg overflow-hidden shadow"
                  >
                    <img
                      src={booking.image}
                      alt={booking.eventTitle}
                      className="w-40 h-40 object-cover"
                    />
                    <div className="flex-1 p-4">
                      <h3 className="text-lg font-bold">
                        {booking.eventTitle}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {booking.date} - {booking.location}
                      </p>
                      <p className="text-sm text-gray-700">
                        {booking.ticketType} × {booking.quantity}
                      </p>
                      <p className="text-lg font-semibold mt-2">
                        ${booking.totalPrice.toFixed(2)}
                      </p>
                      <div className="flex space-x-2 mt-4">
                        {activeTab === "upcoming" && (
                          <button className="px-4 py-2 bg-red-500 text-white rounded-lg">
                            Annuler
                          </button>
                        )}
                        <button
                          className="px-4 py-2 bg-green-500 text-white rounded-lg flex items-center space-x-2"
                          onClick={() => downloadTicket(booking.eventTitle)}
                        >
                          <Download className="w-4 h-4" />
                          <span>Télécharger</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
