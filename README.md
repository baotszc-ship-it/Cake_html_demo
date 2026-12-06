# 蒔糖室 Si Tong Patisserie — 網站上線指南

傳統純靜態 HTML 多頁網站（無框架、無需 Build），可直接上傳至 Vercel 並綁定自訂網域。

## 檔案結構

- `index.html` — 首頁（品牌介紹、精選招牌蛋糕、訂購流程）
- `products.html` — 產品頁（分類篩選、尺寸／價錢切換、WhatsApp 落單）
- `about.html` — 自我介紹頁（主理人故事、食材堅持、大坑工作室取餅資訊）
- `css/style.css` — 全站共用樣式
- `js/main.js` — 手機選單、產品篩選、尺寸價錢切換與 GTM `whatsapp_click` 事件
- `images/` — 蛋糕與工作室相片
- `sitemap.xml` / `robots.txt` — 搜尋引擎 SEO 設定
- `vercel.json` — Vercel 靜態資源快取設定

---

## 上線前必改項目（3 個位置）

### 1. 替換 WhatsApp 電話號碼
目前預留號碼為 `852-6542xxxx`（連結為 `8526542xxxx`）。請在以下檔案搜尋 `6542xxxx` 並換成真實號碼：
- `index.html`
- `products.html`
- `about.html`
- `js/main.js`（第 15 行 `var WHATSAPP_NUMBER = '8526542xxxx';`）

### 2. 替換自訂網址（SEO Canonical / OG / Sitemap）
目前預留網址為 `https://www.sitongpatisserie.hk`。確定你的 Vercel 自訂網域後，請在以下檔案全域搜尋並替換：
- `index.html`
- `products.html`
- `about.html`
- `sitemap.xml`
- `robots.txt`

### 3. 接駁 Google Tag Manager (GTM) 與 GA4 `whatsapp_click` 事件
1. 在 `index.html`、`products.html`、`about.html` 的 `<head>` 及 `<body>` 開頭已預留 GTM 程式碼，請將 `GTM-XXXXXXX` 換成你的 GTM 容器 ID。
2. `js/main.js` 已自動在所有 `wa.me` 連結點擊時推送以下 `dataLayer` 事件：
   - 事件名稱：`whatsapp_click`
   - 附帶參數：`button_location`、`product_name`、`product_size`、`product_price`、`currency`、`page_path`
3. 在 GTM 後台新增：
   - **觸發條件 (Trigger)**：自訂事件 → 事件名稱填 `whatsapp_click`
   - **代碼 (Tag)**：Google Analytics: GA4 事件 → 事件名稱填 `whatsapp_click`（可同時將 `product_name`、`button_location` 設為事件參數）

---

## 部署到 Vercel

1. 將整個資料夾推上 GitHub（或直接用 Vercel CLI `vercel --prod`）。
2. 在 Vercel 匯入專案，**Framework Preset** 選 `Other`（無需任何 Build Command，Output Directory 留空）。
3. 到 Vercel 專案的 **Settings → Domains** 輸入你的自訂網域，並按指示設定 DNS（A / CNAME 記錄）。
