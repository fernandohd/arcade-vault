"use client";

import type { User } from "@/components/auth-context";

export interface HallOfFameProps {
  user: User | null;
  navigate: (r: { name: string; id?: string }) => void;
}

export function HallOfFame({ user, navigate }: HallOfFameProps) {
  return (
    <section className="av-hall fade-in">
      <div className="hall-head">
        <h1>SALÓN DE LA FAMA</h1>
        <p className="pixel" style={{ fontSize: 10 }}>
          LOS NOMBRES QUE NUNCA SE BORRAN DE LA PANTALLA
        </p>
      </div>
      <div style={{ textAlign: "center", marginTop: 32 }}>
        <button
          className="btn lg"
          onClick={() => navigate({ name: "biblioteca" })}
        >
          VOLVER A LA BIBLIOTECA
        </button>
      </div>
    </section>
  );
}
