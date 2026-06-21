import * as React from 'react';

export interface DropdownItem {
  /** Omit for a normal item; `separator` or `label` for structure. */
  type?: 'item' | 'separator' | 'label';
  label?: React.ReactNode;
  icon?: React.ReactNode;
  /** Mono shortcut hint, right-aligned. */
  shortcut?: string;
  /** Show a check (for selectable/toggle menus). */
  checked?: boolean;
  danger?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
}

export interface DropdownProps {
  /** The clickable element that opens the menu. */
  trigger: React.ReactNode;
  items: DropdownItem[];
  align?: 'left' | 'right';
  className?: string;
}

/** Click-to-open action/selection menu — PR row "…", sort/filter menus, account menu. Closes on outside-click & Esc. */
export function Dropdown(props: DropdownProps): JSX.Element;
