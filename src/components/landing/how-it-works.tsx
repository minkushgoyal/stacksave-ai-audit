import { ArrowRight, FileUp, ListChecks, Send } from "lucide-react";

import { SectionHeading } from "@/components/landing/section-heading";

const steps = [
  {
    title: "Import your stack",
    description:
      "Start with billing exports, tool lists, invoices, and API usage reports your team already has.",
    icon: FileUp,
  },
  {
    title: "Prioritize waste",
    description:
      "StackSave groups findings by owner, urgency, savings size, and confidence so the path is obvious.",
    icon: ListChecks,
  },
  {
    title: "Send the plan",
    description:
      "Walk into the next finance check-in with clear actions, expected savings, and responsible teams.",
    icon: Send,
  },
];

export function HowItWorks() {
  return (
    <section
      id="workflow"
      className="relative overflow-hidden border-y border-border/70 bg-muted/25 px-4 py-16 sm:px-6 sm:py-18 lg:px-8"
    >
      <div className="absolute left-8 top-8 -z-10 h-64 w-64 rounded-full bg-emerald-500/[0.045] blur-3xl" />
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="How it works"
          title="A focused audit, not another system to maintain."
          description="StackSave is designed for founders, finance leads, and operators who need a practical answer quickly."
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="relative flex min-h-64 flex-col rounded-md border border-border/80 bg-background/90 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/30 hover:shadow-xl hover:shadow-foreground/[0.06]"
              >
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-md bg-foreground text-background shadow-sm">
                    <Icon className="size-5" />
                  </div>
                  <span className="font-mono text-sm text-muted-foreground">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="text-xl font-semibold leading-snug">
                  {step.title}
                </h3>
                <p className="mt-3 leading-7 text-muted-foreground">
                  {step.description}
                </p>
                {index < steps.length - 1 ? (
                  <span className="absolute -right-5 top-12 hidden size-10 items-center justify-center rounded-full border border-border bg-background shadow-sm lg:flex">
                    <ArrowRight className="size-4 text-muted-foreground" />
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
