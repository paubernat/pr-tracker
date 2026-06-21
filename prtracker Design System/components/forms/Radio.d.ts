import * as React from 'react';

export interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
  description?: string;
}

export interface RadioGroupOption { value: string; label: string; description?: string; }

export interface RadioGroupProps {
  name: string;
  value: string;
  onChange?: (value: string) => void;
  options: (string | RadioGroupOption)[];
  /** Lay options horizontally. */
  row?: boolean;
  className?: string;
}

/** Single radio control. */
export function Radio(props: RadioProps): JSX.Element;
/** Managed set of radios — pick one merge strategy, one sort mode, etc. */
export function RadioGroup(props: RadioGroupProps): JSX.Element;
