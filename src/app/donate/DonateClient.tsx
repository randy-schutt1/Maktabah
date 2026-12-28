"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { Container } from "@/components/site/Container";
import { cn } from "@/lib/utils";
import {
  AMOUNTS,
  DEFAULT_AMOUNT,
  GIFT_LINKS,
  MANAGE_GIFT_URL,
  type Amount,
  type Frequency,
} from "@/lib/support";

const FREQUENCIES: { value: Frequency; label: string }[] = [
  { value: "once", label: "One-time" },
  { value: "monthly", label: "Monthly" },
];

const GIVE_CLASS =
  "w-full h-12 rounded-lg bg-forest text-cream font-semibold grid place-items-center transition";

function giveLabel(amount: Amount, frequency: Frequency): string {
  if (amount === "other") return "Choose an amount";
  return `Give $${amount}${frequency === "monthly" ? " a month" : ""}`;
}

export function DonateClient() {
  const [frequency, setFrequency] = useState<Frequency>("once");
  const [choice, setChoice] = useState<Amount>(DEFAULT_AMOUNT);

  const amounts = AMOUNTS[frequency];
  const amount = amounts.includes(choice) ? choice : DEFAULT_AMOUNT;
  const link = GIFT_LINKS[frequency][amount];

  return (
    <Container className="max-w-xl py-14 md:py-20">
      <div className="text-center mb-10">
        <div className="h-14 w-14 rounded-full bg-forest-faint text-forest grid place-items-center mx-auto mb-5" aria-hidden="true">
          <Heart size={24} />
        </div>
        <h1 className="serif text-4xl md:text-5xl text-forest font-bold leading-tight mb-4">
          Support Maktabah
        </h1>
        <p className="text-ink-muted leading-relaxed">
          Maktabah is free, with no ads. If it has helped you, you can help pay
          to keep it online and make it better. Giving is optional, and
          everything stays free either way.
        </p>
      </div>

      <div className="rounded-2xl border border-line bg-card p-6 md:p-8 shadow-sm space-y-6">
        <fieldset>
          <legend className="text-sm font-medium text-ink mb-2">How often</legend>
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-cream p-1">
            {FREQUENCIES.map((f) => (
              <Option
                key={f.value}
                name="frequency"
                checked={frequency === f.value}
                onSelect={() => setFrequency(f.value)}
                className="rounded-md peer-checked:bg-card peer-checked:text-forest peer-checked:shadow-sm"
              >
                {f.label}
              </Option>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-sm font-medium text-ink mb-2">Amount in US dollars</legend>
          <div className="flex flex-wrap gap-2">
            {amounts.map((a) => (
              <Option
                key={a}
                name="amount"
                checked={amount === a}
                onSelect={() => setChoice(a)}
                labelClassName="flex-1 min-w-16"
                className="rounded-lg border border-line-strong peer-checked:border-forest peer-checked:bg-forest peer-checked:text-cream"
              >
                {a === "other" ? "Other" : `$${a}`}
              </Option>
            ))}
          </div>
        </fieldset>

        {link ? (
          <a href={link} className={cn(GIVE_CLASS, "hover:bg-forest-deep")}>
            {giveLabel(amount, frequency)}
          </a>
        ) : (
          <button type="button" disabled className={cn(GIVE_CLASS, "opacity-60")}>
            Coming soon
          </button>
        )}

        <p className="text-sm text-ink-muted text-center leading-relaxed">
          {frequency === "monthly" && "This repeats every month until you cancel. "}
          You pay on Stripe&apos;s secure page.
        </p>
      </div>

      <div className="mt-8 text-sm text-ink-muted text-center leading-relaxed space-y-3">
        <p>
          Gifts go to BrightWave AI, the business behind Maktabah. It is not a
          charity, so gifts are not tax-deductible. Please do not send zakat here.
        </p>
        <p>
          Already give monthly?{" "}
          <a
            href={MANAGE_GIFT_URL}
            target="_blank"
            rel="noreferrer"
            className="text-forest font-medium underline underline-offset-4"
          >
            Change or cancel your gift
          </a>
        </p>
      </div>
    </Container>
  );
}

function Option({
  name,
  checked,
  onSelect,
  labelClassName,
  className,
  children,
}: {
  name: string;
  checked: boolean;
  onSelect: () => void;
  labelClassName?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={cn("cursor-pointer", labelClassName)}>
      <input type="radio" name={name} checked={checked} onChange={onSelect} className="peer sr-only" />
      <span
        className={cn(
          "h-11 grid place-items-center text-sm font-medium text-ink transition peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-forest",
          className
        )}
      >
        {children}
      </span>
    </label>
  );
}
