# FOCITO V3
主題與活動在 assets/v3.js，版面在 assets/v3.css。活動為提案，無報名及投票後台。下方為沿用版本說明。

# FOCITO Motion Edition v2

此新版承接原本九頁式 FOCITO 品牌網站，使用自有狐狸與松鼠素材。新增互動海報式首頁、刮開每日探索卡、分類親子對話卡與本機收藏、滾動後浮動快捷導覽等效果；保留原有三款遊戲、推薦器、教學、合作與商店入口。無須額外框架、AI API 或資料庫。

刮卡支援滑鼠與觸控，也可按「直接揭曉」；每日任務完成狀態和對話卡收藏只留在瀏覽器本機，不會收集兒童個人資料。操作動畫尊重作業系統減少動態效果的偏好。
新增的互動程式在 assets/motion.js；視覺樣式在 assets/site.css 最末段。

# FOCITO Independent Website

獨立 FOCITO 品牌官網・多頁式 HTML/CSS/JavaScript。可直接部署至 GitHub + Vercel，不需要 Node.js、npm、資料庫或 ChatGPT Sites。

## 預覽
解壓 ZIP 後保留完整資料夾結構，開啟 index.html 即可瀏覽所有網頁。另提供獨立單檔 HTML 預覽（所有圖檔內嵌，無需解壓）。

## 上線（請建立全新的 FOCITO Repository）
1. 解壓縮這個 ZIP。
2. 建立新的 GitHub Repository，例如 focito-official；不要覆蓋目前的茲奇製研所企業官網。
3. 上傳解壓後的所有檔案及 assets 資料夾到 repository 根目錄。務必保留 assets/ 資料夾，不要把圖檔、JS 或 CSS 分散放到根目錄。可用 GitHub Desktop 避免資料夾結構被破壞。
4. Vercel 建立新的 Project，匯入這個 Repository。選擇 Other／靜態網站，不需 Build 或 Install Command，使用 repository 根目錄。部署後從首頁開始瀏覽。
5. 日後修改 repository 的檔案，提交變更即可重新部署。既有茲奇網站不受影響。

## 頁面
- index.html：品牌首頁
- about.html：理念及價值
- games.html：松果尋寶、森林配對、顏色找朋友
- shop.html：StellarVision 介紹、商店導向
- learn.html：親子教學與知識
- community.html：七天親子任務、品牌社群
- tools.html：親子遊戲推薦、每日任務、列印學習單
- partners.html：合作夥伴及洽詢
- contact.html：聯絡方式及 Email 草稿
- assets/site.css：所有頁面的共用排版及動畫
- assets/site.js：互動功能
- assets/config.js：品牌對外連結與聯絡設定
- assets/*.webp：品牌原創圖片

## 正式上線前更新
打開 assets/config.js：
- email：聯絡信箱，現用原本茲奇公司信箱。
- instagramProfile：現暫用原本茲奇 IG（tsuki_lab25），可替換為 FOCITO 獨立帳號 URL。
- instagramPosts：填入實際公開貼文或 Reels 完整 URL，使用引號和逗號分隔。訪客按鈕載入後才會連線至 Instagram；實際顯示受 Instagram 的帳號公開性、貼文嵌入權限及瀏覽器限制影響。
- shopUrl：填入正式電商／外部下單頁的 HTTPS 網址。未設定時先以 Email 商品詢問代替。

## 功能與限制
- 遊戲、推薦、學習單及七天挑戰皆在瀏覽器中執行；遊戲不作診斷或能力評估。親子活動應由成人陪同。教育內容為初稿，上線前請安排專業內容審閱。
- 七天任務會使用瀏覽器 localStorage（僅任務完成狀態），不需上傳兒童個資；無跨裝置同步。
- 聯絡／合作表單以 mailto 準備郵件草稿，訪客仍須自行送出；本站不保存表單資料。
- 本版本沒有真實購物車、付款、會員、活動報名後台、AI API 或資料庫。商店導向及 IG 貼文模組等有真實連結後即可接上。
- 單檔 HTML 僅供本機預覽，正式部署請使用 ZIP 中的多頁版本。
