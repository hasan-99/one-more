import { afterEach, describe, expect, it } from 'vitest';

import {
  clearPrivateScreenCache,
  invalidateScreenCache,
  readScreenCache,
  writeScreenCache,
} from './screen-cache';

describe('screen cache', () => {
  afterEach(() => {
    invalidateScreenCache('test:');
    invalidateScreenCache('public:games');
    clearPrivateScreenCache();
  });

  it('keeps invalidated content available while marking it stale', () => {
    writeScreenCache('test:teams', ['cached']);

    invalidateScreenCache('test:');

    expect(readScreenCache<string[]>('test:teams')).toMatchObject({ value: ['cached'], updatedAt: 0 });
  });

  it('clears only private entries on sign out or account switch', () => {
    writeScreenCache('private:user-a:profile', { name: 'A' }, true);
    writeScreenCache('public:games', ['open']);

    clearPrivateScreenCache();

    expect(readScreenCache('private:user-a:profile')).toBeNull();
    expect(readScreenCache('public:games')?.value).toEqual(['open']);
  });
});
