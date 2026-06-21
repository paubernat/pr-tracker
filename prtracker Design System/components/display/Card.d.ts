import * as React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** `default` hairline, `raised` shadow, `inset` recessed, `flush` transparent w/ border. */
  variant?: 'default' | 'raised' | 'inset' | 'flush';
  /** Hover/active affordance for clickable cards (PR rows, repo tiles). */
  interactive?: boolean;
  /** Left accent bar (use sparingly — e.g. highlighted/selected PR). */
  accent?: boolean;
  /** Convenience title in the header bar. */
  title?: React.ReactNode;
  /** Custom header content (rendered after title). */
  header?: React.ReactNode;
  /** Right-aligned header actions. */
  actions?: React.ReactNode;
  /** Footer bar (action row). */
  footer?: React.ReactNode;
  /** Tighter body padding. */
  tight?: boolean;
  bodyClassName?: string;
}

/**
 * Surface container — PR cards, summary panels, settings sections.
 * @startingPoint section="Display" subtitle="Surface container w/ header & footer" viewport="700x260"
 */
export function Card(props: CardProps): JSX.Element;
