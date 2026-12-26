import { expect, it } from 'vitest';
import { leadSettingsProblem } from './leadSettings';

const url = 'https://script.google.com/macros/s/AKfycbx_0123456789-abcdefghij/exec';
const token = '0123456789abcdef0123456789abcdef';

it('builds without the form when nothing is set, and with it when both are right', () => {
  expect(leadSettingsProblem()).toBeNull();
  expect(leadSettingsProblem('', '')).toBeNull();
  expect(leadSettingsProblem(url, token)).toBeNull();
  expect(leadSettingsProblem(url.replace('/macros/', '/a/macros/example.com/'), token)).toBeNull();
});

it('stops the build instead of publishing a form that loses leads', () => {
  for (const bad of ['', url.replace('/exec', '/dev'), `${url} `, `"${url}"`, `${url}?x=1`, 'https://docs.google.com/spreadsheets/d/abc/edit', 'https://script.google.com.evil.example/macros/s/AKfycbx_0123456789-abcdefghij/exec']) {
    expect(leadSettingsProblem(bad, token), bad).toContain('VITE_LEAD_URL');
  }
  for (const bad of ['', 'short', `${token} `, `${token}\n`, `"${token}"`]) expect(leadSettingsProblem(url, bad), bad).toContain('VITE_LEAD_TOKEN');
});

it('never prints the values it checks', () => {
  expect(leadSettingsProblem(`${url} `, token)).not.toContain('AKfycbx');
  expect(leadSettingsProblem(url, `${token} `)).not.toContain(token);
});
