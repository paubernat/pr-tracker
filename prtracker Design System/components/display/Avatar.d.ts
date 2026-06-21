import * as React from 'react';

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Image URL; falls back to initials derived from `name`. */
  src?: string;
  /** Display name — drives initials + deterministic fallback color. */
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Square-ish shape + neutral fill for bot accounts (renovate[bot], etc). */
  bot?: boolean;
  /** Presence dot. */
  status?: 'online' | 'away';
}

export interface AvatarGroupProps {
  users: (string | AvatarProps)[];
  size?: AvatarProps['size'];
  /** Max avatars before a "+N" chip. */
  max?: number;
}

/** User/bot avatar with image or colored initials fallback. */
export function Avatar(props: AvatarProps): JSX.Element;
/** Overlapping stack of avatars (reviewers, participants). */
export function AvatarGroup(props: AvatarGroupProps): JSX.Element;
