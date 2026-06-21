import * as React from 'react';

export interface TabItem {
  value: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
  /** Count chip (e.g. number of files / comments). */
  count?: number;
}

export interface TabsProps {
  tabs: (string | TabItem)[];
  value: string;
  onChange?: (value: string) => void;
  /** `underline` (default) for view switching, `pills` for segmented filters. */
  variant?: 'underline' | 'pills';
  className?: string;
}

/** Horizontal view switcher — Summary / Suggestions / Files changed; or segmented filters. */
export function Tabs(props: TabsProps): JSX.Element;
