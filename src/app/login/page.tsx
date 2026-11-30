"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState, type FormEvent } from "react";
import { AuthLayout, safeNext } from "@/components/AuthLayout";
import { Alert, Button, Field, Loading } from "@/components/ui";
import { api, errorMessage } from "@/lib/api";
import { saveSession } from "@/lib/session";
import type { LoginResponse } from "@/lib/types";

export default function LoginPage() {
  return (
    <Suspense fallback={<Loading />}>
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const router = useRouter();
  const next = safeNext(useSearchParams().get("next"));
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setSubmitting(true);
    setError(null);
    try {
      const { data } = await api.post<LoginResponse>("/users/login", {
        email: String(form.get("email")).trim(),
        password: String(form.get("password")),
      });
      saveSession(data);
      router.replace(next);
    } catch (caught) {
      const status = (caught as { response?: { status?: number } }).response?.status;
      setError(status === 401 || status === 403 ? "E-mail ou mot de passe incorrect." : errorMessage(caught));
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout title="Connexion" subtitle="Retrouvez vos réservations et réservez de nouveaux billets.">
      <form onSubmit={submit} className="space-y-5">
        <Field id="email" name="email" type="email" label="E-mail" autoComplete="email" required />
        <Field id="password" name="password" type="password" label="Mot de passe" autoComplete="current-password" required />
        {error && <Alert>{error}</Alert>}
        <Button type="submit" size="lg" className="w-full" loading={submitting}>
          Se connecter
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">
        Pas encore de compte ?{" "}
        <Link href={`/register?next=${encodeURIComponent(next)}`} className="font-semibold text-brand hover:underline">
          Créer un compte
        </Link>
      </p>
    </AuthLayout>
  );
}
