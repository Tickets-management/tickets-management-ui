import type { LoginResponse, Role } from "./types";

/** Session stockée dans le navigateur : le jeton JWT, le rôle et la date d'expiration. */
export interface Session {
  token: string;
  role: Role;
  expiresAt: number; // timestamp en ms
}

const KEY = "tapakila.session";
const CHANGE = "tapakila:session";

let cachedRaw: string | null = null;
let cachedSession: Session | null = null;

const readRaw = () => {
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    return null;
  }
};

/** Session courante, ou null si absente ou expirée (même objet tant qu'elle ne change pas). */
export const getSession = (): Session | null => {
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      cachedSession = raw ? (JSON.parse(raw) as Session) : null;
    } catch {
      cachedSession = null;
    }
  }
  if (cachedSession && cachedSession.expiresAt <= Date.now()) {
    return null;
  }
  return cachedSession;
};

const notify = () => window.dispatchEvent(new Event(CHANGE));

export const saveSession = ({ token, role, expiresIn }: LoginResponse) => {
  const session: Session = { token, role, expiresAt: Date.now() + expiresIn * 1000 };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(session));
  } catch {
    // stockage indisponible (navigation privée stricte) : la session ne survivra pas au rechargement
  }
  notify();
};

export const clearSession = () => {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // rien à effacer
  }
  notify();
};

/** Pour useSyncExternalStore : changements dans cet onglet et dans les autres. */
export const subscribeSession = (onChange: () => void) => {
  window.addEventListener(CHANGE, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE, onChange);
    window.removeEventListener("storage", onChange);
  };
};
