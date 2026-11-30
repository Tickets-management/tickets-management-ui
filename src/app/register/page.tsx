"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState, type FormEvent } from "react";
import { AuthLayout, safeNext } from "@/components/AuthLayout";
import { Alert, Button, Field, Loading } from "@/components/ui";
import { api, errorMessage } from "@/lib/api";
import { saveSession } from "@/lib/session";
import type { LoginResponse } from "@/lib/types";

const MIN_PASSWORD = 8;

export default function RegisterPage() {
  return (
    <Suspense fallback={<Loading />}>
      <RegisterForm />
    </Suspense>
  );
}

function RegisterForm() {
  const router = useRouter();
  const next = safeNext(useSearchParams().get("next"));
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name")).trim();
    const email = String(form.get("email")).trim();
    const password = String(form.get("password"));

    if (password !== form.get("confirm")) {
      setError("Les deux mots de passe ne sont pas identiques.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await api.post("/users/signup", { name, email, password });
      // compte créé : connexion directe, sans repasser par le formulaire
      const { data } = await api.post<LoginResponse>("/users/login", { email, password });
      saveSession(data);
      router.replace(next);
    } catch (caught) {
      setError(errorMessage(caught));
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout title="Créer un compte" subtitle="Gratuit, et vos réservations restent toujours à portée de main.">
      <form onSubmit={submit} className="space-y-5">
        <Field id="name" name="name" label="Nom complet" autoComplete="name" required maxLength={200} />
        <Field id="email" name="email" type="email" label="E-mail" autoComplete="email" required maxLength={200} />
        <Field
          id="password"
          name="password"
          type="password"
          label="Mot de passe"
          autoComplete="new-password"
          required
          minLength={MIN_PASSWORD}
          hint={`Au moins ${MIN_PASSWORD} caractères.`}
        />
        <Field
          id="confirm"
          name="confirm"
          type="password"
          label="Confirmer le mot de passe"
          autoComplete="new-password"
          required
          minLength={MIN_PASSWORD}
        />
        {error && <Alert>{error}</Alert>}
        <Button type="submit" size="lg" className="w-full" loading={submitting}>
          Créer mon compte
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">
        Déjà inscrit ?{" "}
        <Link href={`/login?next=${encodeURIComponent(next)}`} className="font-semibold text-brand hover:underline">
          Se connecter
        </Link>
      </p>
    </AuthLayout>
  );
}
