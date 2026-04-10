"use client";

import { useCallback, useState } from "react";

import { cn } from "@/shared/lib/cn";

export type SwitchToggleProps = {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (next: boolean) => void;
  "aria-label"?: string;
  disabled?: boolean;
  className?: string;
};

export function SwitchToggle({
  checked: controlledChecked,
  defaultChecked = false,
  onCheckedChange,
  "aria-label": ariaLabel = "toggle",
  disabled,
  className,
}: SwitchToggleProps) {
  const [internal, setInternal] = useState(defaultChecked);
  const isControlled = controlledChecked !== undefined;
  const checked = isControlled ? controlledChecked : internal;

  const toggle = useCallback(() => {
    if (disabled) return;
    const next = !checked;
    if (!isControlled) setInternal(next);
    onCheckedChange?.(next);
  }, [checked, disabled, isControlled, onCheckedChange]);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={toggle}
      className={cn(
        "relative h-6 w-10 shrink-0 select-none rounded-full transition-colors duration-200 ease-out",
        "cursor-pointer active:scale-[0.97]",
        checked ? "bg-[#3a9eff]" : "bg-white/20",
        disabled && "cursor-not-allowed opacity-50 active:scale-100",
        className,
      )}
    >
      <span
        className={cn(
          "pointer-events-none absolute left-1 top-1 h-4 w-4 rounded-full bg-white shadow-sm",
          "transition-transform duration-200 ease-out will-change-transform",
          checked ? "translate-x-4" : "translate-x-0",
        )}
      />
    </button>
  );
}
