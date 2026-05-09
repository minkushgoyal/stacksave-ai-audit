import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Features", href: "#features" },
  { label: "Workflow", href: "#workflow" },
  { label: "Savings", href: "#savings" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/55 bg-background/78 shadow-sm shadow-foreground/[0.025] backdrop-blur-xl supports-[backdrop-filter]:bg-background/72">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          className="group flex items-center gap-2.5 transition-opacity duration-300 hover:opacity-85"
        >
          <span className="flex size-8 items-center justify-center rounded-md bg-foreground text-sm font-semibold text-background shadow-sm ring-1 ring-foreground/10 transition-transform duration-300 group-hover:-translate-y-0.5">
            S
          </span>
          <span className="text-base font-semibold">
            StackSave
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative text-sm font-medium text-muted-foreground transition-colors duration-300 after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-emerald-500/70 after:transition-transform after:duration-300 hover:text-foreground hover:after:scale-x-100"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <Link
          href="#cta"
          className={cn(
            buttonVariants({ size: "lg" }),
            "h-10 px-4 shadow-sm shadow-foreground/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:shadow-emerald-500/15"
          )}
        >
          Start audit
          <ArrowRight data-icon="inline-end" />
        </Link>
      </nav>
    </header>
  );
}
