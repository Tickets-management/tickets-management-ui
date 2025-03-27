// app/page.tsx
"use client";

import { useFormStatus } from "react-dom";
import { useActionState } from "react";
import { selectTickets } from "./app/actions/reservation/selectTickets.server";

export default function Page() {
  const [state, formAction, pending] = useActionState(selectTickets, {
    success: false,
    error: null,
  });
  const { pending: formPending } = useFormStatus();

  return (
    <form action={formAction}>
      <div className="ticket-selection">
        <label>
          Quantité:
          <select name="quantity" required>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
          </select>
        </label>

        <button type="submit" disabled={pending || formPending}>
          {pending || formPending ? "Traitement..." : "Réserver"}
        </button>
      </div>

      {state.error && <p className="error">{state.error}</p>}
    </form>
  );
}
