"use server";

export async function handleReservation(formData) {
  const eventId = formData.get("eventId");

  const response = await fetch(`https://api.tapakila.com/reserve`, {
    method: "POST",
    body: JSON.stringify({ eventId }),
  });

  if (response.ok) {
    redirect(`/reservation-confirmation`);
  } else {
    console.error("La réservation a échoué");
  }
}