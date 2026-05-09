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
      className="border-y border-border/70 bg-muted/30 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="How it works"
          title="A focused audit, not another system to maintain."
          description="StackSave is designed for founders, finance leads, and operators who need a practical answer quickly."
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="relative rounded-md border border-border bg-background p-6 shadow-sm"
              >
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-md bg-foreground text-background">
                    <Icon className="size-5" />
                  </div>
                  <span className="font-mono text-sm text-muted-foreground">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="text-xl font-semibold">
                  {step.title}
                </h3>
                <p className="mt-3 leading-7 text-muted-foreground">
                  {step.description}
                </p>
                {index < steps.length - 1 ? (
                  <ArrowRight className="absolute -right-5 top-10 hidden size-5 text-muted-foreground lg:block" />
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
