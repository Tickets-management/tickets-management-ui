import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { submitReservation } from "@/app/app/actions/reservation/submitReservation.server";
import { creatWebSocket } from "ws";

export default function ReservationConfirm() {
  const { data: session } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    if (!session) {
      router.push("/login");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("userId", session?.user?.name ?? "");
      const socket = new creatWebSocket("ws://your-websocket-url"); // Replace with your WebSocket URL
      const result: { error?: string } = await submitReservation(
        formData,
        socket
      );

      if (result.error) {
        alert(result.error);
        return;
      }

      router.push("/reservation/confirm/success");
    } catch (error) {
      alert("Erreur lors de la réservation");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reservation-confirm">
      <h2>Confirmation de réservation</h2>
      <div className="confirmation-details">
        <p>Veuillez confirmer votre réservation :</p>
        <ul>
          <li>Nom : {session?.user?.name}</li>
          <li>Email : {session?.user?.email}</li>
        </ul>
      </div>
      <button onClick={handleConfirm} disabled={loading}>
        {loading ? "Traitement..." : "Confirmer la réservation"}
      </button>
    </div>
  );
}
