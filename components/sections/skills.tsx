"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { skillCategories } from "@/lib/data";
import { cn } from "@/lib/utils";

type Filter = "all" | "java" | "devops";

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All Skills" },
  { value: "java", label: "Java Developer" },
  { value: "devops", label: "DevOps & Cloud" },
];

export function SkillsSection() {
  const [active, setActive] = useState<Filter>("all");

  const visible = skillCategories.filter(
    (c) => active === "all" || c.track === active || c.track === "both"
  );

  return (
    <section id="skills" className="py-24 border-t border-[hsl(var(--border))]">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <p className="font-mono text-xs text-[hsl(var(--teal))] mb-2">// skills.yaml</p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Toolchain</h2>
        <p className="text-[hsl(var(--muted-foreground))] mb-8 max-w-xl">
          What I reach for day to day — filtered by role.
        </p>

        {/* Filter tabs */}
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

        {/* Skills grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visible.map((cat) => (
            <div
              key={cat.key}
              className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 flex flex-col gap-3 hover:shadow-md transition-shadow duration-200"
            >
              {/* Category header */}
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-[hsl(var(--muted-foreground))]">
                  <span className="text-[hsl(var(--teal)/0.7)]">key:</span>{" "}
                  {cat.key}
                </span>
                <span
                  className={cn(
                    "text-[10px] font-mono px-2 py-0.5 rounded-full border",
                    cat.track === "java"
                      ? "bg-[hsl(var(--teal-soft))] text-[hsl(var(--teal))] border-[hsl(var(--teal)/0.2)]"
                      : cat.track === "devops"
                      ? "bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))] border-[hsl(var(--border))]"
                      : "bg-[hsl(var(--green-soft))] text-[hsl(var(--green))] border-[hsl(var(--green)/0.25)]"
                  )}
                >
                  {cat.track === "both" ? "java + devops" : cat.track}
                </span>
              </div>
              <p className="text-sm font-semibold text-[hsl(var(--foreground))]">
                {cat.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {cat.chips.map((chip) => (
                  <Badge key={chip} variant="mono">
                    {chip}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
