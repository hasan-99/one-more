import { describe, expect, it } from 'vitest';

import { bodyFont, displayFont } from './typography';

// The bundled Barlow files contain only a few Greek glyphs; text set in them falls back to the
// browser's default serif on the web. Greek must use a Greek-capable family.
describe('Greek typography', () => {
  it('never uses a Barlow family for Greek headings or body text', () => {
    const families = [
      displayFont('el'),
      bodyFont('el', 'regular'),
      bodyFont('el', 'medium'),
      bodyFont('el', 'semibold'),
    ];
    for (const family of families) expect(family).not.toMatch(/^Barlow/);
  });

  it('keeps the Barlow design for English', () => {
    expect(displayFont('en')).toBe('BarlowCondensed_800ExtraBold');
    expect(bodyFont('en', 'semibold')).toBe('Barlow_600SemiBold');
  });
});
