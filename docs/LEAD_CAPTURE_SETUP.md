# 客戶資料接收設定（Google Sheet + email 通知）

聯絡表單 → `src/lib/lead.ts` → Google Apps Script（`docs/lead-script.gs`）→ Google Sheet 一列 → 寄 email 通知。

**claude.ai 上的 artifact 連結不能用這個功能**：那裡會擋掉傳往其他網站的資料。網站要放在一般網址（例如 GitHub Pages）才收得到名單。

1. 用公司的 Google 帳號開 https://sheets.new ，取名後，點「擴充功能 → Apps Script」。
2. 貼上 `docs/lead-script.gs` 全部內容，把 `TOKEN` 換成一串長亂碼。通知預設寄給部署的帳號；要寄給別人就填 `TEAM_EMAIL`。
3. 部署 → 新增部署作業 → 網頁應用程式 → 執行身分「我」→ 誰可以存取「所有人」→ 部署並授權 → 複製網址。
4. 用瀏覽器打開網址，看到 `"status":"ready"` 就成功。
5. 在專案根目錄建 `.env.pages.local`（已設定不進 GitHub）：
   ```
   VITE_LEAD_URL=步驟 3 的網址
   VITE_LEAD_TOKEN=步驟 2 的亂碼
   ```
   只有 `scripts/publish-pages.sh` 打包公開版時會讀。平常的 `npm run dev`、`npm run build` 都是預覽模式，不會送出資料。
6. 自己填一次表單，確認 Sheet 多一列、收到通知，再刪掉測試資料。

改了 Apps Script 之後，要到「管理部署作業 → 編輯 → 新版本」重新部署，網址才不會變。

## 防亂灌
- 隱藏欄位：機器人填了就丟掉。
- 同一裝置：同一個號碼一小時最多 3 筆，10 分鐘內重複不送。展覽平板可以登記很多不同的人。
- 伺服器：檢查 token 和每個欄位，同一號碼一天 5 筆，全部一天 500 筆。
- token 打包後訪客看得到，只能擋隨手亂送的人。真正的保護是伺服器端的檢查。通知信箱只寫在 Apps Script，網頁改不了。

## 斷網
名單會先存在裝置上，連上後自動補送並刪除。

## 個資（PDPA）
只收名字、手機（馬來西亞或新加坡）、州屬和同意。Sheet 只分享給需要跟進的同事；客人要求就刪除。表單上的說明是白話摘要，不是法律意見，正式使用前請公司確認。
