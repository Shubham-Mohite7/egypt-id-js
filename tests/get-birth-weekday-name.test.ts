import { describe, expect, it } from 'vitest';
import { getBirthWeekdayName } from '../src/index.js';

// Fabricated IDs only: century digit, YYMMDD birth date, governorate 01 and made-up digits.
// 2000-01-16 was a Sunday, so 16..22 cover Sunday through Saturday.
const WEEKDAYS = [
  { id: '30001160101234', en: 'Sunday', ar: 'الأحد' },
  { id: '30001170101234', en: 'Monday', ar: 'الاثنين' },
  { id: '30001180101234', en: 'Tuesday', ar: 'الثلاثاء' },
  { id: '30001190101234', en: 'Wednesday', ar: 'الأربعاء' },
  { id: '30001200101234', en: 'Thursday', ar: 'الخميس' },
  { id: '30001210101234', en: 'Friday', ar: 'الجمعة' },
  { id: '30001220101234', en: 'Saturday', ar: 'السبت' },
] as const;

describe('getBirthWeekdayName', () => {
  it('returns the English name by default and for en', () => {
    for (const day of WEEKDAYS) {
      expect(getBirthWeekdayName(day.id)).toBe(day.en);
      expect(getBirthWeekdayName(day.id, 'en')).toBe(day.en);
    }
  });

  it('returns the Arabic name for ar', () => {
    for (const day of WEEKDAYS) {
      expect(getBirthWeekdayName(day.id, 'ar')).toBe(day.ar);
    }
  });

  it('returns null for other locales', () => {
    for (const locale of ['fr', 'EN', 'ar-EG', '', null, 1]) {
      expect(getBirthWeekdayName('30001160101234', locale)).toBeNull();
    }
  });

  it('returns null for invalid IDs', () => {
    expect(getBirthWeekdayName('invalid')).toBeNull();
    expect(getBirthWeekdayName('', 'ar')).toBeNull();
    expect(getBirthWeekdayName('29902300101234')).toBeNull();
  });
});
