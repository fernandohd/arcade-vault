"use client";

import { GAMES } from "@/lib/data";

type Navigate = (r: { name: string; id?: string }) => void;

export interface LibraryProps {
  navigate: Navigate;
}

export function Library({ navigate }: LibraryProps) {
  return (
    <section className="fade-in">
      <div className="av-hero">
        <h1 className="flicker">ARCADE VAULT</h1>
        <div className="sub">
          INSERTA UNA MONEDA PARA JUGAR <span className="blink">_</span>
        </div>
      </div>
      <div className="av-grid">
        {GAMES.map((g) => (
          <div key={g.id} className="card">
            <div className="cover">
              <div className={`cover-bg ${g.cover}`}></div>
              <div className="label">{g.cat}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
