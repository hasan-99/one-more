import type { Session, User } from '@supabase/supabase-js';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PropsWithChildren,
} from 'react';

import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase';
import { clearPrivateScreenCache } from '@/lib/screen-cache';

type AuthState = {
  session: Session | null;
  user: User | null;
  isLoading: boolean;
  isConfigured: boolean;
  sessionError: string | null;
  isPasswordRecovery: boolean;
  clearPasswordRecovery: () => void;
  refreshSession: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(isSupabaseConfigured);
  const [sessionError, setSessionError] = useState<string | null>(null);
  const [isPasswordRecovery, setIsPasswordRecovery] = useState(false);
  const authEventVersion = useRef(0);
  const cachedUserId = useRef<string | null>(null);
  const unsubscribeAuthListener = useRef<(() => void) | null>(null);

  const clearPasswordRecovery = useCallback(() => setIsPasswordRecovery(false), []);

  useEffect(() => {
    const nextUserId = session?.user.id ?? null;
    if (cachedUserId.current !== nextUserId) {
      clearPrivateScreenCache();
      cachedUserId.current = nextUserId;
    }
  }, [session?.user.id]);

  const attachAuthListener = useCallback(
    (client: Awaited<ReturnType<typeof getSupabaseClient>>) => {
      if (unsubscribeAuthListener.current) return;
      const { data } = client.auth.onAuthStateChange((event, nextSession) => {
        authEventVersion.current += 1;
        setSession(nextSession);
        setSessionError(null);
        if (event === 'PASSWORD_RECOVERY') setIsPasswordRecovery(true);
        if (event === 'SIGNED_IN' || event === 'SIGNED_OUT') setIsPasswordRecovery(false);
        setIsLoading(false);
      });
      unsubscribeAuthListener.current = () => data.subscription.unsubscribe();
    },
    [],
  );

  const refreshSession = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setSession(null);
      setSessionError(null);
      setIsLoading(false);
      return;
    }

    setSessionError(null);
    setIsLoading(true);
    let initialEventVersion: number | null = null;
    try {
      const client = await getSupabaseClient();
      attachAuthListener(client);
      initialEventVersion = authEventVersion.current;
      const { data, error } = await client.auth.getSession();
      if (error) throw error;
      if (authEventVersion.current === initialEventVersion) setSession(data.session);
    } catch {
      if (initialEventVersion !== null && authEventVersion.current !== initialEventVersion) return;
      setSession(null);
      setSessionError('session');
    } finally {
      setIsLoading(false);
    }
  }, [attachAuthListener]);

  useEffect(() => {
    if (!isSupabaseConfigured) return;

    let initialEventVersion: number | null = null;
    let active = true;

    void getSupabaseClient()
      .then(async (client) => {
        if (!active) return;
        attachAuthListener(client);
        initialEventVersion = authEventVersion.current;
        const { data: sessionData, error } = await client.auth.getSession();
        if (!active || authEventVersion.current !== initialEventVersion) return;
        if (error) throw error;
        setSession(sessionData.session);
        setSessionError(null);
        setIsLoading(false);
      })
      .catch(() => {
        if (
          !active ||
          (initialEventVersion !== null && authEventVersion.current !== initialEventVersion)
        )
          return;
        setSession(null);
        setSessionError('session');
        setIsLoading(false);
      });

    return () => {
      active = false;
      unsubscribeAuthListener.current?.();
      unsubscribeAuthListener.current = null;
    };
  }, [attachAuthListener]);

  const value = useMemo(
    () => ({
      session,
      user: session?.user ?? null,
      isLoading,
      isConfigured: isSupabaseConfigured,
      sessionError,
      isPasswordRecovery,
      clearPasswordRecovery,
      refreshSession,
    }),
    [clearPasswordRecovery, isLoading, isPasswordRecovery, refreshSession, session, sessionError],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used inside AuthProvider.');
  return value;
}
