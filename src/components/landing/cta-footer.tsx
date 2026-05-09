import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CtaFooter() {
  return (
    <footer
      id="cta"
      className="relative overflow-hidden border-t border-border/70 bg-[#080b0a] px-4 py-16 text-white sm:px-6 lg:px-8"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_20%,oklch(0.74_0.15_160/0.2),transparent_30%),radial-gradient(circle_at_86%_18%,oklch(0.74_0.13_225/0.16),transparent_28%)]" />
      <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent" />
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="relative max-w-3xl">
          <Badge
            variant="outline"
            className="h-7 border-white/20 bg-white/10 text-white"
          >
            <ShieldCheck data-icon="inline-start" />
            Built for responsible AI operations
          </Badge>
          <h2 className="mt-5 text-3xl font-semibold leading-tight text-balance sm:text-[2.75rem]">
            Give every AI dollar a job.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
            Turn messy AI spend into a clean action plan for cancellations,
            downgrades, owner follow-up, and API optimization before the next
            runway review.
          </p>
        </div>
        <div className="relative flex flex-col gap-3 sm:flex-row lg:justify-end">
          <Link
            href="mailto:hello@stacksave.ai?subject=StackSave%20audit"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 bg-white px-5 text-[#080b0a] shadow-xl shadow-emerald-500/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/92 hover:shadow-2xl hover:shadow-emerald-500/25"
            )}
          >
            Request audit
            <ArrowRight data-icon="inline-end" />
          </Link>
          <Link
            href="#features"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 border-white/20 bg-white/[0.03] px-5 text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10 hover:text-white"
            )}
          >
            Review features
          </Link>
        </div>
      </div>
      <div className="relative mx-auto mt-12 flex max-w-7xl flex-col gap-3 border-t border-white/15 pt-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
        <p>StackSave</p>
        <p>AI subscription and API usage audits for startups.</p>
      </div>
    </footer>
  );
}
