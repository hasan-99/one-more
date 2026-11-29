import { beforeEach, describe, expect, it, vi } from 'vitest';

import { countUnreadNotifications } from './notification-service';
import {
  clearUnreadCounts,
  getUnreadCount,
  refreshUnreadCount,
  setUnreadCount,
} from './unread-store';

vi.mock('./notification-service', () => ({ countUnreadNotifications: vi.fn() }));

describe('unread notification counts', () => {
  beforeEach(() => {
    clearUnreadCounts();
    vi.mocked(countUnreadNotifications).mockReset();
  });

  it('keeps counts isolated by signed-in user', () => {
    setUnreadCount('player-a', 4);
    setUnreadCount('player-b', 1);

    expect(getUnreadCount('player-a')).toBe(4);
    expect(getUnreadCount('player-b')).toBe(1);
    expect(getUnreadCount(null)).toBe(0);
  });

  it('shares concurrent refreshes for the same user', async () => {
    let resolveCount!: (count: number) => void;
    vi.mocked(countUnreadNotifications).mockImplementation(
      () => new Promise((resolve) => { resolveCount = resolve; }),
    );

    const first = refreshUnreadCount('player-a');
    const second = refreshUnreadCount('player-a');
    resolveCount(3);
    await Promise.all([first, second]);

    expect(countUnreadNotifications).toHaveBeenCalledTimes(1);
    expect(getUnreadCount('player-a')).toBe(3);
  });

  it('discards a pending result after local user data is cleared', async () => {
    let resolveCount!: (count: number) => void;
    vi.mocked(countUnreadNotifications).mockImplementation(
      () => new Promise((resolve) => { resolveCount = resolve; }),
    );

    const pending = refreshUnreadCount('player-a');
    clearUnreadCounts();
    resolveCount(8);
    await pending;

    expect(getUnreadCount('player-a')).toBe(0);
  });
});
