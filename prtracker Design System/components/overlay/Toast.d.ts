import * as React from 'react';

export interface ToastProps {
  variant?: 'info' | 'success' | 'error' | 'warn';
  title?: React.ReactNode;
  message?: React.ReactNode;
  /** Inline action label (e.g. "Undo", "View PR"). */
  action?: React.ReactNode;
  onAction?: () => void;
  onClose?: () => void;
  /** Override the leading icon. */
  icon?: React.ReactNode;
  className?: string;
}

export interface ToastViewportProps {
  children: React.ReactNode;
  placement?: 'bottom-right' | 'bottom-left' | 'top-right';
}

/** Transient notification — "Review submitted", "Summary re-run", errors. */
export function Toast(props: ToastProps): JSX.Element;
/** Fixed-position stack container for toasts. */
export function ToastViewport(props: ToastViewportProps): JSX.Element;
