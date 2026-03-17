import type { ReactNode } from "react";

import { ButtonArrowIcon } from "@/features/calculator/components/ui/icons";

export function PrimaryButton({
  children,
  onClick,
  disabled,
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="inline-flex min-w-[10.5rem] items-center justify-center gap-3 rounded-full bg-black px-6 py-3 text-[1.03rem] font-semibold text-white transition hover:bg-black/85 disabled:cursor-not-allowed disabled:bg-black/45"
    >
      <span>{children}</span>
      <ButtonArrowIcon />
    </button>
  );
}
