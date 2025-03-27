"use server";

import { getServerSession } from "next-auth";

export async function checkUserRole() {
  const session = await getServerSession();

  if (!session) {
    throw new Error("Utilisateur non connecte");
  }
  return {
    isLoggedIn: true,
    userRole: session.user?.email,
    userId: session.user?.name,
  };
}
