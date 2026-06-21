import * as React from 'react';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Field label rendered above the control. */
  label?: string;
  /** Helper text below the field. */
  hint?: string;
  /** Error message — turns the field red and overrides hint. */
  error?: string;
  required?: boolean;
  size?: 'sm' | 'md' | 'lg';
  /** Use the monospace face (repo names, branches, tokens). */
  mono?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

/** Single-line text field with optional label, icons, hint and error states. */
export function Input(props: InputProps): JSX.Element;
