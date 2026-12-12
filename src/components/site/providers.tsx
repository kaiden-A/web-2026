"use client";

import type { ReactNode } from "react";
import { GlossaryProvider } from "@/components/site/glossary";
import { ModalProvider } from "@/components/site/modal";
import { PhotoProvider } from "@/components/site/photo-dialog";
import { ToastProvider } from "@/components/site/toast";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ToastProvider>
      <ModalProvider>
        <PhotoProvider>
          <GlossaryProvider>{children}</GlossaryProvider>
        </PhotoProvider>
      </ModalProvider>
    </ToastProvider>
  );
}
