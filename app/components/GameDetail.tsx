"use client";

import type { Game } from "@/lib/data";

export interface GameDetailProps {
  id: string;
  navigate: (r: { name: string; id?: string }) => void;
}

export function GameDetail({ id, navigate }: GameDetailProps) {
  const game: Game | undefined = GAMES.find((g) => g.id === id);
  if (!game) return null;

  return (
    <section className="av-detail fade-in">
      <div>
        <div className="detail-cover">
          <div className={`cover-bg ${game.cover}`}></div>
        </div>
        <div className="detail-info">
          <div className="detail-tags">
            <span>{game.cat}</span>
            <span>1 JUGADOR</span>
            <span>TECLADO / TÁCTIL</span>
            <span>RETRO 1985</span>
          </div>
          <h2 className="neon-cyan">{game.title}</h2>
          <p>{game.long}</p>
        </div>
      </div>
    </section>
  );
}
