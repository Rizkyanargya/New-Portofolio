import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router";
import { Menu, X } from "lucide-react";
import { profile } from "../../data/profile";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-paper/95 backdrop-blur-md border-b border-ink/15"
          : "bg-paper border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
        {/* Wordmark */}
        <Link
          to="/"
          className="font-display text-lg font-bold tracking-tight text-ink flex items-center gap-2"
          onClick={() => setMobileOpen(false)}
        >
          <span className="inline-block w-3 h-3 bg-lime border border-ink" />
          {profile.wordmark}
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `font-mono text-xs uppercase tracking-widest transition-colors px-2 py-1 ${
                  isActive
                    ? "bg-lime text-ink font-bold border border-ink"
                    : "text-muted hover:text-ink"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden p-2 border border-ink text-ink hover:bg-lime transition-colors"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <nav className="md:hidden bg-paper border-t border-b border-ink px-6 py-6 flex flex-col gap-3">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `font-mono text-sm uppercase tracking-widest py-3 px-4 border transition-colors ${
                  isActive
                    ? "bg-lime text-ink font-bold border-ink"
                    : "border-ink/15 text-ink hover:bg-ink hover:text-paper"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}