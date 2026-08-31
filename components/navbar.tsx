"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/data";

const navLinks = [
  { label: "Overview", href: "#overview" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-[hsl(var(--background)/0.92)] backdrop-blur-md border-b border-[hsl(var(--border))] shadow-sm"
            : "bg-transparent"
        )}
      >
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          {/* Logo */}
          <Link
            href="#overview"
            className="font-mono text-sm font-semibold flex items-center gap-2 tracking-tight"
          >
            <span className="h-2 w-2 rounded-full bg-[hsl(var(--green))] pulse-dot inline-block" />
            <span className="text-[hsl(var(--foreground))]">SJ</span>
            <span className="text-[hsl(var(--muted-foreground))]">·</span>
            <span className="text-[hsl(var(--teal))]">devops.log</span>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="px-3 py-2 text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors rounded-md hover:bg-[hsl(var(--accent))]"
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href={siteConfig.resumeDevOps}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex"
            >
              <Button size="sm" className="gap-1.5 font-mono text-xs">
                Resume <ExternalLink className="h-3 w-3" />
              </Button>
            </a>
            {/* Mobile menu toggle */}
            <button
              className="lg:hidden p-2 rounded-md hover:bg-[hsl(var(--accent))] transition-colors"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-40 lg:hidden transition-all duration-300",
          open ? "pointer-events-auto" : "pointer-events-none"
        )}
      >
        {/* Backdrop */}
        <div
          className={cn(
            "absolute inset-0 bg-black/40 transition-opacity duration-300",
            open ? "opacity-100" : "opacity-0"
          )}
          onClick={close}
        />
        {/* Panel */}
        <div
          className={cn(
            "absolute right-0 top-0 h-full w-72 bg-[hsl(var(--card))] shadow-xl transition-transform duration-300 flex flex-col",
            open ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between px-6 h-16 border-b border-[hsl(var(--border))]">
            <span className="font-mono text-sm font-semibold text-[hsl(var(--teal))]">
              navigation
            </span>
            <button onClick={close} className="p-1 rounded-md hover:bg-[hsl(var(--accent))]">
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-col gap-1 p-4 flex-1">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={close}
                className="px-4 py-3 text-base font-medium rounded-lg hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--foreground))] text-[hsl(var(--muted-foreground))] transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="p-4 border-t border-[hsl(var(--border))]">
            <a
              href={siteConfig.resumeDevOps}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Button className="w-full gap-2 font-mono text-sm" onClick={close}>
                Download Resume <ExternalLink className="h-4 w-4" />
              </Button>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
