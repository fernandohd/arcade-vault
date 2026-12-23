"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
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
  const router = useRouter();
  const hydrated = useRef(false);

  const [route, setRoute] = useState<Route>(() => {
    if (typeof location === "undefined") return { name: "home" };
    const h = location.hash.replace(/^#/, "");
    try {
      if (h) return JSON.parse(decodeURIComponent(h));
    } catch {}
    return { name: "home" };
  });

  // Write the hash only once after the first client-side render so the
  // initial server-rendered HTML isn't rewritten into an ugly encoded hash.
  useEffect(() => {
    if (typeof location === "undefined") return;
    // Skip the initial mount write so the URL stays clean on first load
    // (no encoded hash appended to / or /games).
    if (!hydrated.current) {
      hydrated.current = true;
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    const current = location.hash.replace(/^#/, "");
    const desired = encodeURIComponent(JSON.stringify(route));
    if (current !== desired) {
      location.hash = desired;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [route]);

  const navigate = (r: Route) => {
    // Cross-page navigation: go between / and /games via Next.js router.
    if (r.name === "biblioteca" && window.location.pathname === "/") {
      router.push("/games");
      return;
    }
    if (r.name === "home" && window.location.pathname === "/games") {
      router.push("/");
      return;
    }
    setRoute(r);
  };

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
        {route.name === "home" ? homeSection : screen}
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