import * as React from 'react';

export interface SelectOption { value: string; label: string; }

export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: string;
  hint?: string;
  /** Options as strings or {value,label}. Or pass <option> children directly. */
  options?: (string | SelectOption)[];
  size?: 'sm' | 'md';
}

/** Native single-select dropdown — sort order, repo filter, branch picker. */
export function Select(props: SelectProps): JSX.Element;
