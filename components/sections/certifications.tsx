import { BadgeCheck, ExternalLink } from "lucide-react";
import { certifications } from "@/lib/data";

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-24 border-t border-[hsl(var(--border))]">
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-mono text-xs text-[hsl(var(--teal))] mb-2">// certifications.log</p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Certifications</h2>
        <p className="text-[hsl(var(--muted-foreground))] mb-10 max-w-xl">
          Structured learning to complement hands-on project work.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert) => (
            <a
              key={cert.name}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 flex items-start gap-4 hover:border-[hsl(var(--teal)/0.5)] hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              {/* Icon */}
              <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-[hsl(var(--teal-soft))] flex items-center justify-center">
                <BadgeCheck className="h-5 w-5 text-[hsl(var(--teal))]" />
              </div>

              {/* Text */}
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm leading-snug group-hover:text-[hsl(var(--teal))] transition-colors">
                  {cert.name}
                </p>
                <p className="font-mono text-xs text-[hsl(var(--muted-foreground))] mt-1">
                  {cert.issuer}
                </p>
              </div>

              {/* External icon */}
              <ExternalLink className="h-4 w-4 flex-shrink-0 text-[hsl(var(--muted-foreground))] opacity-40 group-hover:opacity-100 group-hover:text-[hsl(var(--teal))] transition-all mt-0.5" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
