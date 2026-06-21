import * as React from 'react';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessible label (also the tooltip title). Required. */
  label: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'ghost' | 'outline' | 'solid';
  /** Toggled/selected state (accent tint). */
  active?: boolean;
}

/** Square button wrapping a single 16px icon — toolbars, row actions, close buttons. */
export function IconButton(props: IconButtonProps): JSX.Element;
