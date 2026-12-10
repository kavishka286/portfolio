"use client";
import { useState, useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";
const links = [
  ["About", "about"],
  ["Experience", "experience"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Research", "research"],
];
export function Navigation() {
  const [open, setOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header className="site-header">
      <div className="container nav-shell">
        <a
          className="brand"
          href="#home"
          aria-label="Kavishka Senavirathna — home"
        >
          <span>
            KS<span className="brand-dot">.</span>
          </span>
          <span className="brand-name">
            Kavishka
            <br />
            <small>Software Engineer</small>
          </span>
        </a>
        <nav
          aria-label="Main navigation"
          id="main-navigation"
          className={open ? "main-nav is-open" : "main-nav"}
        >
          {links.map(([name, id]) => (
            <a href={`#${id}`} key={id} onClick={() => setOpen(false)}>
              {name}
            </a>
          ))}
          <a
            className="nav-contact"
            href="#contact"
            onClick={() => setOpen(false)}
          >
            Let's connect <ArrowUpRight size={15} />
          </a>
        </nav>
        <div className="nav-controls">
          <button
            className="icon-button theme-toggle"
            aria-label={
              mounted && resolvedTheme === "dark"
                ? "Switch to light theme"
                : "Switch to dark theme"
            }
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            disabled={!mounted}
          >
            {mounted && resolvedTheme === "dark" ? (
              <Sun size={19} />
            ) : (
              <Moon size={19} />
            )}
          </button>
          <button
            ref={toggle}
            className="icon-button menu-toggle"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-controls="main-navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}
