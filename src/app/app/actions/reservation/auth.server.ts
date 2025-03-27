"use server";
import { getServerSession } from "next-auth/next";

export const auth = async () => {
  const session = await getServerSession();
  return { user: session?.user };
};
