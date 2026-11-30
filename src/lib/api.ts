import axios from "axios";
import { clearSession, getSession } from "./session";

/** URL de l'API : NEXT_PUBLIC_API_URL (voir .env.example), injectée au moment du build. */
export const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080").replace(/\/$/, "");

export const api = axios.create({ baseURL: API_URL, timeout: 90_000 });

api.interceptors.request.use((config) => {
  const session = getSession();
  if (session) {
    config.headers.Authorization = `Bearer ${session.token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // jeton expiré ou révoqué : on se déconnecte, la page affichera l'invitation à se connecter
    if (axios.isAxiosError(error) && error.response?.status === 401 && getSession()) {
      clearSession();
    }
    return Promise.reject(error);
  },
);

/** Messages d'erreur de l'API (en anglais) traduits pour l'interface. */
const MESSAGES: Record<string, string> = {
  "Not enough tickets available": "Il ne reste plus assez de billets de ce type.",
  "Quantity exceeds the purchase limit per user": "Cette quantité dépasse la limite autorisée par personne.",
  "Quantity must be at least 1": "Choisissez au moins un billet.",
  "Tickets for this event are not on sale": "La billetterie de cet événement est fermée.",
  "Reservation is already cancelled": "Cette réservation est déjà annulée.",
  "Cannot cancel a past event reservation": "Une réservation ne peut plus être annulée le jour de l’événement ni après.",
};

/** Message lisible pour n'importe quelle erreur d'appel à l'API. */
export const errorMessage = (error: unknown): string => {
  if (!axios.isAxiosError(error)) {
    return error instanceof Error ? error.message : "Une erreur inattendue est survenue.";
  }
  if (!error.response) {
    return "Impossible de joindre le serveur. Vérifiez votre connexion puis réessayez.";
  }
  const { status, data } = error.response;
  const apiMessage = typeof data === "string" ? data : (data as { error?: string } | undefined)?.error;
  if (apiMessage && MESSAGES[apiMessage]) {
    return MESSAGES[apiMessage];
  }
  if (apiMessage?.includes("already used by another account")) {
    return "Un compte existe déjà avec cette adresse e-mail.";
  }
  if (status === 401) return "Votre session a expiré. Reconnectez-vous.";
  if (status === 403) return "Vous n’avez pas accès à cette ressource.";
  if (status === 404) return "Élément introuvable.";
  if (status === 409) return apiMessage ?? "Conflit avec l’état actuel des données.";
  return "Le serveur a rencontré une erreur. Réessayez dans un instant.";
};
