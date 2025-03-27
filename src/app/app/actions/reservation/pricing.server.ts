"use server";
export const calculateTotal = (ticketType: string, quantity: number) => {
  const prices = {
    VIP: 100,
    STANDARD: 50,
    EARLY_BIRD: 30,
  };
  return prices[ticketType as keyof typeof prices] * quantity;
};
