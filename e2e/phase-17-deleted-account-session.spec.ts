import { expect, test } from '@playwright/test';

test('a stale session with a deleted profile is cleared and returns to sign in', async ({ page }) => {
  const userId = 'cf48b0df-2dd8-43aa-9091-e21f0c0bd3fe';
  const email = 'deleted-player@example.invalid';
  const now = Math.floor(Date.now() / 1000);
  const encodeJwtPart = (value: unknown) => Buffer.from(JSON.stringify(value)).toString('base64url');
  const accessToken = [
    encodeJwtPart({ alg: 'HS256', typ: 'JWT' }),
    encodeJwtPart({
      aud: 'authenticated',
      role: 'authenticated',
      sub: userId,
      email,
      exp: now + 3600,
      iat: now,
      app_metadata: { provider: 'email', providers: ['email'] },
      user_metadata: {},
    }),
    'mock-signature',
  ].join('.');

  await page.route('**/auth/v1/token**', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      headers: { 'X-Supabase-Api-Version': '2024-01-01' },
      body: JSON.stringify({
        access_token: accessToken,
        refresh_token: 'mock-refresh-token',
        expires_in: 3600,
        expires_at: now + 3600,
        token_type: 'bearer',
        user: {
          id: userId,
          aud: 'authenticated',
          role: 'authenticated',
          email,
          email_confirmed_at: new Date(now * 1000).toISOString(),
          app_metadata: { provider: 'email', providers: ['email'] },
          user_metadata: {},
          identities: [],
          created_at: new Date(now * 1000).toISOString(),
          updated_at: new Date(now * 1000).toISOString(),
        },
      }),
    }),
  );
  await page.route('**/rest/v1/profiles**', (route) =>
    route.fulfill({
      status: 406,
      contentType: 'application/json',
      body: JSON.stringify({
        code: 'PGRST116',
        details: 'The result contains 0 rows',
        hint: null,
        message: 'JSON object requested, no rows returned',
      }),
    }),
  );
  await page.goto('/sign-in');
  await page.getByLabel('Email address').fill(email);
  await page.getByLabel('Password').fill('safe-password-123');
  await page.getByRole('button', { name: 'Sign in' }).click();

  await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible();
  await expect(page).toHaveURL(/\/sign-in(?:\?|$)/, { timeout: 15_000 });
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible();
});
