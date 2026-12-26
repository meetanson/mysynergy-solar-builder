/**
 * 正式網址只有一個：https://solar.mysynergy.com.my
 * WhatsApp 分享卡、Google 收錄和 404 頁都靠它。舊網域已經停用，寫回去的話客人會點到打不開的頁面。
 * There is one public address. The old domain no longer opens, so it must never come back.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { expect, it } from 'vitest';
import { SITE } from './contact';

const BUILDER = 'https://solar.mysynergy.com.my/';
const page = readFileSync('index.html', 'utf8');
const attribute = (pattern: RegExp) => page.match(pattern)?.[1];

it('tells Google and share cards the same address', () => {
  expect(attribute(/<link rel="canonical" href="([^"]+)"/)).toBe(BUILDER);
  expect(attribute(/<meta property="og:url" content="([^"]+)"/)).toBe(BUILDER);
  expect(attribute(/<meta property="og:image" content="([^"]+)"/)).toBe(`${BUILDER}og.jpg`);
  expect(existsSync('public/og.jpg')).toBe(true);
});

it('links back to the company site and to the builder from the 404 page', () => {
  const notFound = readFileSync('public/404.html', 'utf8');
  for (const address of [BUILDER, ...Object.values(SITE)]) expect(notFound).toContain(`href="${address}"`);
  expect(Object.values(SITE).every((address) => address.startsWith('https://mysynergy.com.my/'))).toBe(true);
});

it('ships no old or temporary address', () => {
  const files = ['index.html', 'README.md', ...['public', 'src'].flatMap((folder) =>
    readdirSync(folder, { recursive: true, encoding: 'utf8' }).map((file) => `${folder}/${file}`))]
    .filter((file) => /\.(html|txt|md|tsx?|css|svg)$/.test(file) && !file.endsWith('.test.ts'));
  expect(files).toContain('src/config/contact.ts');
  expect(files).toContain('public/robots.txt');
  for (const file of files) expect(readFileSync(file, 'utf8'), file).not.toMatch(/singersolar\.asia|onrender\.com|github\.io/i);
});
