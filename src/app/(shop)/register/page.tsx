"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Field, FormMessage } from "@/components/ui/Field";
import { Page } from "@/components/ui/Page";
import PageHeader from "@/components/ui/PageHeader";
import { toast } from "sonner";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, password })
      });

      if (res.ok) {
        toast.success("Registration successful! You can now log in.");
        router.push("/login");
      } else {
        const text = await res.text();
        setError(text || "Failed to register");
      }
    } catch (err) {
      console.error("Registration request failed:", err);
      setError("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Page width="narrow">
      <PageHeader
        size="row"
        title="Join the Collective"
        intro="Create your account to track orders and save your code."
        back={{ href: "/login", label: "Back to login" }}
      />

      {error && (
        <div className="mb-6">
          <FormMessage tone="error">{error}</FormMessage>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <Field
          label="Full Name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <Field
          label="Email Address"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Field
          label="Password"
          type="password"
          autoComplete="new-password"
          hint="At least 8 characters."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={8}
        />
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? "Registering..." : "Create Account"}
        </Button>
      </form>
    </Page>
  );
}
