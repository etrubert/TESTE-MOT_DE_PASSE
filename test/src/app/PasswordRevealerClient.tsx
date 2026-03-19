"use client";

import { useState } from "react";
import styles from "./page.module.css";

type ApiResponse = {
  mot_de_passe?: string;
  error?: string;
};

export default function PasswordRevealer() {
  const [loading, setLoading] = useState(false);
  const [motDePasse, setMotDePasse] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleReveal() {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/mot-de-passe", { method: "GET" });

      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(
          `Erreur serveur (${res.status}). ${text ? `Détails: ${text}` : ""}`,
        );
      }

      const data = (await res.json()) as ApiResponse;
      if (data.error) throw new Error(data.error);

      setMotDePasse(data.mot_de_passe ?? null);
    } catch (e) {
      const message = e instanceof Error ? e.message : "Erreur inconnue";
      setError(message);
      setMotDePasse(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.passwordBlock}>
      <button
        className={styles.revealButton}
        onClick={handleReveal}
        disabled={loading}
      >
        {loading ? "Chargement..." : "Afficher le mot_de_passe"}
      </button>

      {error ? <p className={styles.error}>{error}</p> : null}

      {motDePasse ? (
        <p className={styles.result}>mot_de_passe: {motDePasse}</p>
      ) : null}
    </div>
  );
}

