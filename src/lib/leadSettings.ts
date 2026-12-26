/**
 * 打包前檢查接收名單的兩個設定，由 vite.config.ts 呼叫。
 * 填錯就停止打包：Render 會保留上一版網站，不會上線一張收不到名單的表單。
 * A wrong value stops the build, so the previous site stays up instead of a form that loses leads.
 */
export function leadSettingsProblem(url = '', token = ''): string | null {
  if (!url && !token) return null; // 沒設定 = 不顯示表單 / not set up, so there is no form
  if (!/^https:\/\/script\.google\.com\/(a\/)?macros\/([\w.-]+\/)?s\/[\w-]{20,}\/exec$/.test(url)) {
    return 'VITE_LEAD_URL 不對：要貼 Apps Script 部署後的網址，開頭是 https://script.google.com/，結尾是 /exec，前後不要有空白或引號。The address must be the deployed web app, ending with /exec.';
  }
  if (!/^[\w-]{20,}$/.test(token)) {
    return 'VITE_LEAD_TOKEN 不對：要貼 Apps Script 指令碼屬性裡 TOKEN 的內容，前後不要有空白或引號。Paste the value of TOKEN from the script properties.';
  }
  return null;
}
