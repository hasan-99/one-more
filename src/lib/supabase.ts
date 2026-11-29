import type { SupabaseClient } from '@supabase/supabase-js';
import { AppState, Platform } from 'react-native';

import type { Database } from '@/lib/database.types';
import { updateAuthRefreshForAppState } from '@/auth/session-lifecycle';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim();
const publishableKey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();
const clientInitializationTimeoutMs = 15_000;

// Only talk to Supabase over HTTPS. Plain http is allowed for a local dev stack on this machine.
function isSecureSupabaseUrl(value: string | undefined): boolean {
  if (!value) return false;
  try {
    const url = new URL(value);
    if (url.protocol === 'https:') return true;
    return url.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  } catch {
    return false;
  }
}

export const isSupabaseConfigured = Boolean(
  supabaseUrl && publishableKey && isSecureSupabaseUrl(supabaseUrl),
);

let clientPromise: Promise<SupabaseClient<Database>> | null = null;

export async function getSupabaseClient(): Promise<SupabaseClient<Database>> {
  if (!isSupabaseConfigured || !supabaseUrl || !publishableKey) {
    throw new Error(
      'Supabase is not configured. Set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY.',
    );
  }

  if (!clientPromise) {
    const pending = (async () => {
      const { createClient } = await import('@supabase/supabase-js');
      const storage =
        Platform.OS === 'web'
          ? undefined
          : (await import('@/lib/native-auth-session-storage')).authSessionStorage;
      const client = createClient<Database>(supabaseUrl, publishableKey, {
        auth: {
          ...(storage ? { storage } : {}),
          autoRefreshToken: true,
          persistSession: true,
          detectSessionInUrl: Platform.OS === 'web',
        },
      });

      if (Platform.OS !== 'web') {
        if (AppState.currentState === 'active') {
          updateAuthRefreshForAppState(client.auth, AppState.currentState);
        }
        AppState.addEventListener('change', (state) => {
          updateAuthRefreshForAppState(client.auth, state);
        });
      }

      return client;
    })();
    clientPromise = pending;
  }

  const pending = clientPromise;
  let timedOut = false;
  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timeoutId = setTimeout(() => {
      timedOut = true;
      reject(new Error('Supabase client initialization timed out. Retry when the connection is ready.'));
    }, clientInitializationTimeoutMs);
  });

  void pending.catch(() => {
    if (clientPromise === pending) clientPromise = null;
  });

  try {
    return await Promise.race([pending, timeout]);
  } catch (error) {
    if (!timedOut && clientPromise === pending) clientPromise = null;
    throw error;
  } finally {
    if (timeoutId !== undefined) clearTimeout(timeoutId);
  }
}
