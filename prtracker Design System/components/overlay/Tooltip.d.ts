import * as React from 'react';

export interface TooltipProps {
  children: React.ReactNode;
  content: React.ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
  /** Optional keyboard-shortcut hint rendered in mono. */
  kbd?: string;
  /** Hover-in delay (ms). */
  delay?: number;
}

/** Hover/focus hint on an element — icon buttons, truncated text, shortcuts. */
export function Tooltip(props: TooltipProps): JSX.Element;
