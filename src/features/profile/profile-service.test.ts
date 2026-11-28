import { describe, expect, it } from 'vitest';

import { isMissingProfileRecordError } from './profile-errors';

describe('isMissingProfileRecordError', () => {
  it('recognizes a Supabase single-row response with no profile', () => {
    expect(isMissingProfileRecordError({ code: 'PGRST116' })).toBe(true);
  });

  it('does not treat unrelated or malformed errors as a deleted profile', () => {
    expect(isMissingProfileRecordError({ code: '42501' })).toBe(false);
    expect(isMissingProfileRecordError(null)).toBe(false);
    expect(isMissingProfileRecordError('PGRST116')).toBe(false);
  });
});
