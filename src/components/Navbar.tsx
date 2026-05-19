import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { useState } from "react";
import Logo from "../assets/evolvegitLogo.png";

const links = [
  { href: "#services", label: "Services" },
  { href: "#idcard", label: "ID Card" },
  { href: "#features", label: "Features" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border"
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-bold text-lg">
          {import.meta.env.VITE_MODE !== "development" && (
            <span className="w-9 h-9 rounded-xl bg-hero-gradient grid place-items-center text-brand-foreground p-1 shadow-glow">
              <img src={Logo} alt="EvolveGit Logo" />
            </span>
          )}
          <span className="text-gradient">
            {import.meta.env.VITE_MODE === "development"
              ? import.meta.env.VITE_TITLE || "EvolveGit"
              : "EvolveGit"}
          </span>
        </a>
        <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-brand transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <a
            href="/login"
            className="hidden md:inline-flex h-10 items-center rounded-full bg-hero-gradient px-5 text-sm font-semibold text-brand-foreground shadow-soft hover:shadow-glow transition-shadow"
          >
            Login
          </a>
          <a
            href="/register"
            className="hidden md:inline-flex h-10 items-center rounded-full bg-hero-gradient px-5 text-sm font-semibold text-brand-foreground shadow-soft hover:shadow-glow transition-shadow"
          >
            Get your ID
          </a>

          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg hover:bg-accent"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </nav>
      {open && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur">
          <ul className="px-6 py-4 space-y-3 text-sm font-medium">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-1"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.header>
  );
}
