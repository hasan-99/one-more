import { expect, test, type Page } from '@playwright/test';

const userId = 'e1ac8110-73a3-4f8b-a885-c6fc601e5a0d';
const gameId = 'b3e7a7d6-4d3b-4f73-9d5f-1d0c9c3a7b11';
const json = (body: unknown) => ({ status: 200, contentType: 'application/json', body: JSON.stringify(body) });

async function signIn(page: Page) {
  await page.addInitScript((id) => {
    const now = Math.floor(Date.now() / 1000);
    localStorage.setItem('one-more.locale', 'en');
    localStorage.setItem('sb-ejlyaerurkjgsylrsthl-auth-token', JSON.stringify({
      access_token: 'mock-token', token_type: 'bearer', expires_in: 86400, expires_at: now + 86400,
      refresh_token: 'mock-refresh', user: { id, aud: 'authenticated', role: 'authenticated',
        email: 'player@example.invalid', email_confirmed_at: '2026-01-01T00:00:00Z',
        app_metadata: {}, user_metadata: { display_name: 'Cache Player' }, identities: [], created_at: '2026-01-01T00:00:00Z' },
    }));
  }, userId);
  const tables: Record<string, unknown> = {
    profiles: { id: userId, display_name: 'Cache Player', city_id: 'city-1', area_id: null,
      preferred_position: 'midfielder', skill_level: 'intermediate', strong_foot: 'right',
      shirt_number: 8, language: 'en', onboarding_complete: true },
    cities: [{ id: 'city-1', slug: 'nicosia', name_en: 'Nicosia', name_el: 'Λευκωσία' }],
    areas: [],
    user_preferences: { user_id: userId, preferred_formats: [5], availability_slots: [], max_radius_km: 20 },
    notification_preferences: { user_id: userId, transactional_email_enabled: true },
    match_participants: [],
    inbox_notifications: [],
    match_discovery: [{ id: gameId, title: 'Cached test game', side_size: 5, city_id: 'city-1',
      city_name_en: 'Nicosia', city_name_el: 'Λευκωσία', area_id: 'area-1', area_name_en: 'Strovolos',
      area_name_el: 'Στρόβολος', venue_display_name: 'Pitch', venue_address: 'Nicosia',
      starts_at: new Date(Date.now() + 48 * 3_600_000).toISOString(), duration_minutes: 90,
      skill_level: null, price_eur: 0, capacity: 10, active_players: 5, free_spots: 5,
      open_positions: [], notes: null, booking_status: 'confirmed', event_status: 'published',
      is_organizer: false, created_at: new Date().toISOString() }],
  };
  let matchRequests = 0;
  let restRequests = 0;
  let failMatchRequests = false;
  let failedMatchRequests = 0;
  await page.route('**/rest/v1/**', async (route) => {
    restRequests += 1;
    const path = new URL(route.request().url()).pathname;
    const table = path.split('/').pop() ?? '';
    if (table === 'match_discovery') {
      matchRequests += 1;
      await new Promise((resolve) => setTimeout(resolve, 250));
      if (failMatchRequests) {
        failedMatchRequests += 1;
        await route.fulfill({ status: 503, contentType: 'application/json', body: '{}' });
        return;
      }
    }
    if (path.includes('/rpc/')) {
      await route.fulfill(json([]));
      return;
    }
    await route.fulfill(json(tables[table] ?? []));
  });
  return {
    matchCount: () => matchRequests,
    requestCount: () => restRequests,
    failureCount: () => failedMatchRequests,
    failMatchRequests: () => { failMatchRequests = true; },
  };
}

test('main pages keep loaded content across navigation and refresh errors', async ({ page }) => {
  const backend = await signIn(page);
  await page.goto('/home');
  await expect(page.getByRole('heading', { name: 'Where to?' })).toBeVisible();
  await page.waitForTimeout(1000);

  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Explore' }).click();
  await expect(page).toHaveURL(/\/explore$/);
  await expect(page.getByRole('heading', { name: 'Find your next game' })).toBeVisible();
  await expect(page.getByText('Cached test game')).toBeVisible();
  const afterExploreLoad = backend.matchCount();

  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Teams' }).click();
  await expect(page.getByRole('heading', { name: 'Teams', exact: true })).toBeVisible();
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Profile' }).click();
  await expect(page.getByText('Cache Player').first()).toBeVisible();

  await page.getByRole('button', { name: /Notifications/ }).click();
  await expect(page.getByRole('heading', { name: 'Notifications' })).toBeVisible();
  await page.getByRole('link', { name: 'Home' }).click();
  await page.getByRole('link', { name: 'Challenges' }).click();
  await expect(page.getByRole('heading', { name: 'Challenges' })).toBeVisible();

  await page.goBack();
  await expect(page).toHaveURL(/\/home$/);
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Explore' }).click();
  await expect(page.getByText('Cached test game')).toBeVisible();
  expect(backend.matchCount()).toBe(afterExploreLoad);

});

test('all main pages pull fresh data on demand', async ({ page }) => {
  const backend = await signIn(page);
  const pages = [
    { path: '/home', heading: 'Where to?', target: 'pull-to-refresh-scrollview' },
    { path: '/explore', heading: 'Find your next game', target: 'explore-match-list' },
    { path: '/teams', heading: 'Teams', target: 'pull-to-refresh-scrollview' },
    { path: '/challenges', heading: 'Challenges', target: 'pull-to-refresh-scrollview' },
    { path: '/notifications', heading: 'Notifications', target: 'pull-to-refresh-scrollview' },
    { path: '/profile', heading: 'Cache Player', target: 'pull-to-refresh-scrollview' },
  ];

  for (const item of pages) {
    await page.goto(item.path);
    await expect(
      item.path === '/profile'
        ? page.getByText(item.heading).first()
        : page.getByRole('heading', { name: item.heading }).first(),
    ).toBeVisible();
    await page.waitForLoadState('networkidle');
    const beforeRefresh = backend.requestCount();
    await page.getByTestId(item.target).evaluate((element) => {
      element.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'touch', clientX: 30, clientY: 25 }));
      element.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'touch', clientX: 30, clientY: 115 }));
    });
    await expect.poll(() => backend.requestCount()).toBeGreaterThan(beforeRefresh);
    await page.waitForLoadState('networkidle');
  }
});

test('Explore pull refresh retains cached matches and reports an error', async ({ page }) => {
  const backend = await signIn(page);
  await page.goto('/explore');
  await expect(page.getByRole('heading', { name: 'Find your next game' })).toBeVisible();
  await expect(page.getByText('Cached test game')).toBeVisible();
  const beforeRefresh = backend.matchCount();
  backend.failMatchRequests();
  await page.getByTestId('explore-match-list').evaluate((element) => {
    element.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'touch', clientX: 30, clientY: 25 }));
    element.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'touch', clientX: 30, clientY: 115 }));
  });
  await expect.poll(() => backend.matchCount()).toBe(beforeRefresh + 1);
  await expect.poll(() => backend.failureCount()).toBeGreaterThan(0);
  await expect(page.getByText('Cached test game')).toBeVisible();
  await expect(page.getByText(/matches could not be loaded/i).first()).toBeVisible({ timeout: 20_000 });
});
