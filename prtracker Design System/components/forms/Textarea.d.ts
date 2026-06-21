import * as React from 'react';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
  /** Monospace face — for code suggestions / patches. */
  mono?: boolean;
  /** Shows a live character counter when set (requires controlled `value`). */
  maxLength?: number;
}

/** Multi-line text input — review comments, suggestion bodies, patch edits. */
export function Textarea(props: TextareaProps): JSX.Element;
