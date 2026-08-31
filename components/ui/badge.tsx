import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default:
          "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]",
        secondary:
          "bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))]",
        outline:
          "border border-[hsl(var(--border))] text-[hsl(var(--foreground))]",
        teal: "bg-[hsl(var(--teal-soft))] text-[hsl(var(--teal))] border border-[hsl(var(--teal)/0.2)]",
        green:
          "bg-[hsl(var(--green-soft))] text-[hsl(var(--green))] border border-[hsl(var(--green)/0.25)]",
        mono: "bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))] font-mono text-[11px]",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
