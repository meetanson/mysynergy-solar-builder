import { describe, expect, it } from 'vitest';
import { themeAt, withTheme } from './theme';

describe('theme', () => {
  it('is day from 07:00 up to 19:00 and night otherwise', () => {
    expect([0, 6, 7, 12, 18, 19, 23].map(themeAt)).toEqual(['night', 'night', 'day', 'day', 'day', 'night', 'night']);
  });
  it('only passes a theme on when the visitor picked one', () => {
    expect(withTheme('https://singersolar.asia/zh/', null)).toBe('https://singersolar.asia/zh/');
    expect(withTheme('https://singersolar.asia/zh/', 'night')).toBe('https://singersolar.asia/zh/?theme=night');
  });
});
