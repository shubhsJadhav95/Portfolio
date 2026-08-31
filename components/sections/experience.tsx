import { GitBranch, CheckCircle2, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { experiences } from "@/lib/data";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-24 border-t border-[hsl(var(--border))] bg-[hsl(var(--muted)/0.3)]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-mono text-xs text-[hsl(var(--teal))] mb-2">// experience.log</p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Experience</h2>
        <p className="text-[hsl(var(--muted-foreground))] mb-12 max-w-xl">
          Hands-on internship with a focus on shipping clean, tested services.
        </p>

        {/* Timeline */}
        <div className="relative pl-8">
          {/* Vertical line */}
          <div className="absolute left-2.5 top-2 bottom-2 w-px bg-gradient-to-b from-[hsl(var(--teal))] to-[hsl(var(--border))]" />

          {experiences.map((exp, i) => (
            <div key={i} className="relative mb-0">
              {/* Node */}
              <div className="absolute -left-[22px] top-1.5 h-4 w-4 rounded-full border-2 border-[hsl(var(--teal))] bg-[hsl(var(--background))]" />

              {/* Card */}
              <div className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 hover:shadow-lg transition-shadow duration-300">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 mb-1">
                  <div>
                    <h3 className="text-xl font-bold">{exp.company}</h3>
                    <p className="text-[hsl(var(--teal))] font-medium text-sm mt-0.5">
                      {exp.role}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-xs text-[hsl(var(--muted-foreground))] block">
                      {exp.period}
                    </span>
                    <span className="font-mono text-xs text-[hsl(var(--muted-foreground)/0.6)] block">
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Divider */}
                <div className="my-4 h-px bg-[hsl(var(--border))]" />

                {/* Sub-project card */}
                <div className="rounded-lg bg-[hsl(var(--muted)/0.5)] border border-[hsl(var(--border))] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="font-semibold text-base">{exp.project}</span>
                    <Badge variant="green" className="gap-1.5">
                      <CheckCircle2 className="h-3 w-3" />
                      {exp.badge}
                    </Badge>
                  </div>

                  <ul className="space-y-3">
                    {exp.bullets.map((b, j) => (
                      <li key={j} className="flex gap-2 text-sm text-[hsl(var(--muted-foreground))]">
                        <ChevronRight className="h-4 w-4 flex-shrink-0 text-[hsl(var(--teal))] mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.github && (
                    <a
                      href={exp.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-4 font-mono text-xs text-[hsl(var(--teal))] hover:underline"
                    >
                      <GitBranch className="h-3.5 w-3.5" />
                      View repository
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
