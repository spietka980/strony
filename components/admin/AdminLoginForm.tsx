"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function AdminLoginForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Błąd logowania");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Błąd logowania");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-sm w-full">
      <h1 className="font-display text-2xl text-burgundy mb-2 text-center">
        Panel zamówień
      </h1>
      <p className="text-sm text-stone-600 text-center mb-6">
        Logowanie dla personelu restauracji
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Hasło"
          required
          autoComplete="current-password"
          className="w-full rounded-lg border border-stone-300 bg-white px-4 py-3"
        />
        {error && (
          <p className="text-sm text-red-700 bg-red-50 rounded-lg p-2">{error}</p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-burgundy py-3 font-semibold text-cream hover:bg-burgundy-dark disabled:opacity-50 transition-colors"
        >
          {loading ? "Logowanie…" : "Zaloguj"}
        </button>
      </form>
    </div>
  );
}
