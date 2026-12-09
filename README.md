# HyC 學院（Next.js 練習專案）

```bash
npm run dev   # http://localhost:3000
```

## 頁面地圖

每一頁都在上方 Navbar 裡（`app/layout.tsx` + `lib/navigation.ts`），任何頁面都能一步到達；螢幕寬度小於 1024px 時收進 ☰ 選單。

| Navbar | 網址 | 頁面 |
| --- | --- | --- |
| 首頁 | `/` | 首頁 |
| 活動 | `/events` | 本月活動 |
| 報名 | `/register` | 活動報名（活動卡片的「報名」也會連過來） |
| 我的報名 | `/my-registrations` | 我的報名紀錄 |
| 訂單 | `/order` | 訂單狀態 |
| 讀書會 | `/study-groups/nextjs` | 讀書會頁面（考核練習 1） |
| 作業繳交 | `/assignments` | 作業繳交清單（考核練習 3） |
| 意見回饋 | `/feedback` | 意見回饋表單（考核練習 2） |
| 編輯器 | `/editor` | 文章編輯器（ButtonGroup 練習） |
| 排版示範 | `/stack-demo` | Stack align / justify 示範 |
| 登入（右上角） | `/login` | 登入 |
| — | 其他網址 | `app/not-found.tsx`，仍有 Navbar |

## 新增頁面

1. 在 `app/<路徑>/page.tsx` 建立頁面，加上 `export const metadata = { title: "頁面名稱" }`（分頁標題會自動補上「｜HyC 學院」）。
2. 到 `lib/navigation.ts` 把頁面加進 `primaryNav`，Navbar 才帶得到。
3. 頁面裡**不要**再放 `<Navbar>`，layout 已經有了；Navbar 會依網址自動標示目前頁面。
4. 要換頁的按鈕用 `<LinkButton href="...">`，不要用 `<Button onClick={router.push}>`。

## 資料夾

```
app/                 每個資料夾一個網址；page.tsx 是頁面，同層的 .tsx 是該頁的 client 元件
components/ui/       元件庫，頁面只能從 @/components/ui 匯入 UI
lib/navigation.ts    全站導覽設定（Navbar）
styles/_tokens.scss  顏色、間距、字級等設計變數
styles/globals.scss  全站重設（box-sizing、body），其他樣式都寫在 *.module.scss
styles/*.module.scss 各頁面的排版樣式
```

## 規則（考核限制）

- 所有 UI 只能從 `@/components/ui` 匯入；需要新功能就在元件庫加 variant 或 prop。
- 頁面檔案不寫原生 `<button>`、`<input>`、`<textarea>`，也不用 inline style 改元件外觀。
