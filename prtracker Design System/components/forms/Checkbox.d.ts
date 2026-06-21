import * as React from 'react';

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
  /** Secondary line below the label. */
  description?: string;
  /** Render the mixed/indeterminate state (e.g. "select all" partial). */
  indeterminate?: boolean;
}

/** Boolean toggle in a list — file selection, notification prefs, "select all". */
export function Checkbox(props: CheckboxProps): JSX.Element;
