"use client";

import { useMemo } from "react";
import { GAMES } from "@/lib/data";

export interface GameDetailProps {
  id: string;
  navigate: (r: { name: string; id?: string }) => void;
}

function seededScores(seed: string, count: number) {
  let s = seed.length; // simple hash from string
  const rand = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const used = new Set<string>();
  const rows: Array<{ rank: number; name: string; score: number; date: string }> = [];
  for (let i = 0; i < count; i++) {
    let name;
    do {
      const idx = Math.floor(rand() * 20);
      name = ["PX_KAI", "NEONFOX", "Z3R0COOL", "M00NRYU", "VAULT_07", "GLITCHA", "ATARI_KID", "CYBER_LU", "MAGENTA88", "SCANLINE", "BIT_LORD", "ARKADYA", "DROID_X", "RGB_QUEEN", "PIXEL_DAD", "RETROVIRA", "VECTORX", "JOY_STK"][idx];
    } while (used.has(name) && used.size < 20);
    used.add(name);
    const base = 50000 + Math.floor(rand() * 250000);
    const score = base - i * Math.floor(2000 + rand() * 4000);
    const day = String(1 + Math.floor(rand() * 28)).padStart(2, "0");
    const mon = String(1 + Math.floor(rand() * 12)).padStart(2, "0");
    rows.push({ rank: i + 1, name, score: Math.max(score, 1000), date: `${day}/${mon}/2026` });
  }
  return rows.sort((a, b) => b.score - a.score).map((r, i) => ({ ...r, rank: i + 1 }));
}

export function GameDetail({ id, navigate }: GameDetailProps) {
  const game = useMemo(() => GAMES.find(g => g.id === id), [id]);
  const scores = useMemo(() => seededScores(id, 10), [id]);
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
          <div className="stat-strip">
            <div><div className="l">Partidas</div><div className="v">{game.plays}</div></div>
            <div><div className="l">Mejor global</div><div className="v" style={{ color: "var(--magenta)", textShadow: "0 0 6px rgba(255,0,110,0.5)" }}>{game.best.toLocaleString("es-ES")}</div></div>
            <div><div className="l">Dificultad</div><div className="v" style={{ color: "var(--yellow)", textShadow: "0 0 6px rgba(245,255,0,0.5)" }}>★ ★ ★ ☆ ☆</div></div>
          </div>
          <div className="detail-actions">
            <button className="btn xl pulse" onClick={() => {
              console.log("JUGAR AHORA: GamePlayer excluido del MVP -> se mantiene en GameDetail");
            }}>▶  JUGAR AHORA (Sandbox MVP)</button>
            <button className="btn ghost lg" onClick={() => navigate({ name: "biblioteca" })}>VOLVER AL VAULT</button>
          </div>

          {/* MVP Exclusión Message */}
          <div style={{
            gridColumn: "1 / -1",
            padding: "24px",
            background: "var(--bg-2)",
            border: "1px solid var(--magenta)",
            borderRadius: "12px",
            textAlign: "center",
            marginTop: "8px"
          }}>
            <div className="pixel" style={{ fontSize: 11, color: "var(--magenta)", marginBottom: 8 }}>
              ⚠️ MODO SANDBOX MVP
            </div>
            <p style={{ fontSize: 13, color: "var(--ink-faint)" }}>
              El componente {game.title} está excluido del alcance del MVP de Arcade Vault.
              Mejoras futuras incluirán el {game.title} completo con arena, enemigos, escalado de dificultad y sistemas de puntaje.
            </p>
          </div>
        </div>
      </div>

      <aside>
        <div className="leaderboard">
          <h3>MEJORES PUNTUACIONES</h3>
          {scores.map((r, i) => (
            <div key={r.name + i} className={`lb-row${i === 0 ? " top1" : i === 1 ? " top2" : i === 2 ? " top3" : ""}`}>
              <div className="rk">#{String(r.rank).padStart(2, "0")}</div>
              <div className="pl">{r.name}<div style={{ fontSize: 10, color: "var(--ink-faint)", letterSpacing: "0.1em" }}>{r.date}</div></div>
              <div className="sc">{r.score.toLocaleString("es-ES")}</div>
            </div>
          ))}
        </div>
      </aside>
    </section>
  );
}
