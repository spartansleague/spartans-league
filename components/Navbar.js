"use client";

import Image from "next/image";
import Link from "next/link";
import { contact } from "@/data/leagueData";
import ThemeToggle from "@/components/ThemeToggle";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/quienes-somos", label: "Quiénes somos" },
  { href: "/torneos", label: "Torneos" },
  { href: "/basketball", label: "Basketball" },
  { href: "/partidos", label: "Partidos" },
  { href: "/estadisticas", label: "Estadísticas" },
  { href: "/informacion", label: "Información y reglas" },
  { href: "/contacto", label: "Contacto" },
];

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar container">
        <Link href="/" className="brand" aria-label="Spartans League inicio">
          <Image src="/spartans-logo.png" alt="Spartans League" width={64} height={64} priority />
          <span>Spartans League</span>
        </Link>

        <div className="nav-links desktop-nav">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="nav-actions desktop-nav">
          <ThemeToggle />
          <a className="nav-youtube" href={contact.youtubeLink} target="_blank" rel="noreferrer">
            YouTube
          </a>
          <a className="nav-cta" href={contact.whatsappLink} target="_blank" rel="noreferrer">
            Inscribir equipo
          </a>
        </div>
        <details className="mobile-menu">
          <summary aria-label="Abrir menú de navegación"><span></span><span></span><span></span></summary>
          <div className="mobile-menu-panel" onClick={(event) => { if (event.target.closest("a")) event.currentTarget.closest("details").removeAttribute("open"); }}>
            {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
            <a href={contact.youtubeLink} target="_blank" rel="noreferrer">YouTube</a>
            <a className="primary-btn" href={contact.whatsappLink} target="_blank" rel="noreferrer">Inscribir equipo</a>
            <ThemeToggle />
          </div>
        </details>
      </nav>
    </header>
  );
}
