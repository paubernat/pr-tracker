import * as React from 'react';

export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: React.ReactNode;
  size?: 'sm' | 'md';
}

/** On/off toggle for an immediate setting — auto-summarize, dark mode, watch repo. */
export function Switch(props: SwitchProps): JSX.Element;
