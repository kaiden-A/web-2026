"use client";

import type { ReactNode } from "react";
import { useToast } from "@/components/site/toast";

export function DemoLink({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const announce = useToast();

  return (
    <a
      href="#"
      className={className}
      data-demo-link={label}
      onClick={(event) => {
        event.preventDefault();
        announce(
          `Demo link: ${label} is fictional. This site does not leave the demo.`,
        );
      }}
    >
      {children}
    </a>
  );
}
