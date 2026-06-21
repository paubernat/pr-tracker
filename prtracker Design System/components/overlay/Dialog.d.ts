import * as React from 'react';

export interface DialogProps {
  open: boolean;
  onClose?: () => void;
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Footer action row (right-aligned). */
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  children?: React.ReactNode;
  className?: string;
}

/** Modal dialog — confirm merge/close, edit suggestion, repo setup. Closes on Esc or scrim click. */
export function Dialog(props: DialogProps): JSX.Element | null;
