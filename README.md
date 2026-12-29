# 潮聲之間（Between the Tides）

這是《潮聲之間》的精簡遊戲原始檔，保留可遊玩前端、劇情、角色立繪、背景、音效、樣式與 GitHub Pages 建置設定。

## 本機安裝

```bash
pnpm install
pnpm check
pnpm dev:static
```

## 建置靜態網站

```bash
pnpm build:static
```

建置輸出位於 `dist/public/`。

## GitHub Pages

本包已包含 `.github/workflows/deploy.yml`。請將本資料夾內容上傳到 repository 根目錄，並在 GitHub 的 Settings → Pages 將來源設為 GitHub Actions。

目前 Vite base 路徑設定為 `BETWEEN-THE-TIDES7`；請不要再更換 repository 名稱，否則必須同步修改 `vite.config.ts` 中的 base 路徑。
