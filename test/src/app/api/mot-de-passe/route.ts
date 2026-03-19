import { NextResponse } from "next/server";

export async function GET() {
  const motDePasse = process.env.MOT_DE_PASSE;

  if (!motDePasse) {
    return NextResponse.json(
      { error: "La variable d'environnement MOT_DE_PASSE est manquante." },
      { status: 500 },
    );
  }

  // IMPORTANT: ceci est volontairement une démonstration. Ne pas exposer de secrets comme ça en production.
  return NextResponse.json({ mot_de_passe: motDePasse });
}

