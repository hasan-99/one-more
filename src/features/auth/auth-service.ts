import AsyncStorage from '@react-native-async-storage/async-storage';

import { clearRequestCache } from '@/lib/request-cache';
import { clearUnreadCounts } from '@/features/notifications/unread-store';
import { clearPrivateScreenCache } from '@/lib/screen-cache';
import { getSupabaseClient } from '@/lib/supabase';

export async function signUpWithPassword(
  email: string,
  password: string,
  profile: { displayName: string; phone: string },
) {
  return (await getSupabaseClient()).auth.signUp({
    email: email.trim(),
    password,
    options: {
      data: {
        display_name: profile.displayName.trim(),
        phone: profile.phone.trim(),
      },
    },
  });
}

export async function verifySignupOtp(email: string, token: string) {
  return (await getSupabaseClient()).auth.verifyOtp({
    email: email.trim(),
    token: token.trim(),
    type: 'signup',
  });
}

export async function resendSignupOtp(email: string) {
  return (await getSupabaseClient()).auth.resend({ type: 'signup', email: email.trim() });
}

export async function signInWithPassword(email: string, password: string) {
  return (await getSupabaseClient()).auth.signInWithPassword({ email: email.trim(), password });
}

export async function requestPasswordReset(email: string) {
  return (await getSupabaseClient()).auth.resetPasswordForEmail(email.trim());
}

export async function verifyPasswordRecoveryOtp(email: string, token: string) {
  return (await getSupabaseClient()).auth.verifyOtp({
    email: email.trim(),
    token: token.trim(),
    type: 'recovery',
  });
}

export async function setNewPassword(password: string) {
  return (await getSupabaseClient()).auth.updateUser({ password });
}

/** Forgets everything this device cached about the signed-in user (memory cache + profile flag). */
export async function clearLocalUserData(): Promise<void> {
  clearRequestCache();
  clearPrivateScreenCache();
  clearUnreadCounts();
  try {
    const keys = await AsyncStorage.getAllKeys();
    const mine = keys.filter((key) => key.startsWith('one-more.profile-complete.'));
    if (mine.length > 0) await AsyncStorage.multiRemove(mine);
  } catch {
    // Storage may be unavailable; the session itself is still ended by the caller.
  }
}

export async function signOut() {
  const result = await (await getSupabaseClient()).auth.signOut();
  await clearLocalUserData();
  return result;
}

/** Clears this device's stored session even if the account was deleted remotely. */
export async function signOutLocally(): Promise<void> {
  const client = await getSupabaseClient();
  const { error } = await client.auth.signOut({ scope: 'local' });
  const { data, error: sessionError } = await client.auth.getSession();
  if (sessionError) throw sessionError;
  if (data.session) throw error ?? new Error('local_sign_out_failed');
}
