"use client";

import { Button } from "@/src/components/ui/button";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

export default function BookingConfirmation() {
  return (
    <div className="max-w-2xl mx-auto p-6 text-center">
      <div className="mb-8">
        <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Réservation Confirmée!</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-6">
            Votre réservation a été enregistrée avec succès. Un email de
            confirmation vous sera envoyé dans les prochaines minutes.
          </p>

          <Button asChild>
            <Link href="/">Retour à l'accueil</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
