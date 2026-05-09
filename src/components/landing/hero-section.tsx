import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  CircleDollarSign,
  Gauge,
  Sparkles,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const auditRows = [
  { label: "Unused seats", value: "$3,240", accent: "bg-emerald-500" },
  { label: "Duplicate copilots", value: "$2,180", accent: "bg-cyan-500" },
  { label: "Idle API keys", value: "$1,460", accent: "bg-amber-500" },
];

const stats = [
  "Subscriptions mapped",
  "API usage reviewed",
  "Finance-ready report",
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border/70">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_16%,oklch(0.82_0.14_160/0.18),transparent_30%),radial-gradient(circle_at_78%_18%,oklch(0.74_0.13_225/0.14),transparent_31%),radial-gradient(circle_at_50%_92%,oklch(0.83_0.12_78/0.11),transparent_26%),linear-gradient(180deg,var(--background),var(--background))]" />
      <div className="absolute left-1/2 top-20 -z-10 h-48 w-[42rem] -translate-x-1/2 rounded-full bg-emerald-500/[0.055] blur-3xl" />
      <div className="mx-auto grid min-h-[calc(100svh-4rem)] w-full max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[0.96fr_0.9fr] lg:px-8 lg:py-18">
        <div className="max-w-2xl">
          <Badge
            variant="outline"
            className="h-7 gap-1.5 border-emerald-500/25 bg-emerald-500/10 px-3 text-emerald-700 shadow-sm shadow-emerald-500/10 dark:text-emerald-300"
          >
            <Sparkles data-icon="inline-start" />
            AI spend audit for lean teams
          </Badge>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight text-balance sm:text-5xl lg:text-6xl">
            Cut AI spend before it cuts runway.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
            StackSave gives founders and operators a fast, finance-ready view of
            wasted AI subscriptions, unused seats, duplicate tools, and API
            usage that quietly eats runway.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#cta"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-11 px-5 shadow-lg shadow-emerald-500/15 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-500/20"
              )}
            >
              Get a spend audit
              <ArrowRight data-icon="inline-end" />
            </Link>
            <Link
              href="#savings"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 border-border/80 bg-background/70 px-5 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/20 hover:bg-muted/70"
              )}
            >
              View savings example
            </Link>
          </div>
          <div className="mt-7 grid max-w-xl gap-3 text-sm text-muted-foreground sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat} className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-emerald-500" />
                <span>{stat}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="absolute -inset-5 -z-10 rounded-xl bg-gradient-to-br from-emerald-500/18 via-cyan-500/12 to-amber-500/16 blur-2xl" />
          <div className="overflow-hidden rounded-md border border-border/80 bg-card/95 shadow-2xl shadow-foreground/10 backdrop-blur">
            <div className="flex items-center justify-between border-b border-border/70 bg-muted/35 px-5 py-4">
              <div>
                <p className="text-sm font-medium">AI Spend Audit</p>
                <p className="text-xs text-muted-foreground">
                  May runway review
                </p>
              </div>
              <Badge variant="secondary" className="h-6">
                28% waste flagged
              </Badge>
            </div>

            <div className="grid gap-4 p-4 sm:p-5">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-md border border-border bg-background/85 p-4 shadow-sm">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CircleDollarSign className="size-4 text-emerald-500" />
                    Monthly AI spend
                  </div>
                  <p className="mt-3 text-3xl font-semibold tabular-nums">
                    $17,420
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Across 19 tools and 8 API keys
                  </p>
                </div>
                <div className="rounded-md border border-emerald-500/25 bg-emerald-500/[0.06] p-4 shadow-sm">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Gauge className="size-4 text-cyan-500" />
                    Actionable savings
                  </div>
                  <p className="mt-3 text-3xl font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                    $6,880
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Clear owners and next steps
                  </p>
                </div>
              </div>

              <div className="rounded-md border border-border bg-background/85 p-4 shadow-sm">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm font-medium">Top opportunities</p>
                  <span className="text-xs text-muted-foreground">
                    Estimated monthly
                  </span>
                </div>
                <div className="space-y-4">
                  {auditRows.map((row) => (
                    <div key={row.label}>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">
                          {row.label}
                        </span>
                        <span className="font-medium tabular-nums">
                          {row.value}
                        </span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-muted">
                        <div
                          className={cn("h-full rounded-full", row.accent)}
                          style={{
                            width:
                              row.label === "Unused seats"
                                ? "78%"
                                : row.label === "Duplicate copilots"
                                  ? "58%"
                                  : "42%",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
