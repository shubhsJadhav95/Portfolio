"use client";

import { Mail, Link2, GitBranch, ExternalLink, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { siteConfig, metrics, summaries } from "@/lib/data";

export function HeroSection() {
  return (
    <section
      id="overview"
      className="relative min-h-screen flex flex-col justify-center pt-20 pb-16 overflow-hidden"
    >
      {/* subtle grid background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(hsl(var(--teal)/0.07) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      {/* top-right glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-32 h-[500px] w-[500px] rounded-full opacity-20 blur-3xl -z-10"
        style={{ background: "hsl(var(--teal))" }}
      />

      <div className="mx-auto w-full max-w-6xl px-6">
        {/* Status pill */}
        <div className="animate-fade-up mb-6">
          <Badge variant="green" className="gap-2 py-1.5 px-3">
            <span className="h-2 w-2 rounded-full bg-[hsl(var(--green))] pulse-dot inline-block" />
            <span className="font-mono text-xs">{siteConfig.status}</span>
          </Badge>
        </div>

        {/* Name */}
        <h1 className="animate-fade-up delay-100 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08] mb-4">
          {siteConfig.name}
        </h1>

        {/* Dual-role badge row */}
        <div className="animate-fade-up delay-200 flex flex-wrap gap-2 mb-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[hsl(var(--teal)/0.4)] bg-[hsl(var(--teal-soft))] px-4 py-1.5 text-sm font-semibold text-[hsl(var(--teal))]">
            <span className="font-mono text-xs opacity-60">01</span> Java &amp; Microservices Developer
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--muted))] px-4 py-1.5 text-sm font-semibold text-[hsl(var(--foreground))]">
            <span className="font-mono text-xs opacity-60">02</span> DevOps &amp; Cloud Engineer
          </span>
        </div>

        {/* Summary — two paragraphs in a grid */}
        <div className="animate-fade-up delay-300 grid md:grid-cols-2 gap-4 mb-8 max-w-4xl">
          <div className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5">
            <p className="font-mono text-xs text-[hsl(var(--teal))] mb-2">// java_developer.summary</p>
            <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
              {summaries.java}
            </p>
          </div>
          <div className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5">
            <p className="font-mono text-xs text-[hsl(var(--muted-foreground))] mb-2">// devops_engineer.summary</p>
            <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
              {summaries.devops}
            </p>
          </div>
        </div>

        {/* Contact links */}
        <div className="animate-fade-up delay-400 flex flex-wrap gap-3 mb-14">
          <a href={`mailto:${siteConfig.email}`}>
            <Button variant="default" className="gap-2 rounded-full">
              <Mail className="h-4 w-4" />
              {siteConfig.email}
            </Button>
          </a>
          <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" className="gap-2 rounded-full">
              <Link2 className="h-4 w-4" />
              LinkedIn
            </Button>
          </a>
          <a href={siteConfig.github} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" className="gap-2 rounded-full">
              <GitBranch className="h-4 w-4" />
              GitHub
            </Button>
          </a>
          <a href={siteConfig.portfolio} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" className="gap-2 rounded-full">
              <ExternalLink className="h-4 w-4" />
              Portfolio
            </Button>
          </a>
        </div>

        {/* Metrics strip */}
        <div className="animate-fade-up delay-500 grid grid-cols-2 md:grid-cols-4 gap-px rounded-xl overflow-hidden border border-[hsl(var(--border))] bg-[hsl(var(--border))]">
          {metrics.map((m) => (
            <div
              key={m.value}
              className="bg-[hsl(var(--card))] px-6 py-5 flex flex-col gap-1"
            >
              <span className="font-mono text-2xl md:text-3xl font-bold text-[hsl(var(--teal))]">
                {m.value}
              </span>
              <span className="text-sm text-[hsl(var(--muted-foreground))] leading-snug">
                {m.label}
              </span>
              <span className="font-mono text-[11px] text-[hsl(var(--muted-foreground)/0.6)] mt-1">
                {m.source}
              </span>
            </div>
          ))}
        </div>

        {/* Scroll cue */}
        <div className="animate-fade-up delay-500 mt-12 flex justify-center">
          <a
            href="#skills"
            aria-label="Scroll to skills"
            className="flex flex-col items-center gap-1 text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors"
          >
            <span className="font-mono text-xs">scroll</span>
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
