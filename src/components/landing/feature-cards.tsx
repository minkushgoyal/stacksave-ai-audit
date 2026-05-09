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
    <section id="features" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="What StackSave reviews"
          title="Everything that quietly inflates AI spend."
          description="Startups move fast, trial tools freely, and ship AI features quickly. StackSave brings the spending picture back into focus."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <Card
                key={feature.title}
                className="rounded-md border-border/80 bg-card/80 py-5 shadow-sm transition-colors hover:border-emerald-500/35"
              >
                <CardHeader className="gap-4 px-5">
                  <div className="flex size-10 items-center justify-center rounded-md border border-border bg-background">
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
                  <div className="h-1.5 rounded-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-amber-400 opacity-80" />
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
