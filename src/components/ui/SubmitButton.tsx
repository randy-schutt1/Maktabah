"use client";

import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";
import { Button } from "./Button";
import { cn } from "@/lib/utils";

type Variant =
  | "primary"
  | "secondary"
  | "ghost"
  | "outline"
  | "danger"
  | "gold"
  | "link";

type Props = {
  children: React.ReactNode;
  pendingLabel?: string;
  variant?: Variant;
  size?: "sm" | "md" | "lg" | "icon";
  className?: string;
};

export function SubmitButton({
  children,
  pendingLabel,
  variant = "primary",
  size = "lg",
  className,
}: Props) {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      variant={variant}
      size={size}
      className={cn(className)}
      disabled={pending}
    >
      {pending ? (
        <>
          <Loader2 size={16} className="animate-spin" />
          {pendingLabel || "Working…"}
        </>
      ) : (
        children
      )}
    </Button>
  );
}

type IconBtnProps = {
  pendingLabel?: string;
  children: React.ReactNode;
  className?: string;
};

/**
 * A submit button styled like a custom OAuth provider button (Google/Apple).
 * Renders a plain <button> so callers control the look entirely.
 */
export function OAuthSubmit({
  pendingLabel = "Redirecting…",
  children,
  className,
}: IconBtnProps) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={cn(
        "w-full h-11 rounded-md font-semibold text-sm flex items-center justify-center gap-2",
        "disabled:opacity-60 disabled:pointer-events-none transition",
        className
      )}
    >
      {pending ? (
        <>
          <Loader2 size={14} className="animate-spin" />
          {pendingLabel}
        </>
      ) : (
        children
      )}
    </button>
  );
}
