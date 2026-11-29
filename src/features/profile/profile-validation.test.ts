import { describe, expect, it } from 'vitest';

import {
  isAvailabilityValue,
  isFormat,
  isPosition,
  isSkillLevel,
  isStrongFoot,
  validateProfileInput,
  type ProfileInput,
} from './profile-validation';

const areaCityById = new Map([
  ['strovolos-id', 'nicosia-id'],
  ['limassol-area-id', 'limassol-id'],
]);

const validProfile: ProfileInput = {
  displayName: 'Hasan',
  cityId: 'nicosia-id',
  areaId: 'strovolos-id',
  preferredPosition: 'midfielder',
  skillLevel: 'intermediate',
  strongFoot: 'right',
  shirtNumber: 8,
  preferredFormats: [5, 7],
  availabilitySlots: ['weekday_evening'],
  maxRadiusKm: 20,
  language: 'en',
};

describe('validateProfileInput', () => {
  it('accepts a profile with a real matching area and city', () => {
    expect(validateProfileInput(validProfile, areaCityById)).toBeNull();
  });

  it('trims names and enforces the documented length', () => {
    expect(validateProfileInput({ ...validProfile, displayName: ' A ' }, areaCityById)).toBe(
      'profileValidationName',
    );
    expect(
      validateProfileInput({ ...validProfile, displayName: ` ${'A'.repeat(40)} ` }, areaCityById),
    ).toBeNull();
  });

  it('requires an English display name', () => {
    expect(validateProfileInput({ ...validProfile, displayName: 'Αλέξης' }, areaCityById)).toBe(
      'profileValidationNameEnglish',
    );
    expect(
      validateProfileInput({ ...validProfile, displayName: "Mary O'Neil-Smith" }, areaCityById),
    ).toBeNull();
  });

  it('rejects an area from a different city', () => {
    expect(
      validateProfileInput({ ...validProfile, areaId: 'limassol-area-id' }, areaCityById),
    ).toBe('profileValidationLocation');
  });

  it('rejects invalid formats and radius values', () => {
    expect(
      validateProfileInput({ ...validProfile, preferredFormats: [9 as 5] }, areaCityById),
    ).toBe('profileValidationLocation');
    expect(validateProfileInput({ ...validProfile, maxRadiusKm: 0 }, areaCityById)).toBe(
      'profileValidationLocation',
    );
  });

  it('keeps the shirt number within the supported range', () => {
    expect(validateProfileInput({ ...validProfile, shirtNumber: 0 }, areaCityById)).toBe(
      'profileValidationLocation',
    );
    expect(validateProfileInput({ ...validProfile, shirtNumber: 100 }, areaCityById)).toBe(
      'profileValidationLocation',
    );
  });
});

describe('isAvailabilityValue', () => {
  it('accepts weekdays and legacy day parts but rejects unknown values', () => {
    expect(isAvailabilityValue('tue')).toBe(true);
    expect(isAvailabilityValue('weekday_evening')).toBe(true);
    expect(isAvailabilityValue('someday')).toBe(false);
  });
});

describe('profile option guards', () => {
  it('accepts only documented position, level, foot, and format values', () => {
    expect(isPosition('midfielder')).toBe(true);
    expect(isPosition('coach')).toBe(false);
    expect(isSkillLevel('advanced')).toBe(true);
    expect(isSkillLevel('professional')).toBe(false);
    expect(isStrongFoot('both')).toBe(true);
    expect(isStrongFoot('ambidextrous')).toBe(false);
    expect(isFormat(11)).toBe(true);
    expect(isFormat(9)).toBe(false);
  });
});
