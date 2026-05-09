import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CtaFooter() {
  return (
    <footer
      id="cta"
      className="border-t border-border/70 bg-foreground px-4 py-16 text-background sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="max-w-3xl">
          <Badge
            variant="outline"
            className="h-7 border-background/20 bg-background/10 text-background"
          >
            <ShieldCheck data-icon="inline-start" />
            Built for responsible AI operations
          </Badge>
          <h2 className="mt-5 text-3xl font-semibold text-balance sm:text-5xl">
            Give every AI dollar a job.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-background/70 sm:text-lg">
            Use StackSave to turn messy AI spend into a clean action plan for
            cancellations, downgrades, owner follow-up, and API optimization.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
          <Link
            href="mailto:hello@stacksave.ai?subject=StackSave%20audit"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 bg-background px-5 text-foreground hover:bg-background/90"
            )}
          >
            Request audit
            <ArrowRight data-icon="inline-end" />
          </Link>
          <Link
            href="#features"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 border-background/20 bg-transparent px-5 text-background hover:bg-background/10 hover:text-background"
            )}
          >
            Review features
          </Link>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-3 border-t border-background/15 pt-6 text-sm text-background/55 sm:flex-row sm:items-center sm:justify-between">
        <p>StackSave</p>
        <p>AI subscription and API usage audits for startups.</p>
      </div>
    </footer>
  );
}
