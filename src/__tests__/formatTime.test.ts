import { describe, expect, it } from 'vitest';
import { formatTime } from '../utils/format';

describe('formatTime', () => {
  it('formats a valid ISO timestamp as HH:MM:SS', () => {
    const result = formatTime('2026-11-05T09:10:05Z');
    expect(result).toMatch(/^\d{2}:\d{2}:\d{2}$/);
  });

  it('returns the input string when the date is invalid or empty', () => {
    expect(formatTime('')).toBe('');
    expect(formatTime('not-a-date')).toBe('not-a-date');
  });
});

