"use client";

import { useState } from "react";
import { GitBranch, ChevronRight, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";

type Filter = "all" | "java" | "devops";

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All Projects" },
  { value: "java", label: "Java / Backend" },
  { value: "devops", label: "DevOps / Cloud" },
];

export function ProjectsSection() {
  const [active, setActive] = useState<Filter>("all");

  const visible = projects.filter(
    (p) => active === "all" || p.track.includes(active)
  );

  return (
    <section id="projects" className="py-24 border-t border-[hsl(var(--border))]">
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-mono text-xs text-[hsl(var(--teal))] mb-2">// projects/</p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Projects</h2>
        <p className="text-[hsl(var(--muted-foreground))] mb-8 max-w-xl">
          End-to-end systems — infrastructure, pipelines, and the DevSecOps checks around them.
        </p>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2 mb-10">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setActive(f.value)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border",
                active === f.value
                  ? "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] border-[hsl(var(--primary))] shadow-sm"
                  : "border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))] hover:border-[hsl(var(--teal)/0.5)] hover:text-[hsl(var(--foreground))]"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {visible.map((proj) => (
            <div
              key={proj.title}
              className="group rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Top row */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <Badge variant="green" className="text-[10px] font-mono">
                  <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--green))] inline-block" />
                  {proj.badge}
                </Badge>
                {/* Track labels */}
                <div className="flex gap-1">
                  {proj.track.map((t) => (
                    <span
                      key={t}
                      className={cn(
                        "text-[10px] font-mono px-2 py-0.5 rounded-full border",
                        t === "java"
                          ? "bg-[hsl(var(--teal-soft))] text-[hsl(var(--teal))] border-[hsl(var(--teal)/0.2)]"
                          : "bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))] border-[hsl(var(--border))]"
                      )}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold leading-tight mb-0.5">{proj.title}</h3>
              <p className="text-sm text-[hsl(var(--teal))] font-medium mb-4">{proj.subtitle}</p>

              {/* Stack chips */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {proj.stack.map((s) => (
                  <span
                    key={s}
                    className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))] border border-[hsl(var(--border))]"
                  >
                    {s}
                  </span>
                ))}
              </div>

              {/* Bullets */}
              <ul className="space-y-2.5 flex-1 mb-5">
                {proj.bullets.map((b, i) => (
                  <li key={i} className="flex gap-2 text-sm text-[hsl(var(--muted-foreground))]">
                    <ChevronRight className="h-4 w-4 flex-shrink-0 text-[hsl(var(--teal))] mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              {/* Footer link */}
              {proj.github ? (
                <a
                  href={proj.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[hsl(var(--teal))] hover:underline mt-auto pt-4 border-t border-[hsl(var(--border))]"
                >
                  <GitBranch className="h-3.5 w-3.5" />
                  View on GitHub
                  <ExternalLink className="h-3 w-3 ml-0.5 opacity-60" />
                </a>
              ) : (
                <div className="mt-auto pt-4 border-t border-[hsl(var(--border))]">
                  <span className="font-mono text-xs text-[hsl(var(--muted-foreground)/0.5)]">
                    private repository
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
