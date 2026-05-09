import {
  BadgeDollarSign,
  CalendarClock,
  FileChartColumn,
  Fingerprint,
  KeyRound,
  Layers3,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SectionHeading } from "@/components/landing/section-heading";

const features = [
  {
    title: "Subscription inventory",
    description:
      "See every AI tool, plan, owner, renewal date, and seat count in one clean workspace.",
    icon: Layers3,
  },
  {
    title: "API usage audit",
    description:
      "Review token spend, inactive keys, model drift, and workloads that should use lower-cost tiers.",
    icon: KeyRound,
  },
  {
    title: "Owner mapping",
    description:
      "Tie every subscription and key back to a team owner so savings decisions are easy to route.",
    icon: Fingerprint,
  },
  {
    title: "Renewal calendar",
    description:
      "Spot upcoming renewals early, with recommended cancellation and downgrade windows.",
    icon: CalendarClock,
  },
  {
    title: "Spend policy",
    description:
      "Turn audit findings into practical rules for new tools, approvals, and API usage hygiene.",
    icon: BadgeDollarSign,
  },
  {
    title: "Executive report",
    description:
      "Share a crisp savings plan with finance, founders, and team leads without extra cleanup.",
    icon: FileChartColumn,
  },
];

export function FeatureCards() {
  return (
    <section
      id="features"
      className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-18 lg:px-8"
    >
      <div className="absolute right-0 top-10 -z-10 h-72 w-72 rounded-full bg-cyan-500/[0.055] blur-3xl" />
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="What StackSave reviews"
          title="Everything that quietly inflates AI spend."
          description="Startups move fast, trial tools freely, and ship AI features quickly. StackSave brings the spending picture back into focus."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <Card
                key={feature.title}
                className="rounded-md border-border/75 bg-card/85 py-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/35 hover:bg-card hover:shadow-xl hover:shadow-foreground/[0.07]"
              >
                <CardHeader className="gap-5 px-5">
                  <div className="flex size-11 items-center justify-center rounded-md border border-emerald-500/20 bg-gradient-to-br from-emerald-500/12 to-cyan-500/8 shadow-sm transition-transform duration-300 group-hover/card:-translate-y-0.5">
                    <Icon className="size-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                    <CardDescription className="mt-2 leading-6">
                      {feature.description}
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="px-5">
                  <div className="h-1 rounded-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-amber-400 opacity-60 transition-opacity duration-300 group-hover/card:opacity-100" />
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
