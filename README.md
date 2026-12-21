# 鑫皇創新科技有限公司官方網站

## 上傳到 GitHub Pages（免費）

1. 登入 https://github.com ，右上角「+」→「New repository」。
   - 名稱填 `你的帳號.github.io`（網址會是 https://你的帳號.github.io ），
     或任意名稱，例如 `xinhuang-site`（網址會是 https://你的帳號.github.io/xinhuang-site ）。
   - 選 Public，按「Create repository」。
2. 在新倉庫頁面點「uploading an existing file」，把這個資料夾裡「所有檔案和 assets 資料夾」拖進去
   （注意：拖的是資料夾裡面的內容，不是外層資料夾本身），按「Commit changes」。
3. 到「Settings」→ 左側「Pages」→ Source 選「Deploy from a branch」，Branch 選 `main`、資料夾 `/ (root)`，按 Save。
4. 等 1～2 分鐘，重新整理 Pages 頁面就會出現網址。

## 綁定自己的網域（選用）
在 Settings → Pages → Custom domain 填入網域（例如 www.xinhuang.com.tw），
再到網域商的 DNS 設定加一筆 CNAME，指向 `你的帳號.github.io`，並勾選「Enforce HTTPS」。

## 檔案說明
- index.html：網站主頁
- assets/logo.png、assets/logo-white.png：深藍 / 白色版 Logo
- assets/og-image.png：分享到 LINE、Facebook 時的預覽圖
- favicon.ico、favicon-32.png、apple-touch-icon.png：瀏覽器分頁與手機桌面圖示
- .nojekyll：讓 GitHub Pages 直接發佈檔案，請一併上傳

## 2026-12-21 專屬設計版
- index.html 首頁、faq.html 常見問題、services/ 四個服務頁、works/ 三個案例頁
- assets/home.css 全站樣式、assets/home.js 全站互動（不再使用 Tailwind）
- 新增作品：在 index.html 的作品集區塊複製一段 <figure>，換圖片、名稱、說明。自有作品放在 class="own"，其他作品放在 id="oth"（超過 8 件會自動收合）
- 改了 home.css 或 home.js 之後，把各頁網址後面的 ?v= 換成新的數字，瀏覽器才會讀到新版
