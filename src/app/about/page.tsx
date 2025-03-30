"use client";

/*import { Users, Calendar, Globe, Shield } from "lucide-react";

export default function About() {
  const stats = [
    { icon: Users, label: "Happy Customers", value: "100,000+" },
    { icon: Calendar, label: "Events Hosted", value: "5,000+" },
    { icon: Globe, label: "Cities", value: "50+" },
    { icon: Shield, label: "Years of Trust", value: "10+" },
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "CEO & Founder",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop",
      bio: "With over 15 years of experience in event management",
    },
    {
      name: "Michael Chen",
      role: "CTO",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop",
      bio: "Tech veteran with a passion for creating seamless digital experiences",
    },
    {
      name: "Emily Rodriguez",
      role: "Head of Operations",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&auto=format&fit=crop",
      bio: "Ensuring smooth event execution and customer satisfaction",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      */
{
  /* Hero Section */
}
/*  <div className="relative h-[400px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1531685250784-7569952593d2?w=1600&auto=format&fit=crop"
          alt="About Us"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-4">About Tapakila</h1>
            <p className="text-xl max-w-2xl mx-auto">
              Your trusted partner in discovering and booking unforgettable
              events
            </p>
          </div>
        </div>
      </div>*/
{
  /* Stats Section */
}
/*  <div className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <stat.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="text-3xl font-bold mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div> */
{
  /* Story Section */
}
/*  <div className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <p className="text-lg text-muted-foreground">
              Founded in 2014, Tapakila has grown from a small startup to the
              leading event ticketing platform in the region. Our mission is to
              connect people with incredible experiences and make event
              discovery and booking seamless for everyone.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="relative w-48 h-48 mx-auto mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                <p className="text-primary mb-3">{member.role}</p>
                <p className="text-muted-foreground">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>*/
{
  /* Values Section */
}
/*  <div className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-background p-8 rounded-lg">
              <h3 className="text-xl font-semibold mb-4">Customer First</h3>
              <p className="text-muted-foreground">
                We prioritize our customers' needs and strive to provide the
                best possible experience.
              </p>
            </div>
            <div className="bg-background p-8 rounded-lg">
              <h3 className="text-xl font-semibold mb-4">Innovation</h3>
              <p className="text-muted-foreground">
                We continuously improve our platform with the latest technology.
              </p>
            </div>
            <div className="bg-background p-8 rounded-lg">
              <h3 className="text-xl font-semibold mb-4">Reliability</h3>
              <p className="text-muted-foreground">
                We ensure secure and reliable ticket booking for all events.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}*/

/*export default function About() {
  const stats = [
    { icon: Users, label: "Clients Satisfaits", value: "100,000+" },
    { icon: Calendar, label: "Événements Organisés", value: "5,000+" },
    { icon: Globe, label: "Villes", value: "50+" },
    { icon: Shield, label: "Années de Confiance", value: "10+" },
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "PDG & Fondatrice",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop",
      bio: "Avec plus de 15 ans d'expérience dans la gestion d'événements",
    },
    {
      name: "Michael Chen",
      role: "Directeur Technique",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop",
      bio: "Vétéran de la technologie passionné par la création d'expériences numériques fluides",
    },
    {
      name: "Emily Rodriguez",
      role: "Responsable des Opérations",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&auto=format&fit=crop",
      bio: "Assurant l'exécution fluide des événements et la satisfaction des clients",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">*/
{
  /* Hero Section */
}
/* <div className="relative h-[400px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1531685250784-7569952593d2?w=1600&auto=format&fit=crop"
          alt="À propos de nous"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-4xl font-semibold mb-4">
              À propos de Tapakila
            </h1>
            <p className="text-lg max-w-2xl mx-auto">
              Votre partenaire de confiance pour découvrir et réserver des
              événements inoubliables
            </p>
          </div>
        </div>
      </div>*/

{
  /* Stats Section */
}
/* <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-12">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <stat.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="text-3xl font-bold text-gray-800 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>*/

{
  /* Story Section */
}
/* <div className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-semibold mb-6">Notre Histoire</h2>
            <p className="text-lg text-gray-600">
              Fondée en 2014, Tapakila est passée d'une petite startup à la
              principale plateforme de billetterie événementielle de la région.
              Notre mission est de connecter les gens avec des expériences
              incroyables et de rendre la découverte et la réservation
              d'événements simples et accessibles à tous.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="relative w-48 h-48 mx-auto mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {member.name}
                </h3>
                <p className="text-primary mb-3">{member.role}</p>
                <p className="text-gray-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>*/

{
  /* Values Section */
}
/* <div className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-semibold text-center mb-12 text-gray-800">
            Nos Valeurs
          </h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Priorité au Client
              </h3>
              <p className="text-gray-600">
                Nous mettons les besoins de nos clients au cœur de notre
                activité et nous nous efforçons de leur offrir la meilleure
                expérience possible.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Innovation
              </h3>
              <p className="text-gray-600">
                Nous améliorons continuellement notre plateforme avec les
                dernières technologies pour offrir un service de qualité.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Fiabilité
              </h3>
              <p className="text-gray-600">
                Nous garantissons une réservation de billets sécurisée et fiable
                pour tous les événements.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}*/

import { Users, Calendar, Globe, Shield, Star } from "lucide-react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function About() {
  const stats = [
    { icon: Users, label: "Clients satisfaits", value: 10000 },
    { icon: Calendar, label: "Événements organisé", value: 8500 },
    { icon: Globe, label: "Villes atteintes", value: 4000 },
    { icon: Shield, label: "Sécurité garantie", value: 9000 },
    { icon: Star, label: "Évaluations 5 étoiles", value: 4500 },
  ];

  const chartData = {
    labels: stats.map((stat) => stat.label),
    datasets: [
      {
        label: "Statistics",
        data: stats.map((stat) => stat.value),
        backgroundColor: [
          "#3B82F6", // Bleu
          "#EF4444", // Rouge
          "#10B981", // Vert
          "#F59E0B",
          "#F87171", // Orange
        ],
        borderRadius: 5,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative h-[400px] overflow-hidden">
        <img
          src="https://wallpaperaccess.com/download/corporate-event-16287754"
          alt="About Us"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-4">A propos du Tapakila</h1>
            <p className="text-xl max-w-2xl mx-auto">
              Votre partenaire de confiance pour découvrir et réserver des
              événements inoubliables.
            </p>
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4">
          <Bar
            data={chartData}
            options={{
              responsive: true,
              plugins: {
                tooltip: {
                  callbacks: {
                    label: (tooltipItem: any) =>
                      `${tooltipItem.raw.toLocaleString()}+`,
                  },
                },
              },
            }}
          />
        </div>
      </div>

      {/* Team Section */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Qu'est-ce que Tapakila?</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Tapakila est une plateforme innovante qui facilite la découverte, la
            réservation et la gestion d'événements. Que ce soit pour des
            concerts, des conférences ou des festivals, nous mettons en relation
            les organisateurs et les spectateurs grâce à une expérience fluide
            et sécurisée.
          </p>
          <div className="mt-10 grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-white shadow-lg rounded-lg">
              <h3 className="text-xl font-semibold mb-3">
                Simplifiez votre réservation
              </h3>
              <p className="text-muted-foreground">
                Réservez vos billets en quelques clics avec notre système
                intuitif et sécurisé.
              </p>
            </div>
            <div className="p-6 bg-white shadow-lg rounded-lg">
              <h3 className="text-xl font-semibold mb-3">
                Événements pour tous
              </h3>
              <p className="text-muted-foreground">
                Découvrez des événements variés allant de la musique aux
                conférences professionnelles.
              </p>
            </div>
            <div className="p-6 bg-white shadow-lg rounded-lg">
              <h3 className="text-xl font-semibold mb-3">
                Fiabilité et sécurité
              </h3>
              <p className="text-muted-foreground">
                Profitez d'une plateforme fiable, avec des transactions
                sécurisées et un support réactif.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Testimonials Section */}
      <div className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Les retours de nos utilisateurs
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-background p-6 rounded-lg shadow-md">
              <p className="text-lg italic">
                “Tapakila a rendu la réservation d'événements tellement facile !
                Je le recommande vivement..”
              </p>
              <div className="flex items-center mt-4">
                <Star className="text-yellow-500" />{" "}
                <Star className="text-yellow-500" />{" "}
                <Star className="text-yellow-500" />{" "}
                <Star className="text-yellow-500" />{" "}
                <Star className="text-yellow-500" />
              </div>
            </div>
            <div className="bg-background p-6 rounded-lg shadow-md">
              <p className="text-lg italic">
                “La meilleure plateforme d'événements que j'ai jamais utilisée.
                Fluide et fiable.”
              </p>
              <div className="flex items-center mt-4">
                <Star className="text-yellow-500" />{" "}
                <Star className="text-yellow-500" />{" "}
                <Star className="text-yellow-500" />{" "}
                <Star className="text-yellow-500" />{" "}
                <Star className="text-yellow-500" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
