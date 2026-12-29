import { describe, expect, it } from 'vitest';
import { getAge, isAdult, isMinor } from '../src/index.js';

// Fabricated IDs only.
describe('isMinor', () => {
  it('returns true on the day before the 18th birthday and false on the birthday', () => {
    const id = '29901150101234'; // 1999-01-15
    const dayBefore = new Date(Date.UTC(2017, 0, 14));
    const birthday = new Date(Date.UTC(2017, 0, 15));

    expect(isMinor(id, dayBefore)).toBe(true);
    expect(isMinor(id, birthday)).toBe(false);
  });

  it('handles clearly adult and clearly minor holders', () => {
    const ref = new Date(Date.UTC(2026, 0, 15));
    expect(isMinor('29901150101234', ref)).toBe(false); // 27
    expect(isMinor('31501150101234', ref)).toBe(true); // 11
  });

  it('agrees with isAdult and getAge', () => {
    const ref = new Date(Date.UTC(2026, 0, 15));
    for (const id of ['29901150101234', '30801150101234', '30801160101234', '31501150101234']) {
      const adult = isAdult(id, 18, ref);
      const age = getAge(id, ref);
      expect(isMinor(id, ref)).toBe(adult === null ? null : !adult);
      expect(isMinor(id, ref)).toBe(age === null ? null : age < 18);
    }
  });

  it('returns null for invalid IDs', () => {
    expect(isMinor('invalid')).toBeNull();
    expect(isMinor('')).toBeNull();
    expect(isMinor('29902300101234')).toBeNull(); // 30 February
    expect(isMinor('29901150101234', new Date(Date.UTC(1990, 0, 1)))).toBeNull(); // future DOB
  });
});
