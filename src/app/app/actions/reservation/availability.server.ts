"use server";
export const checkAvailability = async (
  eventId: string,
  ticketType: string,
  quantity: number
) => {
  return {
    hasEnough: true,
    remaining: 100 - quantity,
  };
};
