"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { useModal } from "@/components/site/modal";

type Panel = "tickets" | "join" | "participate";

interface ModalButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  panel?: Panel;
  tier?: string;
  mode?: string;
  children: ReactNode;
}

export function ModalButton({
  panel = "tickets",
  tier,
  mode,
  children,
  onClick,
  ...rest
}: ModalButtonProps) {
  const { open } = useModal();

  return (
    <button
      type="button"
      onClick={(event) => {
        onClick?.(event);
        open({ panel, tier, mode });
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
