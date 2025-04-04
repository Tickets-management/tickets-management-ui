export default async function EventDetailsPage({ params }) {
    const { eventId } = params;
  
    const event = await fetch(`https://api.tapakila.com/events/${eventId}`).then(res => res.json());
  
    return (
      <main className="p-6">
        <h1 className="text-3xl font-bold">Détails de l'événement {eventId}</h1>
        <p>Informations sur l'événement en cours de chargement...</p>
  
        <div className="mt-4">
          <h2 className="text-2xl font-semibold">{event.title}</h2>
          <p className="mt-2">{event.description}</p>
          <p className="mt-2"><strong>Date:</strong> {event.date}</p>
          <p className="mt-2"><strong>Lieu:</strong> {event.location}</p>
          <p className="mt-2"><strong>Organisateur:</strong> {event.organizer}</p>
        </div>

        <div className="mt-6">
        <h3 className="text-xl font-semibold">Types de billets</h3>
        <table className="mt-2 w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 p-2">Type</th>
              <th className="border border-gray-300 p-2">Prix</th>
              <th className="border border-gray-300 p-2">Disponibilité</th>
              <th className="border border-gray-300 p-2">Limite d'achat</th>
            </tr>
          </thead>
          <tbody>
            {event.ticketTypes.map(ticket => (
              <tr key={ticket.type} className="hover:bg-gray-50">
                <td className="border border-gray-300 p-2">{ticket.type}</td>
                <td className="border border-gray-300 p-2">${ticket.price}</td>
                <td className="border border-gray-300 p-2">{ticket.availability}</td>
                <td className="border border-gray-300 p-2">{ticket.purchaseLimit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <form action={handleReservation} className="mt-6">
        <input type="hidden" name="eventId" value={eventId} />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          disabled={!userLoggedIn}
        >
          Réserver des billets
        </button>
      </form>
      
      </main>
    );
  }