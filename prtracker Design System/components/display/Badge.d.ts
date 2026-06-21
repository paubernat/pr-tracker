import * as React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** PR-state colors + generic semantics. */
  variant?: 'neutral' | 'open' | 'merged' | 'closed' | 'draft' | 'warn' | 'info';
  size?: 'sm' | 'md';
  /** Leading status dot. */
  dot?: boolean;
  /** Outlined instead of soft fill. */
  outline?: boolean;
  /** Square corners (tags, counts) instead of pill. */
  square?: boolean;
  /** Leading icon (12px). */
  icon?: React.ReactNode;
}

/** Status pill — PR state (open/merged/closed/draft), labels, counts. */
export function Badge(props: BadgeProps): JSX.Element;
