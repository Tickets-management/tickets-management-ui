"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import axios from "axios";

export default function Register() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState(""); // État pour l'erreur
  const [loading, setLoading] = useState(false); // État pour gérer le loading

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post("http://localhost:8080/users/signup", formData);

      console.log("Utilisateur créé:", response.data);

      router.push("/login");
    } catch (err) {
      setError((axios.isAxiosError(err) && err.response?.data) || "Une erreur est survenue, veuillez réessayer.");
      console.error("Erreur lors de l'inscription:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-card rounded-lg p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-center mb-8">
            Créer un compte
          </h2>

          {error && <p className="text-red-500 text-center">{error}</p>} {/* Affichage des erreurs */}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                Nom complet
              </label>
              <input
                id="name"
                type="text"
                required
                className="w-full px-4 py-2 rounded-md border border-input bg-background"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Adresse e-mail
              </label>
              <input
                id="email"
                type="email"
                required
                className="w-full px-4 py-2 rounded-md border border-input bg-background"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-2">
                Mot de passe
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  className="w-full px-4 py-2 rounded-md border border-input bg-background"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium mb-2"
              >
                Confirmer le mot de passe
              </label>
              <input
                id="confirmPassword"
                type="password"
                required
                className="w-full px-4 py-2 rounded-md border border-input bg-background"
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData({ ...formData, confirmPassword: e.target.value })
                }
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition"
              disabled={loading}
            >
              {loading ? "Création..." : "Créer un compte"}
            </button>
          </form>

          <p className="text-center mt-6 text-sm text-muted-foreground">
            Vous avez déjà un compte?{" "}
            <a href="/login" className="text-primary hover:underline">
              Se connecter
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
