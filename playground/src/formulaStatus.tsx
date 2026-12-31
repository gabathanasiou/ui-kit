import React, { type ReactNode } from 'react';

/** One label/value pair in a formula demo status row (no nested panels). */
export function FormulaStat({
  label,
  testId,
  children,
}: {
  label: string;
  testId?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-w-0 items-baseline gap-1.5">
      <dt className="shrink-0 text-[10px] font-semibold uppercase tracking-wide text-[color:var(--ui-text-faint)]">
        {label}
      </dt>
      <dd
        data-testid={testId}
        className="min-w-0 break-words font-mono text-[11px] leading-4 tabular-nums text-[color:var(--ui-text-strong)]"
      >
        {children}
      </dd>
    </div>
  );
}

/** Shared status row under the formula fixtures. */
export function FormulaStats({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <dl className={`flex flex-wrap items-baseline gap-x-5 gap-y-1 ${className}`}>
      {children}
    </dl>
  );
}
