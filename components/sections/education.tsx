import { GraduationCap } from "lucide-react";
import { education } from "@/lib/data";

export function EducationSection() {
  return (
    <section
      id="education"
      className="py-24 border-t border-[hsl(var(--border))] bg-[hsl(var(--muted)/0.3)]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-mono text-xs text-[hsl(var(--teal))] mb-2">// education.log</p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Education</h2>
        <p className="text-[hsl(var(--muted-foreground))] mb-10 max-w-xl">
          Academic foundation alongside hands-on project work.
        </p>

        <div className="flex flex-col gap-4">
          {education.map((edu, i) => (
            <div
              key={i}
              className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hover:shadow-md hover:border-[hsl(var(--teal)/0.4)] transition-all duration-200"
            >
              {/* Icon + Info */}
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-[hsl(var(--teal-soft))] flex items-center justify-center">
                  <GraduationCap className="h-5 w-5 text-[hsl(var(--teal))]" />
                </div>
                <div>
                  <h3 className="font-semibold text-base leading-tight">
                    {edu.institution}
                  </h3>
                  <p className="font-mono text-xs text-[hsl(var(--muted-foreground))] mt-0.5">
                    {edu.location}
                  </p>
                  <p className="text-sm text-[hsl(var(--muted-foreground))] mt-1">
                    {edu.degree}
                  </p>
                </div>
              </div>

              {/* Score + Year */}
              <div className="sm:text-right flex-shrink-0">
                <span className="font-mono text-lg font-bold text-[hsl(var(--teal))] block">
                  {edu.score}
                </span>
                <span className="font-mono text-xs text-[hsl(var(--muted-foreground))]">
                  {edu.year}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
