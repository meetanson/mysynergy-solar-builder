import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { leadSettingsProblem } from './src/lib/leadSettings';

async function fingerprint(script: string) {
  const sum = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(script)));
  return ` 'sha256-${btoa(String.fromCharCode(...sum))}'`;
}

/**
 * 打包時加上規則：頁面只准執行自己的程式，也只准連自己的網址（有設接收名單時再加上 Google）。
 * 就算有人塞進別的程式，瀏覽器也不會執行，資料也送不出去。
 * The built page may only run its own scripts and contact its own address, plus Google when leads are collected.
 */
function contentPolicy(leadUrl = ''): Plugin {
  return {
    name: 'content-policy',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      async handler(html) {
        const own = await Promise.all([...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => fingerprint(m[1])));
        const google = leadUrl ? ` ${new URL(leadUrl).origin} https://script.googleusercontent.com` : '';
        const rules = [
          "default-src 'none'", `script-src 'self'${own.join('')}`, "style-src 'self' 'unsafe-inline'", "img-src 'self' data:",
          "font-src 'self' data:", `connect-src 'self'${google}`, "form-action 'self'", "base-uri 'none'",
        ].join('; ');
        const charset = '<meta charset="UTF-8" />';
        if (!html.includes(charset)) throw new Error('index.html 沒有 <meta charset> / no charset line to put the rules after');
        return html.replace(charset, `${charset}\n    <meta http-equiv="Content-Security-Policy" content="${rules}" />`);
      },
    },
  };
}

export default defineConfig(({ mode, command }) => {
  const { VITE_LEAD_URL: leadUrl, VITE_LEAD_TOKEN: leadToken } = loadEnv(mode, '.', 'VITE_');
  const problem = command === 'build' && leadSettingsProblem(leadUrl, leadToken);
  if (problem) throw new Error(problem);
  return { base: './', plugins: [react(), contentPolicy(leadUrl)], server: { port: 5173 } };
});
