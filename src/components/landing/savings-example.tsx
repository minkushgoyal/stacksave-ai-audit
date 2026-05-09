import { ArrowDownRight, Check, Minus } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/landing/section-heading";

const savingsRows = [
  {
    item: "AI copilots and coding assistants",
    before: "$7,800",
    action: "Consolidate overlapping seats",
    after: "$4,900",
  },
  {
    item: "Chat and research workspaces",
    before: "$3,600",
    action: "Remove inactive users",
    after: "$2,150",
  },
  {
    item: "LLM API usage",
    before: "$6,020",
    action: "Route low-value jobs to efficient models",
    after: "$3,490",
  },
];

export function SavingsExample() {
  return (
    <section
      id="savings"
      className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-18 lg:px-8"
    >
      <div className="absolute bottom-12 left-1/4 -z-10 h-72 w-72 rounded-full bg-amber-400/[0.055] blur-3xl" />
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Savings example"
            title="A clearer way to protect runway."
            description="This illustrative monthly stack shows how recurring AI spend can shrink after owners, inactive usage, and model choices are reviewed."
          />
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <div className="rounded-md border border-border bg-muted/35 p-5 shadow-sm">
              <p className="text-sm text-muted-foreground">
                Monthly spend before
              </p>
              <p className="mt-2 text-3xl font-semibold tabular-nums">
                $17,420
              </p>
            </div>
            <div className="rounded-md border border-emerald-500/30 bg-emerald-500/10 p-5 shadow-lg shadow-emerald-500/10">
              <p className="text-sm text-emerald-700 dark:text-emerald-300">
                Potential monthly savings
              </p>
              <p className="mt-2 flex items-center gap-2 text-3xl font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                <ArrowDownRight className="size-6" />
                $6,880
              </p>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-md border border-border bg-card/95 shadow-2xl shadow-foreground/[0.07]">
          <div className="flex flex-col gap-3 border-b border-border bg-muted/35 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-medium">Example monthly stack</p>
              <p className="text-sm text-muted-foreground">
                Hypothetical audit summary for a startup AI budget
              </p>
            </div>
            <Badge
              variant="outline"
              className="h-7 w-fit border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
            >
              39% lower recurring spend
            </Badge>
          </div>

          <div className="divide-y divide-border">
            {savingsRows.map((row) => (
              <div
                key={row.item}
                className="grid gap-4 p-5 transition-colors duration-300 hover:bg-muted/30 md:grid-cols-[1.2fr_0.65fr_1fr_0.65fr] md:items-center"
              >
                <div>
                  <p className="font-medium">{row.item}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Current monthly category
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Before</p>
                  <p className="mt-1 font-semibold tabular-nums">
                    {row.before}
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="mt-0.5 flex size-5 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                    <Check className="size-3.5" />
                  </span>
                  <p className="text-sm leading-6 text-muted-foreground">
                    {row.action}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">After</p>
                  <p className="mt-1 font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                    {row.after}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-2 border-t border-border bg-background/80 p-5 text-sm leading-6 text-muted-foreground">
            <Minus className="size-4" />
            Actual recommendations depend on your tools, contracts, and usage
            patterns.
          </div>
        </div>
      </div>
    </section>
  );
}
