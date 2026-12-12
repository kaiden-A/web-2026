import type { ReactNode } from "react";
import { contentUpdated, contentUpdatedLabel } from "@/data/site";

export function AnswerBlock({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="answer-block">
      <p className="answer-block__label">{label}</p>
      <p>{children}</p>
    </div>
  );
}

export function Updated() {
  return (
    <p className="updated">
      Last updated{" "}
      <time dateTime={contentUpdated}>{contentUpdatedLabel}</time> · Demo
      content — fictional organisation.
    </p>
  );
}
