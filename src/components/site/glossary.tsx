"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Icon } from "@/components/ui/icon";

interface GlossState {
  term: string;
  definition: string;
  trigger: HTMLElement | null;
}

interface GlossaryContextValue {
  openGloss: (term: string, definition: string, trigger?: HTMLElement | null) => void;
}

const GlossaryContext = createContext<GlossaryContextValue>({
  openGloss: () => {},
});

export function useGlossary() {
  return useContext(GlossaryContext);
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export function GlossaryProvider({ children }: { children: ReactNode }) {
  const popRef = useRef<HTMLDivElement>(null);
  const openedAt = useRef(0);
  const [state, setState] = useState<GlossState | null>(null);
  const [position, setPosition] = useState<{ left: number; top: number } | null>(
    null,
  );

  const openGloss = useCallback(
    (term: string, definition: string, trigger?: HTMLElement | null) => {
      openedAt.current = Date.now();
      setPosition(null);
      setState({ term, definition, trigger: trigger ?? null });
    },
    [],
  );

  const close = useCallback(() => {
    const trigger = state?.trigger;
    setState(null);
    setPosition(null);
    if (trigger) trigger.focus({ preventScroll: true });
  }, [state]);

  useEffect(() => {
    if (!state || !popRef.current) return;
    const rect = state.trigger?.getBoundingClientRect();
    const popRect = popRef.current.getBoundingClientRect();
    const width = Math.min(300, window.innerWidth - 24);
    const left = rect
      ? clamp(rect.left, 12, window.innerWidth - width - 12)
      : 12;
    let top = rect ? rect.bottom + 8 : 12;
    if (rect && top + popRect.height > window.innerHeight - 12) {
      top = rect.top - popRect.height - 8;
    }
    setPosition({ left, top: Math.max(12, top) });
    popRef.current.focus({ preventScroll: true });
  }, [state]);

  useEffect(() => {
    if (!state) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("#glossary-pop") || target.closest(".gloss")) return;
      close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const onScroll = () => {
      if (Date.now() - openedAt.current < 400) return;
      close();
    };
    const onResize = () => close();
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [state, close]);

  return (
    <GlossaryContext.Provider value={{ openGloss }}>
      {children}
      <div
        className={`glossary-pop${state ? " is-open" : ""}`}
        id="glossary-pop"
        role="dialog"
        aria-label="Glossary definition"
        tabIndex={-1}
        ref={popRef}
        style={
          position
            ? { left: `${position.left}px`, top: `${position.top}px` }
            : undefined
        }
      >
        <p className="glossary-pop__term" lang="ms">
          {state?.term ?? "merantau"}
        </p>
        <p className="glossary-pop__def">{state?.definition ?? ""}</p>
        <button
          className="glossary-pop__close"
          type="button"
          onClick={close}
          aria-label="Close definition"
        >
          <Icon name="i-x" />
        </button>
      </div>
    </GlossaryContext.Provider>
  );
}

export function Gloss({
  term,
  definition,
  children,
}: {
  term: string;
  definition: string;
  children: ReactNode;
}) {
  const { openGloss } = useGlossary();
  const ref = useRef<HTMLButtonElement>(null);

  return (
    <button
      className="gloss"
      type="button"
      ref={ref}
      lang="ms"
      data-term={term}
      data-def={definition}
      onClick={(event) => {
        event.preventDefault();
        openGloss(term, definition, ref.current);
      }}
    >
      {children}
    </button>
  );
}
