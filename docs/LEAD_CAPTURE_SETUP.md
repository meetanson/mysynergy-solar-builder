# 客戶資料接收設定（Google Sheet + email 通知）

聯絡表單 → `src/lib/lead.ts` → Google Apps Script（`docs/lead-script.gs`）→ Google Sheet 一列 → 寄 email 通知。

正式網站 https://solar.mysynergy.com.my 由 Render 打包。**Render 設好下面兩個變數，聯絡表單才會出現，而且會變成客人看到的第一步。** 沒設時客人直接選地點，網站不問聯絡資料。

## 接通，或更換 token

大約 10 分鐘。Google 和 Render 的畫面可能是英文，所以按鈕附上英文名稱。

**先在 Google（用公司的 Google 帳號）**

1. 打開收名單的 Google Sheet，點「擴充功能 Extensions → Apps Script」。還沒有的話，先到 https://sheets.new 建一份。
2. 舊程式的 `TEAM_EMAIL` 如果填過信箱，先抄下來。刪掉全部舊程式，貼上 `docs/lead-script.gs` 的全部內容，按儲存。裡面不用改任何字。
3. 上方的函式選單選 `newToken`，按「執行 Run」。Google 要求授權時，選公司帳號並允許。
4. 左邊「專案設定 Project Settings」最下面的「指令碼屬性 Script Properties」會多一個 `TOKEN`，後面那串亂碼第 7 步要用。通知要寄給別人，就在這裡加 `TEAM_EMAIL` 和信箱。
5. 「部署 Deploy → 管理部署作業 Manage deployments」→ 選現有的部署 → 鉛筆 Edit，然後：
   - 版本 Version：**新版本 New version**
   - 執行身分 Execute as：**我 Me**
   - 誰可以存取 Who has access：**任何人 Anyone**（不是「任何擁有 Google 帳戶的使用者」）

   按「部署 Deploy」，網址不會變。第一次部署改選「新增部署作業 New deployment → 網頁應用程式 Web app」，其他一樣。
6. 複製結尾是 `/exec` 的網址，用**無痕視窗**打開。看到 `"status":"ready","version":2` 就成功。

**再到 Render（solar.mysynergy.com.my 的服務）**

7. 左邊「Environment」→ 加兩個變數：

   | Key | Value |
   | --- | --- |
   | `VITE_LEAD_URL` | 第 6 步的 `/exec` 網址 |
   | `VITE_LEAD_TOKEN` | 第 4 步的 `TOKEN` |

8. 選「Save, rebuild, and deploy」。**這一步會更新正式網站。** 貼錯的話打包會停下來，記錄裡寫明哪一個不對，原本的網站不受影響。

**最後送一筆測試名單**

9. 用無痕視窗打開 https://solar.mysynergy.com.my ，名字填 TEST，手機填自己的，送出。
10. Sheet 多一列，信箱收到「New solar lead: TEST」，就接通了。刪掉測試的那一列。

`TOKEN` 和 `/exec` 網址只放在 Google 和 Render，不要貼進 GitHub、文件或聊天。

## 沒有收到名單

| 看到什麼 | 怎麼處理 |
| --- | --- |
| 無痕視窗打開 `/exec` 要登入，或說沒有權限 | 「誰可以存取」不是「任何人」。重做第 5 步，記得選「新版本」 |
| 有 `ready`，但沒有 `"version":2` | 還是舊程式。重做第 5 步，選「新版本」 |
| `"status":"token missing"` | 重做第 3 步 |
| Render 打包失敗，記錄裡有 `VITE_LEAD_…不對` | 照訊息重貼那一個，再打包一次 |
| 網站沒有出現表單 | 變數還沒設，或設了還沒重新打包。填過表單的瀏覽器不會再問，請用無痕視窗 |
| 表單送出了，Sheet 沒有新的一列 | 兩邊的 token 不一樣，或網址是另一份 Sheet 的。重貼後再打包。名單會留在客人的裝置上，客人下次打開網站時自動補送 |
| Sheet 有資料，沒收到信 | 看垃圾郵件，並檢查 `TEAM_EMAIL`。個人 Gmail 每天最多寄給 100 位收件人，超過時名單仍會存 |

## 關於 token

- 打包後訪客看得到 token，它只能擋隨手亂送的人。真正的保護是 Google 那邊的檢查，見下一節。
- 2026-12-24 的 token 已經不能再用：它跟著 GitHub Pages 舊版網站進了公開的 `gh-pages` 分支。做完上面的步驟，它就失效。
- **舊版網站還開著**，客人在那裡留的資料會送不進來。換好 token 後把它關掉：GitHub 的 repo → Settings → Pages → 右邊的 ⋯ → Unpublish site，再刪掉 `gh-pages` 分支。

## 防亂灌
- 隱藏欄位：機器人填了就丟掉。
- 同一裝置：同一個號碼一小時最多 3 筆，10 分鐘內重複不送。展覽平板可以登記很多不同的人。
- 伺服器：檢查 token 和每個欄位，同一號碼一天 5 筆，全部一天 500 筆。
- 通知信箱只寫在 Google，網頁改不了。

## 斷網，或 token 剛換過
名單會先存在裝置上，連上後自動補送並刪除。同一筆送兩次也只會存一列。

## 個資（PDPA）
只收名字、手機（馬來西亞或新加坡）、州屬和同意。Sheet 只分享給需要跟進的同事；客人要求就刪除。表單上的說明是白話摘要，不是法律意見，正式使用前請公司確認。
