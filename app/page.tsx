"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth-context";
import { Nav } from "@/components/Nav";
import { Auth } from "@/components/Auth";
import { Library } from "@/components/Library";
import { GameDetail } from "@/components/GameDetail";
import { HallOfFame } from "@/components/HallOfFame";
import { HomeVault } from "@/components/home-vault";

type Route = { name: string; id?: string };

export default function Home() {
  const { user, setUser } = useAuth();

  const [route, setRoute] = useState<Route>(() => {
    try {
      const h = typeof location !== "undefined" ? location.hash.replace(/^#/, "") : "";
      if (h) return JSON.parse(decodeURIComponent(h));
    } catch {}
    return { name: "biblioteca" };
  });

  useEffect(() => {
    if (typeof location === "undefined") return;
    location.hash = encodeURIComponent(JSON.stringify(route));
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [route]);

  const navigate = (r: Route) => setRoute(r);

  const handleLogin = (u: { name: string } | null) => {
    setUser(u);
    if (u) {
      try {
        localStorage.setItem("av_user", JSON.stringify(u));
      } catch {}
    } else {
      try {
        localStorage.removeItem("av_user");
      } catch {}
    }
  };

  const handleSignOut = () => {
    setUser(null);
    try {
      localStorage.removeItem("av_user");
    } catch {}
  };

  // Render the vault home at the top, then the regular content
  const homeSection = (
    <section className="home-vault-section fade-in">
      <HomeVault navigate={navigate} />
    </section>
  );

  let screen = null;
  if (route.name === "biblioteca") {
    screen = <Library navigate={navigate} />;
  } else if (route.name === "detalle") {
    screen = <GameDetail id={route.id ?? ""} navigate={navigate} />;
  } else if (route.name === "player") {
    screen = (
      <div style={{
        padding: "64px 32px",
        maxWidth: "1200px",
        margin: "32px auto",
        textAlign: "center",
        color: "var(--ink-dim)"
      }}>
        <h1 className="pixel" style={{ fontSize: 24, marginBottom: 16 }}>BOTÓN EN SANDBOX</h1>
        <p>
          Esta pantalla Placeholder explica que el componente de juego {route.id ?? "this game"} está excluido del MVP.
        </p>
        <button className="btn" onClick={() => navigate({ name: "biblioteca" })}>
          VOLVER A LA BIBLIOTECA
        </button>
      </div>
    );
  } else if (route.name === "auth") {
    screen = <Auth navigate={navigate} onLogin={handleLogin} />;
  } else if (route.name === "salon") {
    screen = <HallOfFame user={user} navigate={navigate} />;
  }

  return (
    <>
      <Nav route={route} navigate={navigate} user={user} onSignOut={handleSignOut} />
      <main className="av-main">
        {route.name === "home" || route.name === "biblioteca" ? (
          <>
            {homeSection}
            {screen}
          </>
        ) : (
          screen
        )}
      </main>
      <footer
        style={{
          borderTop: "1px solid var(--line)",
          padding: "20px 32px",
          textAlign: "center",
          color: "var(--ink-faint)",
          fontFamily: "var(--mono)",
          fontSize: 11,
          letterSpacing: "0.16em",
        }}
      >
        © 2026 ARCADE VAULT · HECHO CON PIXELES Y NEÓN · v2.6.0
      </footer>
    </>
  );
}