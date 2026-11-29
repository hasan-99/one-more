import { useSyncExternalStore } from 'react';

import { countUnreadNotifications } from './notification-service';

// The unread number shown on the bell. One shared value, refreshed on launch, on returning to the
// app, every minute and whenever the Notifications page changes what is read.
const unreadByUser = new Map<string, number>();
const listeners = new Set<() => void>();
const inFlight = new Map<string, Promise<void>>();
let cacheGeneration = 0;

function emit() {
  for (const listener of listeners) listener();
}

export function setUnreadCount(userId: string, value: number): void {
  const next = Math.max(0, Math.floor(value));
  if (unreadByUser.get(userId) === next) return;
  unreadByUser.set(userId, next);
  emit();
}

export function clearUnreadCounts(): void {
  cacheGeneration += 1;
  unreadByUser.clear();
  inFlight.clear();
  emit();
}

export function refreshUnreadCount(userId: string): Promise<void> {
  const existing = inFlight.get(userId);
  if (existing) return existing;
  const generation = cacheGeneration;
  const request = countUnreadNotifications()
    .then((count) => {
      if (generation === cacheGeneration) setUnreadCount(userId, count);
    })
    .catch(() => {
      // Keep the last known count; the next foreground refresh tries again.
    })
    .finally(() => {
      if (inFlight.get(userId) === request) inFlight.delete(userId);
    });
  inFlight.set(userId, request);
  return request;
}

export function getUnreadCount(userId: string | null): number {
  return userId ? unreadByUser.get(userId) ?? 0 : 0;
}

export function useUnreadCount(userId: string | null): number {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => getUnreadCount(userId),
    () => 0,
  );
}
