"use client";

import { useState, useEffect, Suspense } from "react";
import { signIn } from "next-auth/react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Field, FormMessage } from "@/components/ui/Field";
import { Page, PageLoading } from "@/components/ui/Page";
import PageHeader from "@/components/ui/PageHeader";

function LoginForm() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const errorParam = searchParams.get("error");
    const timer = setTimeout(() => {
      if (errorParam === "CredentialsSignin") {
        setError("Invalid email/username or password.");
      } else if (errorParam) {
        setError(`Auth error: ${errorParam}`);
      }
    }, 0);
    return () => clearTimeout(timer);
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await signIn("credentials", {
        username: identifier,
        password,
        redirect: false
      });

      if (res?.error) {
        setError("Invalid credentials.");
        setLoading(false);
      } else {
        const callbackUrl = searchParams.get("callbackUrl");
        if (callbackUrl) {
          router.push(callbackUrl);
        } else if (identifier === "admin") {
          router.push("/admin");
        } else {
          router.push("/account");
        }
        router.refresh();
      }
    } catch {
      setError("An unexpected error occurred.");
      setLoading(false);
    }
  };

  return (
    <Page width="narrow">
      <PageHeader
        size="row"
        title="Decode In"
        intro="Enter your credentials to access the collective."
        back={{ href: "/", label: "Back to home" }}
      />

      {error && (
        <div className="mb-6">
          <FormMessage tone="error">{error}</FormMessage>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <Field
          label="Email or Username"
          type="text"
          autoComplete="username"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          required
        />
        <Field
          label="Password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? "Authenticating..." : "Login"}
        </Button>
      </form>

      <p className="mt-10 border-t border-neutral-200 pt-4 text-sm text-neutral-600">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="inline-flex min-h-11 items-center font-bold text-black underline underline-offset-4 hover:text-neutral-500"
        >
          Join the Collective
        </Link>
      </p>
    </Page>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<PageLoading />}>
      <LoginForm />
    </Suspense>
  );
}
