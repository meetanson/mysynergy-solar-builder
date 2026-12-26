# 太陽能套餐自選組裝器 — AI 交接文件

- **專案名稱**：太陽能套餐自選組裝器（mysynergy-solar-builder）
- **公司全名**：MY SYNERGY O2 SOLAR POWER SDN. BHD.（一律全大寫，寫在 `src/config/contact.ts` 的 `COMPANY`）。logo 圖是「老鷹 + SYNERGY」，不等於公司全名
- **文件日期**：2026-12-23
- **目前版本**：`main`。推到 `main` 後，正式網址 https://solar.mysynergy.com.my 會自動更新（Render）。網域在 2026-12-25 由 singersolar.asia 換成 mysynergy.com.my，官網的網址寫在 `src/config/contact.ts`
- **原始碼（唯一依據）**：https://github.com/meetanson/mysynergy-solar-builder ，`main` 分支
- **目前狀態**：已上線，和官網 https://mysynergy.com.my 同一套外觀。價格還沒設定；正式網址沒有接收名單的網址，所以不顯示聯絡表單（見第 7.2 節）
- **讀者**：接手這個專案的 AI 或工程師。本文件說明架構、規則和決策；細節與程式不一致時，以 `main` 的程式碼為準。

---

## 0. 給接手 AI 的最重要事項（先讀這段）

1. **推到 `main` 就是上線。** 大改動先問委託人；12-24 的改版由委託人授權直接上線。
2. **所有價格都是 `null`**，畫面顯示「價格待定 / Price TBD / Harga belum ditetapkan」。不要自己編價格。
3. **所有元件資料只放在一個檔案**：`src/config/components.ts`。改價格、加規格、調估算參數都只改這裡。
4. **三種語言**：English（en，預設）、中文（zh）、Bahasa Melayu（ms）。`src/i18n/dict.ts` 用 `typeof zh` 型別鎖住，新增 key 時三組都要加，否則 TypeScript 編譯會失敗。
5. **給一般人看的數字一律是「估算」**，畫面上要標「估算」。白話成果（省多少錢、停電撐多久）是這個產品的核心價值，因為委託人回饋過：「小白根本看不懂發電能用多久」。
6. **要尊重 `prefers-reduced-motion`**：所有掉落、彈跳、電流動畫在「減少動態」模式下都要改成淡入或停止。
7. **以 GitHub 的 `main` 為準。** 用 `git clone` 取得原始碼，再執行 `npm install && npm run dev`。委託人電腦上沒有 git 的舊資料夾，以及 Google Drive **Handoffs** 裡的 zip，都是舊版，只當備份，不要在上面繼續改。
8. **repo 是公開的。** 不要提交密碼、金鑰、客戶資料或內部價格。前端設定（例如 `LEAD_CONFIG`）打包後訪客也看得到。
9. **推送或更新公開預覽前，先給委託人看過。**

---

## 1. 產品是什麼

這是馬來西亞太陽能公司 **MY SYNERGY O2 SOLAR POWER SDN. BHD.** 的客戶自選報價工具，概念參考「自己組漢堡」的點餐網站。客戶依序：

1. **填寫聯絡資料**（LeadGate）：名字、手機、州屬，並同意條款。只有打包時設了 `VITE_LEAD_URL` 才會出現；沒設就直接從選地點開始，姓名和地點改在報價單裡選填，跟著 WhatsApp 訊息送出。
2. **選案件類型**：住家（約 3–15 kWp）或公司廠房（約 50–500 kWp）。
3. **輸入每月電費**，系統跟著電費自動配好。選好地點就先用預設電費配一套，不會看到空屋頂。自己加減過配件後就不再自動改，要重配才按「依 RM X 電費幫我配」。
4. **加減元件**：太陽能板、逆變器、電池、控制器與監控。元件依規格分組並排序。
5. 元件會**帶著重力和彈跳掉進舞台**：板子掉到屋頂上，設備落在地面。舞台上的數字即時更新。
6. 看到**白話成果**：每月約省 RM、用電抵銷 %、停電可撐多久、大太陽時能同時開哪些電器、一天的電從哪來。
7. 按「取得報價」，元件飛進報價單圖示，接著開啟報價單摘要。摘要可以複製成文字；設定聯絡方式後，還可以用 WhatsApp 傳給公司。

這是純前端工具，**沒有自己的後端、資料庫、登入或付款**。客戶資料表單設計成送到 Google Apps Script，再寫進 Google Sheet，但網址還沒設定（見第 7.2 節）。已加入報價單的配置會寫進瀏覽器 `localStorage`（鍵名 `mysynergy.solarBuilder.quotes.v1`），重新整理後還原；「清空重新組」會清掉這份清單。正在組裝的草稿放在 `sessionStorage`，重新整理還在，關掉分頁就清掉。讀取時會丟掉壞掉的 JSON、未知元件 id，並把數量收成非負整數。私密瀏覽或容量滿了就略過儲存，不讓頁面當掉。

---

## 2. 技術棧與指令

| 項目 | 版本 / 設定 |
|---|---|
| 建置工具 | Vite 6.4.6（`base: './'`，開發埠 5173）。打包時會在頁面加上安全規則，見 `vite.config.ts` 的 `contentPolicy()` |
| UI | React 18.3.1 + TypeScript 5.6.3（strict） |
| 樣式 | Tailwind CSS 3.4.15 + PostCSS + autoprefixer |
| 動畫 | Framer Motion 11.11.17（根元件包 `<MotionConfig reducedMotion="user">`） |
| 字型 | Inter（英文、數字）放在 `src/assets/inter-latin.woff2`，中文用裝置自己的字型。不連 Google Fonts |
| Node | 開發機器使用 v24 |

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # tsc -b && vite build → dist/
npm run preview   # 預覽打包結果
npm test          # Vitest 單元測試（計算、三語文案、元件資料、客戶資料驗證）
```

repo 裡沒有 `.claude/launch.json`。要用 Claude Code 桌面版預覽，需自行建立（執行 `npm run dev`，port 5173）。

`package.json` 的 dependencies 只有 `border-beam`、`framer-motion`、`qrcode-generator`、`react`、`react-dom`。devDependencies 有 `@types/react`、`@types/react-dom`、`@vitejs/plugin-react`、`autoprefixer`、`postcss`、`tailwindcss`、`typescript`、`vite`、`vitest`。

---

## 3. 檔案結構（`src/` 約 4,800 行，含測試）

```
mysynergy-solar-builder/
├─ index.html                 標題與分享資訊、color-scheme、決定太陽 / 月亮主題的小程式
├─ package.json / vite.config.ts / vitest.config.ts / tsconfig.json
├─ tailwind.config.js / postcss.config.js
├─ README.md                  給委託人看的：怎麼改價格、加規格、估算公式
├─ HANDOFF.md                 本文件
├─ THIRD_PARTY_NOTICES.md      第三方 UI 元件的授權聲明
├─ docs/LEAD_CAPTURE_SETUP.md 客戶資料接收設定（Google Sheet + Apps Script + PDPA）
└─ src/
   ├─ main.tsx                StrictMode → MotionConfig(reducedMotion="user") → LanguageProvider → App
   ├─ App.tsx                 頁首、LeadGate → CaseSelect → Workbench 切換、送出流程、手機成果抽屜 ImpactSheet
   ├─ Workbench.tsx           組裝頁版面（lazy load）
   ├─ index.css               Tailwind、.ui、.tnum、pv-cell、skeleton、keyframes、電費滑桿、.fade-in / .rise-in
   ├─ config/components.ts    ★ 元件資料唯一來源：型別、元件、常數、估算參數、電器清單
   ├─ config/contact.ts       ★ 公司全名、WhatsApp（+60 11-5336 3999）、email（bp.mysyg@gmail.com，之後可能會改）
   ├─ lib/calc.ts             summarize()、gainPerTap()、fmtGain()、round()、formatMoney()
   ├─ lib/impact.ts           computeImpact()、recommendInverter()、recommend()、fmtTime()
   ├─ lib/lead.ts             ★ LEAD_CONFIG、州屬清單、validateLead()、invalidFields()、spamGuard()、submitLead()
   ├─ lib/scenePower.ts       白天 / 晚上 / 停電時的供電來源（場景用）
   ├─ lib/cn.ts               合併 className
   ├─ lib/useDialog.ts        對話框共用：焦點進入、Tab 鎖定、Esc、鎖捲動、關閉後焦點返回
   ├─ lib/useCountUp.ts       數字跳動 hook
   ├─ lib/theme.ts            ★ 太陽 / 月亮主題：themeAt()、switchTheme()、useTheme()、withTheme()
   ├─ state/useBuild.ts       useReducer：caseType、buildCase、qty、bill、quotes；報價清單同步 localStorage
   ├─ state/quoteStorage.ts   讀寫 `mysynergy.solarBuilder.quotes.v1`，並清掉壞資料
   ├─ i18n/dict.ts            zh / en / ms 三組文案
   ├─ i18n/warningText.ts     把 Warning 轉成文案（Stage 和 QuoteSummary 共用）
   ├─ i18n/LanguageContext.tsx  useT() → { lang, setLang, t, l }
   ├─ **/*.test.ts            Vitest：address（正式網址）、calc、impact、scenePower、lead、components、dict、useBuild
   └─ components/
      ├─ Steps.tsx            流程進度：聯絡資料 → 選案件 → 組裝 → 報價
      ├─ LeadGate.tsx         第一步：聯絡資料 + 條款 + PDPA（文案寫在檔案內）
      ├─ CaseSelect.tsx       第二步：住家 / 廠房兩張卡片
      ├─ Buildings.tsx        住家和廠房插畫、天空、樹、屋頂座標；Scene、LeadGate、CaseSelect 共用
      ├─ Tilt.tsx             滑鼠移動時輕微傾斜（自寫）
      ├─ vendor/              改自第三方元件庫：highlight、glare-hover、texture-button、sliding-number
      ├─ Header.tsx           Logo、LangToggle（中 / EN / BM）、QuoteButton（數量徽章）
      ├─ Skeleton.tsx         Workbench 載入中的骨架畫面
      ├─ BillInput.tsx        電費數字輸入 + 滑桿 + 「依 RM X 電費幫我配」
      ├─ Stage.tsx            舞台：白話 KPI、Scene、空舞台提示、警告、ApplianceRow、GainPops
      ├─ Scene.tsx            SVG 場景（440×300）：房子 / 廠房、屋頂板子、設備、電流
      ├─ ApplianceRow.tsx     LoadSim（共用狀態）、ApplianceRow（用量條）、ApplianceChips（電器開關）
      ├─ ImpactPanel.tsx      24 小時時間軸、停電可撐多久、「怎麼估算的？」；匯出 useFmtHours
      ├─ ComponentGrid.tsx    各類別元件清單、「建議」徽章、類別分頁 CategoryTabs
      ├─ ComponentCard.tsx    單一元件卡：規格、價格、增益晶片、+/− 步進器
      ├─ GainPop.tsx          「+0.47 kW」浮動數字；useGainText
      ├─ CheckoutBar.tsx      固定底部結帳條（白話摘要 + CTA）
      ├─ QuoteSummary.tsx     報價單 modal（聯絡卡片 + 表格 + 複製文字）
      ├─ ContactCard.tsx      WhatsApp / email 下一步；沒設定聯絡方式時不顯示
      ├─ EmptyState.tsx       報價單的空狀態
      ├─ FlyToCart.tsx        小板子沿弧線飛進報價單圖示
      ├─ Toast.tsx            頂部提示
      └─ Icon.tsx             自繪 SVG 圖示（電器 + 類別），不用 emoji
```

---

## 4. 資料模型：`src/config/components.ts`

### 4.1 型別

```ts
export type Lang = 'zh' | 'en' | 'ms';
export type L10n = { zh: string; en: string; ms: string };
export type CaseType = 'residential' | 'commercial';
export type Category = 'panel' | 'inverter' | 'battery' | 'controller';

export interface SolarComponent {
  id: string;                 // 唯一
  category: Category;
  cases: CaseType[];          // 出現在哪些案件
  name: L10n;
  specLabel: L10n;            // 卡片上的規格晶片
  specs: { watt?: number; kw?: number; kwh?: number }; // 板子用 watt、逆變器用 kw、電池用 kwh
  tier: number;               // 同類別排序，小的在前；板子 tier>1 在屋頂上用琥珀色邊框
  price: number | null;       // 每 unit 價格（RM）；null = 價格待定
  unit: L10n;                 // 片 / 台 / 組
  maxQty: number;
  step?: number;              // 每按一次 +/− 加減幾個（廠房板子 10）
  exclusive?: boolean;        // 同類別只能選一種型號（選新的會換掉舊的）
}
```

### 4.2 全域常數

| 常數 | 值 | 用途 |
|---|---|---|
| `CURRENCY` | `'RM'` | 貨幣符號 |
| `PEAK_SUN_HOURS` | `3.5` | 日發電 = kWp × 3.5（馬來西亞平均） |
| `INVERTER_OVERSIZE_RATIO` | `1.3` | 板子 kWp > 逆變器 kW × 1.3 時顯示提醒；也用來挑「建議」逆變器 |
| `PEAK_DERATE` | `0.85` | 大太陽時實際輸出 = 標稱瓦數 × 0.85 |
| `BATTERY_USABLE` | `0.9` | 電池可用深度 |
| `SOLAR_HOURS` | `[8, 18]` | 太陽能主要供電時段 |
| `AIRCON_KW` | `1.2` | 一台 1.5HP 冷氣，用來算「可同時開幾台冷氣」 |
| `CATEGORY_ORDER` | panel, inverter, battery, controller | 類別順序 |
| `OPTIONAL_CATEGORIES` | battery, controller | 卡片標題旁顯示「選配」 |

### 4.3 案件類型 `CASE_TYPES`

| 案件 | kwpRange（建議範圍） | panelsPerTile（舞台一格代表幾片板） | roofSlots | roofCols |
|---|---|---|---|---|
| residential 住家 | [3, 15] | 1 | 30 | 10 |
| commercial 廠房 | [50, 500] | 10 | 80 | 16 |

### 4.4 元件清單（全部 `price: null`）

**住家 Residential**

| id | 類別 | 名稱（zh） | specs | tier | maxQty | 其他 |
|---|---|---|---|---|---|---|
| res-panel-550 | panel | 單晶太陽能板 550W | watt 550 | 1 | 30 | 單位：片 |
| res-panel-620 | panel | 高效單晶太陽能板 620W（N 型） | watt 620 | 2 | 30 | |
| res-inv-hybrid-5/8/10/12 | inverter | 混合式逆變器 5 / 8 / 10 / 12kW | kw | 1–4 | 1 | **exclusive**（住家只裝一台）；單位：台 |
| res-bat-5/10/15 | battery | 磷酸鐵鋰電池 5 / 10 / 15kWh | kwh | 1–3 | 10 | **不是 exclusive**，可以混搭疊加；單位：組 |
| res-ctrl-mppt | controller | MPPT 充電控制器（60A） | – | 1 | 2 | |
| res-ctrl-monitor | controller | Wi-Fi 監控模組（手機 App） | – | 2 | 1 | |

**廠房 Commercial**

| id | 類別 | 名稱（zh） | specs | tier | maxQty | 其他 |
|---|---|---|---|---|---|---|
| com-panel-620 | panel | 單晶太陽能板 620W | watt 620 | 1 | 800 | step 10 |
| com-panel-700 | panel | 雙面發電太陽能板 700W（TOPCon） | watt 700 | 2 | 800 | step 10 |
| com-inv-string-50/100/150 | inverter | 組串式逆變器 50 / 100 / 150kW（三相） | kw | 1–3 | 8 | 可多台並聯 |
| com-bat-50/100/200 | battery | 商用儲能櫃 50 / 100 / 200kWh | kwh | 1–3 | 10 | 可混搭；單位：台 |
| com-ctrl-meter | controller | 智慧電表（三相雙向） | – | 1 | 4 | |
| com-ctrl-monitor | controller | 廠房監控系統（雲端 + 告警） | – | 2 | 1 | |

逆變器和電池在程式裡用 `[5, 8, 10, 12].map(...)` 這種寫法一次產生好幾個規格。若要不同規格不同價格，可以用查表：`price: INV_PRICE[kw] ?? null`。三語名稱都寫在每一筆的 `{ zh, en, ms }` 欄位裡。

### 4.5 白話估算參數 `IMPACT`

| 欄位 | 住家 | 廠房 | 意義 |
|---|---|---|---|
| tariff | 0.50 | 0.45 | 用電費反推用電量的電價 RM/kWh |
| selfRate | 0.4443 | 0.45 | 自己用掉一度太陽能實際省多少 RM |
| exportRate | 0.2703 | 0 | 賣回電網一度抵多少 RM；工商跟 SMP 浮動，先當 0 |
| dayMatch | 0.8 | 0.9 | 白天用電最多有多少比例能即時用到太陽能 |
| defaultBill | 300 | 20,000 | 電費輸入預設值（RM） |
| billRange | [80, 1500] | [3000, 150000] | 滑桿範圍 |
| billStep | 10 | 500 | 滑桿每格 |
| dayShare | 0.4 | 0.75 | 白天（8am–6pm）用電佔全天比例 |
| backupBasicKw | 0.5 | 20 | 停電時的基本用電 |
| backupHeavyKw | 1.7 | 80 | 基本用電 + 冷氣（住家）或 + 生產設備（廠房） |

### 4.6 電器解鎖清單 `APPLIANCES`（耗電依序累加）

**住家**：10 盞 LED 燈 0.1 → 冰箱 0.15 → 電視 0.1 → 3 台風扇 0.15 → 洗衣機 0.5 → 冷氣（1.5HP）1.2 → 第二台冷氣 1.2 → 電熱水器 3.0 → 電動車充電 7.0 kW

**廠房**：廠房照明 5 → 辦公室冷氣 15 → 電腦與伺服器 6 → 冷藏室 20 → 空壓機 30 → 生產線 75 → 電動貨車充電 50 → 第二條生產線 75 → 中央冷氣系統 120 kW

每一項都有 `icon`（IconName：bulb, fridge, tv, fan, washer, aircon, heater, ev, compressor, gear）和三語名稱。類別圖示 `CATEGORY_ICON`：panel / inverter / battery / controller。

輔助函式：`COMPONENT_BY_ID`（id → 元件），`componentsFor(caseType, category)`（過濾後依 tier 排序）。

---

## 5. 計算邏輯

### 5.1 `summarize(caseType, qty)`（`lib/calc.ts`）→ `Summary`

- `items`：數量 > 0 的元件，依類別順序再依 tier 排序；每列 `subtotal = price × qty`，價格是 null 時 subtotal 也是 null。
- `kwp = Σ(watt × qty) / 1000`
- `inverterKw = Σ(kw × qty)`，`batteryKwh = Σ(kwh × qty)`（不同型號直接加總）
- `dailyKwh = kwp × PEAK_SUN_HOURS`
- `peakKw = kwp × PEAK_DERATE`；有逆變器時取 `min(上式, inverterKw)`
- `total`：**所有**已選元件都有價格時才是數字，否則是 `null`
- `warnings`（舞台頂部只顯示第一個）：
  - `noInverter`：有板子但沒有逆變器
  - `oversize`：`kwp > inverterKw × 1.3`
  - `range`：kWp 超出該案件的 kwpRange

### 5.2 `gainPerTap(comp)` — 每按一次 + 增加多少

- 板子（n = step）：`peak = watt×n/1000×0.85` kW、`daily = watt×n/1000×3.5` kWh/天
- 電池：`store = kwh×n` kWh
- 逆變器：`output = kw×n` kW
- `fmtGain(v)`：≥100 取整數，≥10 取 1 位小數，否則取 2 位小數

### 5.3 `computeImpact(summary, caseType, monthlyBill)`（`lib/impact.ts`）→ `Impact`

```
usageKwh   = max(0, bill) / tariff               // 每月用電
monthlyKwh = dailyKwh × 30                       // 每月發電

// 每月省多少（每天計，最後 × 30）。賣回電網的電不能當全價
use        = usageKwh / 30
direct     = min(dailyKwh, use × dayShare × dayMatch)          // 發電當下用掉
stored     = min(batteryKwh × 0.9, dailyKwh − direct, (use − direct) / 0.9)
selfUsed   = direct + stored × 0.9                              // 電池進出損耗 10%
credited   = min(dailyKwh − direct − stored, use − selfUsed)    // 最多抵到當月買電度數
savingsRm  = 30 × (selfUsed × selfRate + credited × exportRate)

coverage   = min(1, monthlyKwh / usageKwh)

// 電器解鎖：依序累加，夠 peakKw 就解鎖
unlocked = 能塞進 peakKw 的前 N 項；next = 下一項 + 還差多少 kW
aircons  = floor(peakKw / 1.2)

usableKwh    = batteryKwh × 0.9
backupBasicH = usableKwh / backupBasicKw
backupHeavyH = usableKwh / backupHeavyKw

// 24 小時時間軸
nightLen     = 24 − (18 − 8) = 14
dailyUse     = usageKwh / 30
dayUse       = dailyUse × dayShare;  nightUse = dailyUse − dayUse
excess       = max(0, dailyKwh − dayUse)
stored       = min(usableKwh, excess)
eveningLoad  = nightUse / nightLen
batteryHours = min(nightLen, stored / eveningLoad)
batteryEnd   = 18 + batteryHours                 // 可能超過 24，代表撐到隔天凌晨
solarDayShare = min(1, dailyKwh / dayUse)
segments：沒有板子 → 全天 grid；
          有板子 → battery[0, 超過24的部分] → grid → solar[8,18] → battery[18, batteryEnd] → grid
```

### 5.4 `recommend(caseType, bill)` — 「幫我配一套」

1. 目標 kWp = `usage / (30 × 3.5)`，夾在 kwpRange 內。
2. 用該案件第一款（tier 1）板子：`n = ceil(target×1000 / watt / step) × step`，上限是 maxQty，而且總容量不會超過 kwpRange 的上限。
3. 逆變器用 `recommendInverter(caseType, kwp)`：需求是 `kwp / 1.3`，在每一款裡找「台數 × kW」最小的組合（台數 ≤ maxQty）；容量相同時選台數少的。沒有任何一款夠用時回傳 `null`。元件清單的「建議 × N」徽章也用這個函式，所以兩邊一定一致。
4. 電池：目標 `夜間用電 × 0.7 / 0.9`。挑第一款 ≥ 目標的電池 1 組；都不夠時用最大款，取多組。
5. 監控：該類別最後一款（tier 最大）1 台。

### 5.5 `fmtTime(hour)`：18.5 → `6:30pm`，以 15 分鐘為單位，超過 24 會繞回隔天。`useFmtHours()`：≥48 小時顯示「X 天」，≥10 小時取整數，否則取 1 位小數。

### 5.6 已驗證的數字（改公式後請用這些回歸測試）

- 住家 10 × 550W → 5.5 kWp，19.25 kWh/天
- 住家電費 RM 300 →「幫我配一套」→ 11 × 550W、5kW 逆變器、10kWh 電池、Wi-Fi 監控 → 6.05 kWp、用電抵銷 100%、電池撐到約 4:30am、停電基本用電 18 小時
- 混搭 5kWh + 15kWh × 2 = 35kWh → 基本用電約 2.6 天、含冷氣約 19 小時
- 廠房電費 RM 20,000 → 690 × 620W = 427.8 kWp、7 × 50kW 逆變器、每月約省 RM 17,874
- 同一套 RM 300 住家每月約省 RM 238；只有 10 × 550W、沒有電池時約 RM 190
- 2026-12-24 用公司內部較細的逐時模型比對 48 個組合，低壓用戶的數字最多高 1%，多數較低
- 暫時把價格都改成 RM 1,000 時，總價會正常顯示並跳動（RM 253,000），測完已改回 null

這些數字由 `npm test` 回歸鎖定（`src/lib/calc.test.ts`、`src/lib/impact.test.ts`）。

---

## 6. 狀態管理：`state/useBuild.ts`

```ts
State = { caseType: CaseType | null; buildCase: CaseType | null; qty: Record<id, number>; bill: number; quotes: QuoteEntry[] }
QuoteEntry = { id: number; caseType; qty; bill }
```

| Action | 行為 |
|---|---|
| `setCase` | 選**不同**案件時清空 qty，電費設成該案件的 defaultBill。`null` 回到選案件畫面；之後再選同一種案件（`buildCase`）會保留已配好的元件和電費 |
| `inc` | 加 step，上限 maxQty；元件是 exclusive 且原本數量為 0 時，刪掉同類別其他型號 |
| `dec` | 減 step，到 0 時刪除該 key |
| `setQty` | 整包替換（「幫我配一套」用） |
| `setBill` | 設定電費 |
| `clear` | 清空 qty（不刪已存報價） |
| `startOver` | 清空 qty，並清空已存報價清單（記憶體與 localStorage） |
| `restore` | 還原 qty 和 quotes（提示裡的「復原」用） |
| `addQuote` | 把目前配置存成新的 QuoteEntry，放在陣列最前面（id = 目前最大 id + 1） |

`useBuild` 啟動時用 `loadQuotes()` 還原報價清單，之後 `quotes` 一變就寫回 `localStorage`（空清單則 `removeItem`）。寫入包在 try/catch 裡。只存已加入報價單的配置，不存目前正在組的草稿，也不存客戶個資。

---

## 7. 介面與版面

### 7.1 Header（sticky，高 64px，canvas 底色 + 細底線）
左側是 Logo、app 名稱（sm 以上才顯示）和「預覽版」徽章（375px 以上）；點擊會回到選案件畫面。右側是「更換案件」（sm 以上）、三段語言切換（選中的那段是滑動的深色膠囊）和報價單按鈕（數量徽章）。

**流程進度 `Steps`**：xl 以上在頁首中間，四個步驟都顯示；xl 以下只在前兩步（聯絡資料、選案件）的頁首下方顯示，組裝頁不佔空間。

### 7.2 第一步 LeadGate（客戶資料）
- 標題先說明工具能做什麼（「自己組太陽能，看每月省多少電費」），再請客戶留聯絡方式。手機版標題和插畫並排，375×812 一屏內看得到送出按鈕。
- 送出時一次標出所有有問題的欄位：錯誤寫在欄位下方，加 `aria-invalid` 和 `aria-describedby`，焦點移到第一個錯誤；修改該欄位後，它的錯誤就消失。
- 欄位：名字（至少 2 個字）、馬來西亞或新加坡手機號碼、州屬或 Singapore、同意條款。另有可展開的 PDPA 說明。
- **沒設接收網址時**：`LEAD_CONFIG.sheetWebhookUrl` 是空字串，`hasLeadGate()` 回傳 false，整個表單跳過，不問也不儲存任何聯絡資料。
- **正式模式**：填好網址後，資料會 POST 到 Apps Script，並記下 `complete`。之前只走過預覽的瀏覽器會重新看到表單。設定步驟見 `docs/LEAD_CAPTURE_SETUP.md`。
- 防垃圾提交：隱藏欄位（honeypot）、同一號碼每小時最多 3 次、10 分鐘內相同手機和州屬視為重複。這些情況都靜默丟棄，不顯示錯誤。
- 資料在背景送出，不讓客戶等；斷網時先存在裝置上，連上後補送並刪除。每筆有 id，伺服器不會重複存。
- 三語文案寫在檔案內的 `T`，**不在 `dict.ts`**，改文案時不要漏掉。

### 7.3 第二步 CaseSelect
大標題「這套系統要裝在哪裡？」、一句說明和兩張白底卡片（sm 以上並排）。卡片上半是插畫，下半是名稱、描述、「約 3–15 kWp」徽章和箭頭。進場動畫用 CSS `.rise-in`。

### 7.4 組裝頁版面（`Workbench.tsx`，最寬 1360px）
- 用 `React.lazy` 載入，等待時顯示 `WorkbenchSkeleton`。
- **lg（1024px）以上**：兩欄 `1.05fr / 1fr`。
  - 左欄 sticky，高度 `100dvh − 152px`，放 Stage 和 CategoryTabs。
  - 右欄依序是 BillInput、ImpactPanel、案件名稱、ComponentGrid。
  - 自訂 variant `short:`（寬 ≥ 1024px 且高 ≤ 980px）會壓縮舞台，電器改成單排橫向捲動。
- **手機**：依序是 BillInput、Stage（跟著頁面捲動，不固定）、ApplianceChips、固定在頂部的 CategoryTabs、案件名稱、ComponentGrid。先問電費，分頁緊貼它控制的元件清單。ImpactPanel 不直接顯示，點底部結帳條會打開 **ImpactSheet** 抽屜。

### 7.5 Stage（白底、細邊框、`rounded-2xl`）
1. **白話 KPI**（手機和桌機都顯示，`aria-live="polite"`）：每月約省 RM（琥珀色大字）、系統大小與日發電、「用電抵銷」百分比和進度條、「停電可撐」。
2. **Scene**（見 7.6）。左上角是「白天 / 晚上 / 停電」切換，下面一句話說明這時的電從哪來；沒有板子時改顯示提示。只是示意，不影響任何計算。
3. **警告條**：amber-soft 底，放在切換鈕下面並取代說明，只顯示第一個警告。
4. 廠房案件有板子時，左下角顯示「每格 = 10 片板」。
5. **ApplianceRow**（見 7.7）。
6. **GainPops**：總數值變化時冒出「大太陽 +0.47 kW」等；一次變超過 2 種數值時不冒。

### 7.6 Scene.tsx（SVG viewBox 440×300，`xMidYMax meet`）
- **插畫**：都在 `Buildings.tsx`。住家是馬來西亞常見的兩層洋房：紅瓦斜頂、通風花磚、窗花、冷氣外機、車棚、圍牆和自動門、九重葛、雞蛋花樹；廠房是玻璃辦公室、裝卸口和貨車。不要加泳池或椰子樹（委託人覺得椰子樹奇怪，並要求像一般馬來西亞住家）。
- **時段**：白天有太陽，光暈隨 `intensity = min(1, kwp / 案件上限)` 變化；晚上和停電是夜景加月亮。供電來源由 `scenePower()` 決定，家裡有電窗戶才亮，停電又沒電池時全暗。
- **屋頂**：座標在 `GEO`，板子位置用**雙線性插值** `onRoof(caseType, u, v)` 算出，**從屋簷那一排開始鋪**。超出格數時顯示「+N」徽章。
- **板子**：深藍漸層；tier > 1 顏色更深並加琥珀邊框。從 y−90 以 spring（stiffness 360、damping 14、mass 0.9）落下。
- **設備**：控制器最多畫 3 個；逆變器最多畫 3 台，電池最多畫 10 格，超過時用淺黃小標籤顯示「×N」。下方標示總 kW 和總 kWh：kW 從第一台逆變器的左邊寫起，置中的話會壓到門柱，廠房還會和 kWh 疊在一起。
- **電流**：白天有板子**而且**有逆變器時，屋頂 → 逆變器 → 房子和電池；晚上或停電改由電池 → 逆變器 → 房子。流速 `2.2 − 1.7 × intensity` 秒，沿線有光點。
- **科技感**：屋頂旁的即時 kW 讀數（`summary.peakKw`，有警告蓋在上面時收起）、板子數量改變時掃描光掃過一次。減少動態時光點、掃描光和舞台金色光邊都停用。
- SVG 是 `aria-hidden`，資訊由文字提供。

### 7.7 ApplianceRow（白天用電模擬）
- `LoadSim` 用 context 讓用量條和電器開關共用狀態。預設打開已解鎖的電器（依清單順序累加，不超過大太陽輸出）。
- 客戶可以自己開關每個電器；同規格冷氣合併成一個，數量最多 4 台。手動改過後會出現「重設」，按了回到預設。
- 用量條顯示「已選 X / Y kW」。超過太陽能上限時變成玫瑰紅，並說明不足由電池或市電補足。
- 這個選擇只是模擬，不影響元件、報價或省錢計算。

### 7.8 BillInput
標題、以電價換算的每月用電、RM 數字輸入框、滑桿 `.bill-range` 和琥珀色「依 RM X 電費幫我配」按鈕（手機全寬）。數字框是 `type="text"` + 數字鍵盤，顯示千分位，點進去會全選。輸入值會夾在該案件的 billRange 內。按下後跳 toast「已依電費配好一套」。

### 7.9 ImpactPanel
- 「一天的電從哪來」：24 小時三色條（太陽能琥珀、電池深灰、TNB 淺灰），區段寬度 > 11% 時才顯示文字。
- 一句白話說明：dayNone、dayNoBattery、dayAllNight（batteryHours ≥ 13.9）或 dayBattery；白天自給不足時再補 dayPartial。
- 「停電時可以撐多久」：基本用電和加開冷氣（或生產設備）兩種時數；沒有電池時說明系統會依安全規定停止。
- 「這些數字怎麼估算的？」：列出假設和免責說明，包括自用和賣回電網的價格不同、逆變器合適，且已通過 Solar ATAP 審批。
- 下面是 `RebateNote`（政府補助）。金額、期限和自動隱藏日期在 `src/config/rebates.ts`，手機在 ImpactSheet 和報價單裡看得到。住家用板子和逆變器較小的容量估 SuRIA Home；工商只提示 SuRIA Bakti 限宗教場所和福利機構，不估金額。

### 7.10 ComponentGrid / ComponentCard
- 每個類別有圖示、名稱、「選配」（電池和控制器）和一句提示。
- 逆變器的「建議 × N」徽章來自 `recommendInverter()`。
- 卡片有名稱、規格、價格、「每加 1 片」增益晶片和 44px 的 +/− 步進器。電池卡另外顯示「停電 +X 小時」。已選卡片是琥珀邊框和淺琥珀底。
- `CategoryTabs` 四格同時顯示，會隨捲動標示目前類別；減少動態模式下直接跳轉，不用平滑捲動。

### 7.11 CheckoutBar（固定底部，白底，含 safe-area）
- 左側：「每月約省 RM X」，sm 以上再加「抵銷 X% 用電」和「停電撐 X」。第二行是預估總價或「價格待定」。lg 以下整塊是按鈕，點了開啟 ImpactSheet。
- 右側琥珀色 CTA：全部有價格時顯示「加入報價單」，否則顯示「取得報價」。沒選元件或正在送出時 disabled。

### 7.12 送出流程（App.tsx `submit`）
1. `submitting` 防止重複點擊，然後 dispatch `addQuote`。
2. 從舞台射出 3–7 個小板子飛到報價單按鈕（0.75 秒，每個錯開 0.05 秒）。
3. 結束後報價單徽章彈跳，直接開啟 QuoteSummary。
4. 減少動態模式下跳過飛入動畫。

### 7.13 QuoteSummary（modal，手機從底部滑出）
- 最上面是 **ContactCard**：把最新一套配置預先填進 WhatsApp 訊息，或顯示 email 和複製按鈕。`src/config/contact.ts` 的 `whatsapp` 和 `email` 都是空的時候，整張卡片不顯示。
- 每一套配置有三格數據、白話成果、警告和表格；所有元件都沒有價格時不顯示小計欄，只在總價寫「價格待定」。舊配置半透明顯示在下面。
- 沒有報價時顯示 EmptyState。
- 按鈕：「複製配置」（只複製最新一套）、「繼續調整」、「清空重新組」（清掉目前數量和已存報價）。
- 焦點、Tab、Esc 和捲動由 `lib/useDialog.ts` 處理，ImpactSheet 也用同一個。`onClose` 必須用 `useCallback`，否則 effect 會重跑。

---

## 8. 視覺設計規範

淺色 zinc 工作台：白色與近白底、細邊框、少陰影，琥珀色是主要強調色。夜晚換成深藍底、淺色字，琥珀色調亮。

**太陽 / 月亮主題**：依訪客裝置時間，07:00–19:00 是太陽，其餘是月亮，規則和 `sessionStorage` 的 `ms-theme` 都和官網相同。`index.html` 開頭的小程式在畫面出現前決定，`src/lib/theme.ts` 負責切換。兩組色值是 `src/index.css` 的 CSS 變數，下表是白天的值。卡片底用 `surface`，墨色底上的字用 `on-ink`，琥珀底上的字用 `on-amber`；不要寫 `bg-white` / `text-white`（頁尾、WhatsApp 按鈕、提示條和 QR code 例外）。

**Tailwind 色票**（`tailwind.config.js`）

| token | hex | 用途 |
|---|---|---|
| ink | #09090B | 主文字、深色按鈕 |
| surface | #FFFFFF | 卡片、輸入框、對話框底色 |
| canvas | #FAFAFA | 頁面底色 |
| line | #E4E4E7 | 邊框 |
| slate | #52525B | 次要文字 |
| amber | #D97706 | CTA、大數字、進度條、電流 |
| amber.bright | #F59E0B | 太陽、CTA hover、時間軸的太陽能 |
| amber.deep | #92400E | 淺底上的琥珀文字 |
| amber.soft | #FFFBEB | 徽章、警告、已選狀態底色 |
| amber.line | #FDE68A | 琥珀區塊的邊框 |
| sky | #E6F2F8 | 房子、廠房插畫和場景的背景 |
| sky.top / sky.mid | #B9DDF0 / #E3F1F6 | 首頁天空 |
| dusk.mid / dusk.low | #FFE3B8 / #F6A97A | 頁尾天空 |

- 彩色只放在房子和廠房的插畫與場景；按鈕、連結和焦點不再用 teal。錯誤用紅色，用電超過上限用玫瑰紅。
- 字型：`font-display` 和 `font-sans` 都是 Inter（自己放，26 KB，只有英文和數字）加手機內建的中文字型。會變動的數字加 `.tnum`（等寬數字）。
- 圓角：舞台、案件卡片和 modal 用 `rounded-2xl`，元件卡片用 `rounded-xl`，按鈕全圓。
- 圖示全部自繪 SVG，**不用 emoji**。
- 外部元件庫（授權見 `THIRD_PARTY_NOTICES.md`）：Animate UI Highlight（時段切換、類別分頁）、React Bits GlareHover（案件卡片）、Cult UI TextureButton（三個主要按鈕）、Motion Primitives SlidingNumber（每月省錢數字）、Libraries.dev border-beam（配件定下來後舞台光邊繞一圈就停；要疊在卡片上面，不能包住內容，否則整張卡片每格重算，手機會頓）。Aceternity UI 的授權不允許在公開 repo 散布原始碼，所以只參考傾斜互動，`Tilt.tsx` 是自己寫的；不要貼它的程式碼進來。
- 無障礙：
  - `:focus-visible` 顯示 2px 深色外框，主要觸控目標 ≥ 44px，圖示按鈕要有 aria-label。
  - 會變動的重要資訊放在 `aria-live` 區塊；對話框加 `role="dialog"` 和 `aria-modal`。
  - 375px 寬時不能有橫向捲動。
- 動畫：
  - 控制項用 `.ui`（200ms，只過渡顏色、邊框和 transform）；元件掉落用 Framer Motion spring。
  - 換頁和案件卡片用 CSS `.fade-in` / `.rise-in`，動畫幀被限速時也不會整頁空白。LeadGate 也一樣。
  - `prefers-reduced-motion` 時停用循環動畫，其他動畫改成淡入或縮到極短。

---

## 9. 多語系

- **中文是馬來西亞華人用的簡體中文**（12-23 委託人要求），不要加回繁體或台灣用詞。常用詞：配件、地點、冰橱、冷气、索取报价、勘察、州属、排屋、TNB。引號用 “ ”。程式註解和本文件仍是繁體。

- `src/i18n/dict.ts`：`const zh = {...}`、`const en: typeof zh`、`const ms: typeof zh`，匯出 `dict` 和 `DictKey`。由 `dict.test.ts` 檢查三語的 key 和佔位符是否一致。
- 佔位符寫成 `{name}`，用 `t('key', { name })` 取代。元件和電器名稱用 `l(L10n)` 取對應語言。
- `LanguageContext`：預設 en（`?booth` 展覽模式預設 zh），語言記在 `localStorage['mysynergy-lang']`（讀寫都包 try/catch），並同步設定 `<html lang>`（zh-Hans / en / ms）和 `document.title`。
- 有動態組 key 的地方：`cat_${category}`、`hint_${category}`、`hint_inverter_residential|commercial`、`backupBasic_${caseType}`、`backupHeavy_${caseType}`。
- 馬來語是 AI 翻譯，**上線前需要懂馬來語的同事校對**。為了不讓結帳條換行，有些字刻意縮短，例如 sumSave 'Jimat ~RM {v} sebulan'、kpiCover 'Imbangan guna'、kpiBackup 'Sandaran'。
- 用「用电抵消 / Usage offset」，不要改回「電費覆蓋」：時間軸上仍有 TNB 時段，「覆蓋 100% 電費」會互相矛盾。
- LeadGate 的三語文案另外寫在 `LeadGate.tsx`。

---

## 10. 發布 / 預覽

- **公開預覽**：https://claude.ai/artifact/DUUb5JWQuKJncnwihVSgax 。委託人同意後，2026-12-23 更新為 `main` @ `ec3d903` 的建置。它設為「anyone with the link」，更新後外部的人會立即看到。
- **私人審閱預覽**：https://claude.ai/artifact/5VEJXfJHHU8EszTdyXYf5b 。內容和 `main` 相同，只有委託人能開。
- 流程：改版先更新私人審閱預覽，委託人同意後才更新公開預覽。分享權限只能由委託人在頁面的 **Share** 設定。
- Artifact 的打包方式：
  1. `npm run build`。
  2. 發布整個 `dist/`：`index.html` 和 `assets/` 裡的**所有**檔案，並保留相對路徑。現在 JS 分成 `index-*.js` 和 `Workbench-*.js` 兩個檔，漏掉 Workbench 會導致選案件後打不開組裝頁。
  3. 更新時沿用同一個 Artifact，網址就不會變；檔名含 hash，記得移除舊的 assets。
- **正式上線（需要委託人同意）**：`dist/` 是純靜態檔，可以放到 Netlify、Vercel、Cloudflare Pages 或任何靜態主機。上線前先完成第 12 節的「上線前必做」。`base: './'` 讓它在子路徑也能運作。

---

## 11. 專案歷程（委託人的需求演變）

1. **v1 初版需求**（已完成）：
   - 選案件 → 分組元件 → 舞台重力掉落 → 即時 kWp / kWh → 加入報價（toast + 飛入 + 摘要）。
   - 中 / EN、價格 null、sticky 結帳條、資料集中在一個檔案、深藍加琥珀配色、mobile-first、Framer Motion、reduced-motion、README。
2. **追加**：
   - 每個元件顯示增加多少（板子顯示大太陽峰值 kW，電池顯示 kWh）。
   - 新增馬來語。
   - 遊戲化增益彈出動畫。
   - 發布給其他人看。
3. **回饋第 2 輪**：
   - 「小白看不懂發電能用多久」→ 新增白話成果、電費輸入、幫我配一套、電器解鎖、24 小時時間軸、停電時數。
   - 「電池應該能混搭和疊加，上限 3 太低」→ 拿掉電池的 exclusive，maxQty 改成 10。
   - 「用美工 skill 美化」→ 重畫場景，加入電流、太陽光芒、電池櫃和類別圖示。
   - 委託人提供的 Muse 參考網頁有登入牆，打不開，所以沒有參考到。
4. **UI/UX 修整**（/ui-ux-pro-max）：
   - 對比度：amber.deep 加深。
   - 觸控目標 ≥ 44px，文字 ≥ 12px。
   - 焦點管理、aria。
   - 「怎麼估算的？」說明。
   - 電器圖示可點，點了顯示說明。
   - 手機類別分頁。
   - skill 自動產生的設計系統（綠色系、Syncopate 字型）不符合需求，而且缺中文字型，所以沒有採用。
5. **發布**：發布 Artifact 第 3 版（v2.1）。
6. **移到 GitHub**（12-12）：建立 repo，加入 Vitest 測試，報價清單存進 localStorage。
7. **淺色 zinc 改版**（12-12 至 12-13，PR 5）：深藍舞台改成淺色工作台，電器解鎖改成可以自己開關的用電模擬。
8. **客戶資料表單**（12-13，PR 6）：LeadGate、條款、PDPA 說明和防垃圾提交。
9. **v2.2 修整**（12-15，在沒有 git 的舊資料夾完成）：空舞台一鍵開始、「用電抵銷」用詞、聯絡卡片、CSS 進場動畫、手機類別分頁。當天更新到公開預覽。
10. **合併到 `main`**（12-22 至 12-23）：
    - 屋頂板子對齊，改善手機估算、預覽模式私隱說明和報價流程（`04c1ec1`）。
    - 以淺色介面重做 v2.2 的功能（`a54db06`）；聯絡方式未設定時不顯示聯絡卡片。
    - 橫向螢幕固定舞台，類別分頁跟著捲動（`eb61603`）。
11. **確定以 GitHub 為準**（12-23）：已比對舊資料夾，v2.2 的功能在 `main` 都有對應，舊資料夾只留作備份。
12. **流程與介面優化**（12-23，分支 `feat/ui-flow-polish`，委託人已同意合併）：
    - 委託人要求從第一步重走使用流程，並用 UI skill 優化。
    - 首頁說明用途、加流程進度、錯誤顯示在欄位旁；手機先問電費並直接看到省錢數字；冷氣晶片和電費框對齊。
    - 回到選案件再選同一種案件，不再清掉已配好的內容。
    - 插畫和組裝場景用同一套配色；對話框焦點行為統一。計算、元件和價格沒有改。
13. **房子與場景升級**（12-23，同一分支，委託人已同意合併）：
    - 委託人要求房子更豪華、使用六個 UI 元件庫、加強 UX、加入適當科技感，並符合馬來西亞熱帶和一般住家。
    - 委託人同意合併；合併前以三種語言 × 住家 / 廠房 × 手機 / 電腦共 12 條流程走過一遍。
    - 重畫住家和廠房，加入白天 / 晚上 / 停電切換、即時讀數；「幫我配」蓋掉已有配置或「清空重新組」後可以按「復原」。
14. **節省估算與政府補助**（12-24，委託人同意後合併，並以 `3d5b211` 更新公開版）：
    - 原本把賣回電網的電也當全價，RM 300 住家顯示每月省 RM 300，內部逐時模型只算出約 RM 243。改成自用和賣回分開計價。
    - 加入 SuRIA Home 和 SuRIA Bakti 提示。改公式後，共用同一份公式的小遊戲也要同步。

15. **和官網接起來**（12-24，委託人授權直接上線）：
    - 首頁改成天空背景，加上用法三步驟、公寓和小店屋提示；頁尾是和官網同一個傍晚街景，加上 SSM 註冊號碼。
    - 官網連過來會帶 `?lang=en|zh|ms&case=residential|commercial&bill=450`，讀完就從網址拿掉（`src/lib/entry.ts`）。電費低於該類地點的下限時不採用。
    - 選好地點就先配好一套，電費一改就跟著變（`useBuild` 的 `auto`）。
    - 手機順暢度：光邊只跑一圈、拉滑桿時場景延後更新（`useDeferredValue`）。4 倍降速下靜止畫面每格由 105 ms 降到 15 ms。
    - 手機按返回會先關報價單、再回選地點（`src/lib/useBackClose.ts`）。
    - 報價單可以選填姓名和地點，並說明發送之後會怎麼進行。
    - 沒有接收名單的網址時不再顯示聯絡表單，也不再出現「請使用示例資料」。
    - 每類配件加一句「是做什麼的」；打錯網址時顯示 `public/404.html`（和官網共用，從官網 repo 複製過來）。

16. **太陽和月亮主題**（12-24，委託人提出）：
    - 委託人回報 Safari 開 Adaptive Dark Mode 後看不清字，並提議依瀏覽時間換主題。兩個網站同一天一起改。
    - 首頁的太陽 / 月亮在平板寬度移到右上角，不再壓到標題。

17. **防攻擊保護**（12-25）：
    - 頁面只准執行自己的程式，也只准連自己的網址。就算有人塞進別的程式，瀏覽器也不會執行，資料也送不出去。規則由 `vite.config.ts` 在打包時加上，開發時不加。
    - 設了 `VITE_LEAD_URL` 時會自動放行 Google Apps Script。以後要用別的外部服務（例如流量統計），要在 `contentPolicy()` 加上它的網址，否則會被擋下。
    - 打包和測試工具更新到沒有已知漏洞的版本，`npm audit` 為 0。訪客下載的套件版本沒有變。

18. **更新套件後重新走一遍**（12-25）：
    - 示意圖：廠房的 kW 和 kWh 不再疊字，手機上也不會被邊緣切到；月亮改成真的彎月，旁邊不再有一塊深色圓。
    - 電器和左上角按鈕的名稱和看到的字一致，用語音操作按得到；底部那列有自己的名稱。
    - 首頁停留 1.5 秒後先抓好組裝頁的程式，選地點後不用等。

---

## 12. 已知限制 / 待辦 / 建議下一步

**上線前必做**
- [ ] 真實產品型號、規格、價格。目前全是示意規格，價格都是 null。
- [x] 客戶資料接收已接好並實測（2026-12-24）：委託人部署了 Apps Script，網址和 token 放在 `.env.pages.local`（不進 GitHub，換電腦要重建，見 `docs/LEAD_CAPTURE_SETUP.md`）。只有 `scripts/publish-pages.sh` 的打包會送出資料，其他都是預覽模式。PDPA 聯絡方式用公司 WhatsApp。
- [x] 委託人 2026-12-24 同意放到 GitHub Pages：`scripts/publish-pages.sh` 打包並推到 `gh-pages` 分支。推 `main` 不會更新公開版；每次更新公開版前先問委託人。
- [ ] GitHub Pages 只當過渡：GitHub 規定不能拿來免費架設以商業交易為主的網站。委託人幾天後會買網域和資料庫，到時搬到一般主機，並拿掉 `noindex`。
- [ ] 換資料庫時只要改 `src/lib/lead.ts` 的送出網址和接收端程式。資料庫密碼只能放在接收端，不能放進網頁。
- [x] 新名單通知寄給部署 Apps Script 的帳號；要改收件人就填 Apps Script 裡的 `TEAM_EMAIL`。收件地址不要從網頁傳，也不要寫進前端。
- [x] WhatsApp 已填（委託人 2026-12-24 提供），報價單最上面的按鈕會帶著整份配置開啟 WhatsApp。
- [x] `src/config/contact.ts` 的 email 已填 bp.mysyg@gmail.com（2026-12-24）。委託人說之後可能會改，只改這個檔案。
- [ ] 公司人員確認估算假設：電價 0.50 / 0.45、自用與賣回價格、白天用電比例、停電負載、電器清單。
- [ ] 懂馬來語的人校對 ms 文案，包括 `LeadGate.tsx` 裡的條款和 PDPA。
- [ ] 確認條款和 PDPA 說明的內容。
- [x] 已移除「預覽版」徽章，顏色和官網一致。正式 logo 已換上（`Header.tsx` 的 `Logo`，取自委託人的 PDF）。

- [ ] 正式網址要收名單的話：在 Render 的環境變數加 `VITE_LEAD_URL` 和 `VITE_LEAD_TOKEN`（內容和 `.env.pages.local` 一樣），重新部署後聯絡表單就會出現在第一步。

**功能缺口（要做之前先問委託人）**
- [x] 展覽共用平板：網址加 `?booth` 開啟展覽模式（`src/config/booth.ts`、`src/components/Session.tsx`）。多了「下一位」按鈕；2 分鐘沒人碰會詢問，再 20 秒自動清空；每次載入都從第一頁開始。還沒送出的名單會留在裝置上，連網後補送。一般網址不受影響。
- [x] 展覽模式的報價單同時有 QR code（`src/components/ScanCode.tsx`，精簡版配置）和 WhatsApp 按鈕：平板上 QR code 在左，手機上按鈕排在前面。在共用平板上按按鈕，打開的是平板自己的 WhatsApp。訊息開頭寫「在展览」，同事看得出名單來源。加長 `scanGreeting` 或配件名稱後，要重新確認掃得到。
- [ ] 自訂網域：委託人已買網域，要用子網域。`scripts/publish-pages.sh` 會保留 `gh-pages` 上的 `CNAME` 檔。
- [ ] 電價仍是單一費率，沒有 TNB 級距、EEI、AFA 或 SELCO。中壓以上的工廠最大需量費不會因太陽能減少，組裝器會高估，畫面已提醒；要準確就得加一題問低壓或中壓。
- [ ] 政府補助資料整理自 2026-12-24 的新聞，已上線，公司仍要對照 SEDA 或 TNB 公告確認。
- [ ] 日發電只用固定 3.5 小時，沒有考慮屋頂方位、遮蔭或季節。
- [ ] 報價配置不會隨客戶資料送出，只能由客戶自己複製或用 WhatsApp 傳送。
- [ ] 畫面（三種語言、375px、減少動態）沒有自動化測試，靠人工在瀏覽器檢查。
- [ ] GitHub 上的 PR 1「Add bilingual app shell and case type selector」仍開著，分支落後 `main`，要決定是否關閉。

**修改時容易踩的坑**
- 新增 dict key 時三種語言都要加，否則 `tsc -b` 失敗，build 也會失敗。
- `tsc` 不檢查測試檔，所以 build 成功不代表測試通過；推送前 `npm test` 和 `npm run build` 都要跑。
- 板子的 hi 樣式只給 `comp.tier > 1` 用，用來區分高階型號。
- 屋頂格子必須從屋簷（最近的一排）開始鋪。
- 1024×768 時舞台高度很緊，改動左欄後要檢查這個尺寸（`short:` variant）。
- 數字超過 100 的 kWh 用整數顯示，避免出現「1497.3」這種長數字。
- 傳給 modal 的 `onClose` 要用 `useCallback`。

---

## 13. 接手步驟

1. `git clone https://github.com/meetanson/mysynergy-solar-builder.git`，然後 `npm install`。
2. 執行 `npm test` 和 `npm run build`，確認起點正常。2026-12-23 在 `main` 上是 48 個測試全部通過，build 成功（`main` @ `33c94b2` 是 41 個）。
3. 從 `main` 開新分支修改。
4. 驗證：測試和 build 通過；三種語言都切換過；375px 沒有橫向捲動；1024×768 舞台沒有被切掉；減少動態時動畫會停止。
5. 給委託人看過，同意後才合併、推送或更新公開預覽。

完整文案請直接看 `src/i18n/dict.ts` 和 `src/components/LeadGate.tsx`。舊版文件的附錄 A 是文案副本，容易過時，已移除。
