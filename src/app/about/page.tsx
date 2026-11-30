import { Users, Calendar, Globe, Shield, Star } from "lucide-react";

export default function About() {
  const stats = [
    { icon: Users, label: "Clients satisfaits", value: 10000 },
    { icon: Calendar, label: "Événements organisé", value: 8500 },
    { icon: Globe, label: "Villes atteintes", value: 4000 },
    { icon: Shield, label: "Sécurité garantie", value: 9000 },
    { icon: Star, label: "Évaluations 5 étoiles", value: 4500 },
  ];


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
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
          {stats.map(({ icon: Icon, label, value }) => (
            <div key={label}>
              <Icon className="w-8 h-8 mx-auto mb-3 text-primary" />
              <div className="text-3xl font-bold">{value.toLocaleString("fr-FR")}+</div>
              <div className="text-muted-foreground">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Qu’est-ce que Tapakila ?</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Tapakila est une plateforme innovante qui facilite la découverte, la
            réservation et la gestion d’événements. Que ce soit pour des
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
                Profitez d’une plateforme fiable, avec des transactions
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
                “Tapakila a rendu la réservation d’événements tellement facile !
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
                “La meilleure plateforme d’événements que j’ai jamais utilisée.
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
