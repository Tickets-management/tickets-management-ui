import { useState } from "react";
import { useTicketAvailability } from "@/app/app/hooks/useTicketAvailability";
import { selectTickets } from "@/app/app/actions/reservation/selectTickets.server";
import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { GetServerSideProps } from "next";

const TicketOption = ({
  ticketType,
  quantity,
  onSelect,
}: {
  ticketType: string;
  quantity: number;
  onSelect: (ticketType: string, quantity: number) => void;
}) => {
  const [selectedQuantity, setSelectedQuantity] = useState(0);

  const handleQuantityChange = (values: string) => {
    const quantity = parseInt(values);
    if (quantity >= 0 && quantity <= quantity) {
      setSelectedQuantity(quantity);
    }
  };

  return (
    <div className="ticket-option">
      <h3>{ticketType}</h3>
      <div className="quntity-selector">
        <button
          onClick={() =>
            handleQuantityChange((selectedQuantity - 1).toString())
          }
          disabled={selectedQuantity === 0}
        >
          {" "}
          -
        </button>
        <input
          type="number"
          value={selectedQuantity}
          onChange={(e) => handleQuantityChange(e.target.value)}
          min={0}
          max={quantity}
        />
        <button
          onClick={() =>
            handleQuantityChange((selectedQuantity + 1).toString())
          }
          disabled={selectedQuantity === quantity}
        >
          +
        </button>
      </div>
      <button
        onClick={() => onSelect(ticketType, selectedQuantity)}
        disabled={selectedQuantity === 0}
      >
        Sélectionner
      </button>
    </div>
  );
};

export default function EventPage({
  params,
}: GetServerSideProps<{ eventId: string }>) {
  const { data: session } = useSession();
  const router = useRouter();
  const ticketType = "VIP";
  const availability = useTicketAvailability(params.eventId, ticketType);

  const handleTicketSelection = async (
    ticketType: string,
    quantity: number
  ) => {
    if (!session) {
      router.push("/login");
      return;
    }
    const formData = new FormData();
    formData.append("ticketType", ticketType);
    formData.append("quantity", quantity.toString());

    const result = await selectTickets(formData, session?.user?.name ?? "");
    if (result.error) {
      return alert(result.error);
    }

    router.push("/reservation/confirm");
  };

  return (
    <div className="event-page">
      <h1>Détails de l'événement</h1>
      <div className="ticket-selection">
        {Object.entries(availability).map(([ticketType, quantity]) => (
          <TicketOption
            key={ticketType}
            ticketType={ticketType}
            quantity={quantity}
            onSelect={handleTicketSelection}
          />
        ))}
      </div>
    </div>
  );
}
