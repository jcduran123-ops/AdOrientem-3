// src/data/calendar.js — Byzantine liturgical calendar

/**
 * Calculate Eastern (Julian) Pascha for a given year,
 * converted to the Gregorian calendar (+13 days).
 */
export function getEasternPascha(year) {
  const a = year % 4;
  const b = year % 7;
  const c = year % 19;
  const d = (19 * c + 15) % 30;
  const e = (2 * a + 4 * b - d + 34) % 7;
  const f = Math.floor((d + e + 114) / 31);
  const g = ((d + e + 114) % 31) + 1;
  const julian = new Date(year, f - 1, g);
  julian.setDate(julian.getDate() + 13); // Julian → Gregorian
  return julian;
}

/**
 * Get liturgical season for a given date.
 * Returns a season key string.
 */
export function getLiturgicalSeason(date) {
  const year = date.getFullYear();
  const pascha = getEasternPascha(year);
  const day = Math.round((date - pascha) / 86400000);
  const m = date.getMonth() + 1;
  const d = date.getDate();

  if (day === 0) return 'pascha';
  if (day >= -7 && day < 0) return 'holy-week';
  if (day >= -48 && day < -7) return 'great-fast';
  if (day > 0 && day <= 50) return 'pentecost';
  if ((m === 11 && d >= 15) || (m === 12 && d <= 24)) return 'nativity-fast';
  return 'ordinary';
}

/**
 * Get the current tone of the Oktoechos (1–8).
 * Anchored to 2024-05-12 as Tone 1 Sunday.
 */
export function getTone(date) {
  const anchor = new Date('2024-05-12');
  const weeks = Math.floor((date - anchor) / (7 * 86400000));
  return ((weeks % 8) + 8) % 8 + 1;
}

/**
 * Get fasting rule key for a given date.
 */
export function getFastKey(date) {
  const year = date.getFullYear();
  const pascha = getEasternPascha(year);
  const day = Math.round((date - pascha) / 86400000);
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const dow = date.getDay(); // 0=Sun

  // Great Fast
  if (day >= -48 && day < -7) {
    return (dow === 0 || dow === 6) ? 'fast_lenten_weekend' : 'fast_strict_lent';
  }
  // Holy Week
  if (day >= -7 && day < 0) return 'fast_strict_lent';
  // Bright Week
  if (day >= 0 && day <= 7) return 'fast_bright';

  // Nativity Fast (Nov 15 – Dec 24)
  if ((m === 11 && d >= 15) || (m === 12 && d <= 24)) {
    if (dow === 0 || dow === 6) return 'fast_nativity_weekend';
    if (dow === 3 || dow === 5) return 'fast_nativity_strict';
    return 'fast_nativity';
  }

  // Apostles Fast (Monday after All Saints → June 28)
  const allSaints = new Date(pascha.getTime() + 49 * 86400000);
  const apostlesEnd = new Date(year, 5, 28);
  if (date > allSaints && date <= apostlesEnd) {
    return (dow === 0 || dow === 6) ? 'fast_apostles_weekend' : 'fast_apostles';
  }

  // Dormition Fast (Aug 1–14)
  if (m === 8 && d >= 1 && d <= 14) {
    return (dow === 0 || dow === 6) ? 'fast_dormition_weekend' : 'fast_dormition';
  }

  // Special strict fast days
  if (m === 1 && d === 5) return 'fast_theophany_eve';
  if (m === 8 && d === 29) return 'fast_beheading';
  if (m === 9 && d === 14) return 'fast_cross';

  // Weekly fasts
  if (dow === 3) return 'fast_wednesday';
  if (dow === 5) return 'fast_friday';

  return 'fast_none';
}

/**
 * Returns 'strict', 'fast', or 'none' for UI styling.
 */
export function getFastLevel(key) {
  const strict = ['fast_strict_lent', 'fast_nativity_strict', 'fast_dormition',
                  'fast_theophany_eve', 'fast_beheading', 'fast_cross'];
  const none = ['fast_bright', 'fast_none', 'fast_lenten_weekend',
                'fast_nativity_weekend', 'fast_dormition_weekend', 'fast_apostles_weekend'];
  if (strict.includes(key)) return 'strict';
  if (none.includes(key)) return 'none';
  return 'fast';
}

/**
 * Get the day-of-year (1–366).
 */
export function getDayOfYear(date) {
  const start = new Date(date.getFullYear(), 0, 0);
  return Math.floor((date - start) / 86400000);
}

/**
 * Map calendar day to scripture reading day (1–365).
 */
export function getScriptureDay(date) {
  const start = new Date(date.getFullYear(), 0, 1);
  const diff = date - start;
  const dayOfYear = Math.floor(diff / 86400000) + 1; // 1-indexed
  return Math.min(365, Math.max(1, dayOfYear));
}

/**
 * Get display name of a weekday in English.
 */
export const WEEKDAY_NAMES_EN = [
  'Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'
];
