import { Mail, Link2, GitBranch, Phone, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/data";

export function ContactSection() {
  return (
    <>
      <section
        id="contact"
        className="py-24 border-t border-[hsl(var(--border))] bg-[hsl(var(--muted)/0.3)]"
      >
        <div className="mx-auto max-w-6xl px-6 text-center">
          <p className="font-mono text-xs text-[hsl(var(--teal))] mb-3">// contact</p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 max-w-2xl mx-auto">
            Let&apos;s build something together
          </h2>
          <p className="text-[hsl(var(--muted-foreground))] max-w-md mx-auto mb-10 leading-relaxed">
            I&apos;m open to Java developer roles, DevOps/Cloud engineer positions, and interesting
            freelance projects. Feel free to reach out.
          </p>

          {/* Primary CTA */}
          <div className="flex flex-wrap justify-center gap-3 mb-14">
            <a href={`mailto:${siteConfig.email}`}>
              <Button size="lg" className="gap-2 rounded-full">
                <Mail className="h-4 w-4" />
                {siteConfig.email}
              </Button>
            </a>
            <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="gap-2 rounded-full">
                <Link2 className="h-4 w-4" />
                Connect on LinkedIn
              </Button>
            </a>
          </div>

          {/* Secondary links */}
          <div className="flex flex-wrap justify-center gap-6">
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors"
            >
              <Phone className="h-4 w-4" />
              {siteConfig.phone}
            </a>
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors"
            >
              <GitBranch className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={siteConfig.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors"
            >
              <ExternalLink className="h-4 w-4" />
              Portfolio
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 border-t border-[hsl(var(--border))]">
        <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="font-mono text-xs text-[hsl(var(--muted-foreground))]">
            © {new Date().getFullYear()} {siteConfig.name}
          </span>
          <span className="font-mono text-xs text-[hsl(var(--muted-foreground))]">
            Built with Next.js · shadcn/ui · Tailwind CSS · Deployed on Vercel
          </span>
        </div>
      </footer>
    </>
  );
}
