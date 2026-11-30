"use client";

import { useSyncExternalStore } from "react";
import { getSession, subscribeSession, type Session } from "@/lib/session";

/**
 * Session de l'utilisateur. `undefined` pendant le pré-rendu (le serveur ne connaît pas le
 * localStorage), puis la session ou `null` une fois dans le navigateur.
 */
export const useSession = (): Session | null | undefined =>
  useSyncExternalStore(subscribeSession, getSession, () => undefined);
