import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { withTimeout } from './with-timeout';

const resourceTimeoutMs = 15_000;

type CacheEntry<T> = { value: T; updatedAt: number };
const entries = new Map<string, CacheEntry<unknown>>();
const requests = new Map<string, Promise<unknown>>();
const listeners = new Map<string, Set<() => void>>();
const privateKeys = new Set<string>();
const generations = new Map<string, number>();
const revalidateKeys = new Set<string>();

export function readScreenCache<T>(key: string): CacheEntry<T> | null {
  return (entries.get(key) as CacheEntry<T> | undefined) ?? null;
}

function notify(key: string) {
  listeners.get(key)?.forEach((listener) => listener());
}

export function invalidateScreenCache(prefix: string): void {
  const keys = new Set([...entries.keys(), ...requests.keys()]);
  for (const key of keys) {
    if (key.startsWith(prefix)) {
      const entry = entries.get(key);
      if (entry) entries.set(key, { ...entry, updatedAt: 0 });
      if (requests.has(key)) {
        generations.set(key, (generations.get(key) ?? 0) + 1);
        requests.delete(key);
      }
      revalidateKeys.add(key);
      notify(key);
    }
  }
}

export function clearPrivateScreenCache(): void {
  for (const key of [...privateKeys]) {
    generations.set(key, (generations.get(key) ?? 0) + 1);
    entries.delete(key);
    requests.delete(key);
    revalidateKeys.delete(key);
    privateKeys.delete(key);
    notify(key);
  }
}

export function writeScreenCache<T>(key: string, value: T, isPrivate = false): void {
  entries.set(key, { value, updatedAt: Date.now() });
  if (isPrivate) privateKeys.add(key);
  revalidateKeys.delete(key);
  if (entries.size > 60) {
    const oldest = [...entries.entries()].sort((a, b) => a[1].updatedAt - b[1].updatedAt)[0]?.[0];
    if (oldest) {
      entries.delete(oldest);
      privateKeys.delete(oldest);
    }
  }
  notify(key);
}

export function useScreenResource<T>(
  key: string | null,
  load: () => Promise<T>,
  staleMs = 30_000,
) {
  const [refreshing, setRefreshing] = useState(false);
  const [errorKey, setErrorKey] = useState<string | null>(null);
  const subscribe = useCallback((listener: () => void) => {
    if (!key) return () => undefined;
    const keyListeners = listeners.get(key) ?? new Set<() => void>();
    keyListeners.add(listener);
    listeners.set(key, keyListeners);
    return () => {
      keyListeners.delete(listener);
      if (!keyListeners.size) listeners.delete(key);
    };
  }, [key]);
  const getSnapshot = useCallback(() => key ? readScreenCache<T>(key) : null, [key]);
  const cached = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  const value = cached?.value ?? null;

  const refresh = useCallback(async (force = false) => {
    if (!key) return false;
    const current = readScreenCache<T>(key);
    if (!force && current && Date.now() - current.updatedAt < staleMs) return true;
    // A manual refresh must start a new read. Ignore any older background read
    // so its result cannot make a failed pull look successful or overwrite it.
    if (force && requests.has(key)) {
      generations.set(key, (generations.get(key) ?? 0) + 1);
      requests.delete(key);
    }
    if (key.startsWith('private:')) privateKeys.add(key);
    setRefreshing(true);
    setErrorKey(null);
    const generation = generations.get(key) ?? 0;
    let request: Promise<T> | undefined;
    try {
      const existing = requests.get(key) as Promise<T> | undefined;
      request = existing ?? withTimeout(load(), resourceTimeoutMs);
      if (!existing) requests.set(key, request);
      const result = await request;
      if (requests.get(key) === request) requests.delete(key);
      if ((generations.get(key) ?? 0) !== generation) return false;
      writeScreenCache(key, result, key.startsWith('private:'));
      return true;
    } catch {
      if (request && requests.get(key) === request) requests.delete(key);
      if ((generations.get(key) ?? 0) === generation) setErrorKey(key);
      return false;
    } finally {
      if ((generations.get(key) ?? 0) === generation) setRefreshing(false);
    }
  }, [key, load, staleMs]);

  useEffect(() => {
    if (key) void Promise.resolve().then(() => refresh(false));
  }, [key, refresh]);

  useEffect(() => subscribe(() => {
    if (key && revalidateKeys.delete(key)) void Promise.resolve().then(() => refresh(false));
    else setErrorKey(null);
  }), [key, refresh, subscribe]);

  const onRefresh = useCallback(() => refresh(true), [refresh]);
  const error = errorKey === key;
  return { data: value, loading: key !== null && value === null && (refreshing || (!cached && !error)), refreshing, error, refresh: onRefresh };
}
