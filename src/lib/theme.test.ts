import { describe, expect, it } from 'vitest';
import { themeAt, withTheme } from './theme';

describe('theme', () => {
  it('is day from 07:00 up to 19:00 and night otherwise', () => {
    expect([0, 6, 7, 12, 18, 19, 23].map(themeAt)).toEqual(['night', 'night', 'day', 'day', 'day', 'night', 'night']);
  });
  it('only passes a theme on when the visitor picked one', () => {
    expect(withTheme('https://mysynergy.com.my/zh/', null)).toBe('https://mysynergy.com.my/zh/');
    expect(withTheme('https://mysynergy.com.my/zh/', 'night')).toBe('https://mysynergy.com.my/zh/?theme=night');
  });
});
