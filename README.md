# Gary Learning Hub

Gary Learning Hub 是所有學習網站的中央母站。

## 原則

- 所有新網站先加入這個 Hub。
- 各子網站只保留「回 Gary Learning Hub」與「聯絡站長」。
- 不再在每個子網站重複維護完整網站群組。
- 更新採小批次、人工審核優先。

## 目前內容

- 樂齡英語
- TOEIC / 英語檢定
- 文法與單字
- 學科複習
- AI 工具
- 雙語品格教育

## 維護流程

Gary 提出新增或修改需求 → ChatGPT 修改 repository → 自動部署服務更新公開網站。

> Repository 暫時使用既有空白 repo `hi` 初始化。待 GitHub 端將名稱改為 `gary-learning-hub` 後，即作為正式母站。


## 診斷網站雙交付規則

所有診斷、評估、雷達型網站上線前都必須符合：
1. 填寫人輸入姓名與有效 Email。
2. 完成後可在畫面查看結果。
3. 填寫人收到自己的完整結果副本。
4. Gary 教練同步收到同一份診斷摘要與基本資料。
5. 填寫人可另存 PDF，研究／分析型工具另提供 CSV。
6. 郵件送達與畫面顯示分開驗證；不能把「已顯示結果」視為「Email 已送達」。
7. 未通過雙交付測試的診斷站不得標示為正式上線。


## GitHub 安全寫入與部署規則

為避免大型單次寫入被安全檢查誤擋，所有新網站與重大改版固定採用分段提交：

1. **Shell**：先建立最小可用頁面與正式路徑，確認不會 `Not Found`。
2. **Core**：加入核心診斷／練習／計算功能，不同時塞入郵寄與大量資料。
3. **Delivery**：再加入學生＋教練雙交付、PDF／CSV、FormSubmit 等交付功能。
4. **Sync**：最後才更新 Hub 與 Roadmap 的狀態＋網址，讓統計自動重算。
5. **Verify**：每一段 commit 後都先確認 Render deployment 狀態；只有 `live` 才可對外宣稱已上線。

額外規則：
- 避免一次提交超長 HTML＋大量題庫＋表單郵寄＋Hub／Roadmap 同步。
- 若單次 `create_file` 或 `update_file` 被安全檢查擋下，立即拆分，不重複提交同一大包內容。
- 先確保路徑存在，再補功能；這可避免使用者先看到 `Not Found`。
- Hub 與 Roadmap 不手動維護總數，僅更新資料列，統計由頁面自動計算。


## TOEIC Command Center 導覽規則

所有 TOEIC 子網站必須以 **T-PASS TOEIC Command Center** 為母站，固定顯示：

- **回 Command Center**
- **目前所在 Step**
- **下一步**

目前對應：
- #28 TOEIC Weakness Radar → Step 1 初始診斷
- #29 TOEIC Mistake Doctor → Step 1 錯題根因診斷
- #30 TOEIC 90-Day Planner → Step 3 90 天計畫
- #32 TOEIC Part 5 Grammar Lab → Step 4 專項訓練
- #34 TOEIC Part 7 Reading Lab → Step 4 專項訓練
- #31 TOEIC Mock Test Lab → Step 5 模考驗證
- Gary's Official Guide Test 1（`/toeic-official-guide-test1/`）→ Step 5 模考驗證（做完到 #31 記錄分數）
- Gary's Official Guide Test 1 每 Part 訂正版（`/toeic-official-guide-test1-by-part/`，題庫與音檔共用 Test 1 資料夾）→ Step 5 模考驗證（做完到 #31 記錄分數）
- Gary's Official Guide Test 2（`/toeic-official-guide-test2/`）→ Step 5 模考驗證（做完到 #31 記錄分數）
- Gary's Official Guide Test 2 每 Part 訂正版（`/toeic-official-guide-test2-by-part/`，題庫與音檔共用 Test 2 資料夾）→ Step 5 模考驗證（做完到 #31 記錄分數）
- Free TOEIC Practice Test Online 英文版（`/toeic-free-practice-test/`，題庫與音檔共用 Test 1、Test 2 資料夾）→ Step 5 模考驗證（做完到 #31 記錄分數）
- 多益 500／700／900 陪跑（`/toeic-500-coach/`、`/toeic-700-coach/`、`/toeic-900-coach/`）→ Step 4 專項訓練（跑完接 Step 5 模考）

Step 2「教練解讀」與 Step 6「教練校準」回到 Command Center 的付費教練申請入口。

新建任何 TOEIC 子網站時，不可只放 Gary Learning Hub 入口；必須同步加入 Command Center 導覽列，避免學生在多站之間迷路。


## 語言標準｜Language Standard

所有新網站與重大改版固定遵守：

- HTML 預設使用 `lang="zh-Hant"`。
- 使用者介面、按鈕、提示、錯誤訊息、Email 自動回覆，一律使用**台灣繁體中文**。
- 不使用簡體中文詞彙或中國大陸介面用語。
- 只有在教學價值明確時才做中英對照，例如：答案解析、商務句型、英文策略、專有名詞。
- 一般導覽、操作說明與系統訊息以繁體中文為主，避免全頁雙語造成認知負擔。
- 新增網站上線前，需做一次簡體中文掃描與 `zh-Hant` 檢查。

## Assessment result data standard

All question-based diagnostic, practice, and retest pages must preserve item-level responses. A score summary alone is not sufficient.

For scored items, each saved/delivered result should include at minimum:
- `question_id`
- question/prompt or stable question reference
- `student_answer` (and answer index when applicable)
- `correct_answer` (and answer index when applicable)
- `is_correct`
- skill/dimension tag

Where relevant, also preserve playback count, accent, speed, response time, explanation/error type, and retest responses.

For self-report scales without a correct answer, preserve `question_id`, dimension, prompt, selected score, and response label. For Mistake Doctor-style user-entered error logs, preserve every entered item as an item-level record.

Item-level data must be included in local result persistence and in coach/result delivery when that page provides email delivery. Do not claim a personalized wrong-answer analysis when only aggregate scores are available.

## 從 chatgpt.site 重建的網站（2026-12）

| 網站 | 前端 | 後端路由（tpass-results-api） |
|---|---|---|
| T-PASS 入學診斷 | `/t-pass-ai-assessment/`（報告頁 `report.html`） | `/api/tpass-assessment/*` |
| T-PASS 會員儀表板 | `/t-pass-member-dashboard/`；教練管理 `admin.html` | `/api/member/*`、`/api/admin/members/*` |
| Threads 客戶雷達 | `/gary-threads-radar/`（教練專用） | `/api/radar/*` |

- 後端程式在 `backend/rebuilt.js`，資料表啟動時自動建立。
- 教練頁面用後端環境變數 `ADMIN_TOKEN` 登入。
- 診斷報告經 FormSubmit 寄給 Gary，並自動回覆一份給學員；本機測試可設 `MAIL_DISABLED=1`。
- 目前全部為規則式，未接 AI。

## 全民英檢初級模擬考（2026-12）

- `/gept-elementary-mock-test/`：原創 Test 1，聽力 30、閱讀 30、寫作 16、口說 18。題庫在 `bank-listening.js`、`bank-reading.js`、`bank-ws.js`，作答程式在 `app.js`。
- 聽力、口說題目與示範的音檔在 `a/<題號>.mp3`（kokoro 美式語音合成；`m` 結尾是範例回答，`S2-s1`–`s5`、`S2-p` 是朗讀示範），載入失敗才改用瀏覽器語音；附逐字稿與中譯。改聽力或口說原文後要重新產生音檔。每題詳解格式固定為 English／中文詳解／高分策略。
- 成績逐題存在 localStorage（`gept-elem-t1-history`），可下載 CSV。

## 全民英檢中級模擬考（2026-12）

- `/gept-intermediate-mock-test/`：原創 Test 1，依現行中級題型：聽力 35（看圖辨義 5、問答 10、簡短對話 10、簡短談話 10）、閱讀 35（詞彙 10、段落填空 10、閱讀理解 15）、寫作 2（中譯英、英文作文）、口說 13（朗讀 2、回答問題 10、看圖敘述 1）。
- 題庫與圖片（內嵌 SVG）全部在 `data.json`；作答程式在 `index.html`。聽力與口說題目音檔在 `a/`（電腦語音合成 mp3）。
- 每題詳解固定為中文／English 對照＋高分策略提醒。成績與逐題紀錄存在 localStorage（`gept-int-v1:*`），可下載 CSV、寄信給 Gary 教練。

## 劍橋 KET（A2 Key）模擬考（2026-12）

- `/cambridge-a2-key-mock-test-1/`：原創 Test 1，依 2020 年起的 A2 Key 題型：Reading & Writing 60 分鐘（閱讀 Parts 1–5 共 30 題、寫作 Part 6 Email 25 字以上、Part 7 看圖故事 35 字以上）、Listening 5 部分 25 題、Speaking 2 部分。
- 和劍橋 PET 模擬考同一套版型：題庫在 `data-reading.js`、`data-listening.js`、`data-ws.js`，作答程式在 `app.js`。聽力用瀏覽器內建英式語音朗讀，附逐字稿。
- 量尺換算用劍橋官方練習測驗對照點（例如 Reading 20/30 ≈ 120、28/30 ≈ 140）；成績逐題存在 localStorage（`gary_ket_mock_test1_v1`），可下載 CSV、寄信給 Gary 教練。

## 全民英檢高級模擬考（2026-12）

- `/gept-advanced-mock-test/`：原創 Test 1，聽力 40（短篇 15、長篇對話及談話 25）、閱讀 40（略讀 20、精讀 20）、寫作 2 題（摘要寫作、圖表寫作）、口說 3 部分。題庫在 `bank-l1.js`、`bank-l2.js`、`bank-r1.js`、`bank-r2.js`、`bank-ws.js`，作答程式在 `app.js`。
- 聽力、口說提問、口說與寫作範文的音檔在 `a/<題組或題號>.mp3`（kokoro 美式語音合成；`m` 結尾是範文或範例回答），載入失敗才改用瀏覽器語音。改原文後要重新產生音檔。每題詳解格式固定為 English／中文詳解／高分策略。圖表寫作的數據是虛構練習資料。
- 成績逐題存在 localStorage（`gept-adv-t1-history`），可下載 CSV。

## 劍橋 B2 First（FCE）模擬考（2026-12）

- `/cambridge-b2-first-mock-test-1/`：原創 Test 1，依現行 B2 First 題型：Reading and Use of English 75 分鐘 7 部分 52 題、Writing 80 分鐘（Part 1 Essay＋Part 2 文章／信件／評論／報告選一，各 140–190 字）、Listening 約 40 分鐘 4 部分 30 題、Speaking 4 部分。
- 題庫在 `data-reading-a.js`（Part 1–4 與量尺對照點）、`data-reading-b.js`（Part 5–7）、`data-listening.js`、`data-ws.js`，作答程式在 `app.js`。聽力音檔在 `audio/`（kokoro 英式語音合成 mp3），音檔失敗時改用瀏覽器語音。
- 量尺換算用劍橋官方 B2 First 練習測驗對照點（Reading 24/42、Use of English 18/28、Writing 24/40、Listening 18/30、Speaking 36/60 ≈ 160）；成績逐題存在 localStorage（`gary_fce_mock_test1_v1`），可下載 CSV、寄信給 Gary 教練。

## 劍橋 C1 Advanced（CAE）模擬考（2026-12）

- `/cambridge-c1-advanced-mock-test-1/`：原創 Test 1，依現行 C1 Advanced 題型：Reading and Use of English 90 分鐘 8 部分 56 題、Writing 90 分鐘（Part 1 Essay＋Part 2 提案／評論／報告三選一，各 220–260 字）、Listening 約 40 分鐘 4 部分 30 題、Speaking 4 部分。
- 和劍橋 PET 模擬考同一套版型：題庫在 `data-ruoe-a.js`（Part 1–4）、`data-ruoe-b.js`（Part 5–8）、`data-listening.js`、`data-ws.js`，作答程式在 `app.js`。聽力音檔在 `audio/`（kokoro 英式語音合成 mp3），附逐字稿。
- 量尺換算用劍橋官方 C1 練習測驗對照點（Reading 32/50、Use of English 16/28、Listening 18/30 ≈ 180）；成績逐題存在 localStorage（`gary_cae_mock_test1_v1`），可下載 CSV、寄信給 Gary 教練。

## 劍橋 C2 Proficiency（CPE）模擬考（2026-12）

- `/cambridge-c2-proficiency-mock-test-1/`：原創 Test 1，依現行 C2 Proficiency 題型：Reading and Use of English 90 分鐘 7 部分 53 題、Writing 90 分鐘（Part 1 兩篇短文的 Essay 240–280 字＋Part 2 文章／信件／報告三選一 280–320 字）、Listening 約 40 分鐘 4 部分 30 題、Speaking 3 部分。
- 版型沿用劍橋 C1 模擬考：題庫在 `data-ruoe-a.js`、`data-ruoe-b.js`、`data-listening.js`、`data-ws.js`，作答程式在 `app.js`，聽力音檔在 `audio/`（kokoro 英式語音合成）。
- 量尺換算用劍橋官方 C2 練習測驗對照點（例如 Reading 28/44 ≈ 200、Use of English 17/28 ≈ 200）；成績逐題存在 localStorage（`gary_cpe_mock_test1_v1`），可下載 CSV、寄信給 Gary 教練。

## 劍橋兒童英檢 Pre A1 Starters 模擬考（2026-12）

- `/cambridge-pre-a1-starters-mock-test-1/`：原創 Test 1，依現行 Pre A1 Starters 題型：Listening 約 20 分鐘 4 部分 20 題（連連看、寫名字或數字、選圖、塗顏色）、Reading & Writing 20 分鐘 5 部分 25 題、Speaking 3–5 分鐘 4 部分。
- 插圖全部用程式畫的 SVG（`art.js`），題目與詳解在 `data.js`，作答程式在 `app.js`。聽力音檔在 `audio/`（Kokoro TTS 英式語音，每段正式模式播兩次）。
- 成績以盾牌（每科 1–5 面）估算，劍橋沒有公布換算表；逐題存在 localStorage（`gary_starters_mock_test1_v1`），可下載 CSV、寄信給 Gary 教練。

## 劍橋 A2 Flyers 模擬考（2026-12）

- `/cambridge-a2-flyers-mock-test-1/`：原創 Test 1，依現行 A2 Flyers 題型：Listening 約 25 分鐘 5 部分 25 題、Reading & Writing 40 分鐘 7 部分 44 題、Speaking 7–9 分鐘 4 部分。
- 題庫在 `data-listening.js`、`data-rw.js`、`data-speaking.js`，插圖是 `pics.js` 畫的 SVG，作答程式在 `app.js`，音檔在 `audio/`（Kokoro TTS 英式語音）。
- 盾牌依答對比例估算（90%/75%/60%/40%），寫作 Part 7 與口說由家長或老師評分；成績逐題存在 localStorage（`gary_flyers_mock_test1_v1`），可下載 CSV、開 Gmail 草稿寄給 Gary 教練。

## 劍橋 A1 Movers（YLE）模擬考（2026-12）

- `/cambridge-a1-movers-mock-test-1/`：原創 Test 1，依現行 A1 Movers 題型：Listening 約 25 分鐘 5 部分 25 題、Reading & Writing 30 分鐘 6 部分 35 題、Speaking 5–7 分鐘 4 部分。
- 題庫在 `data-listening.js`、`data-rw.js`、`data-speaking.js`，插圖是 `art.js` 手寫 SVG，作答程式在 `app.js`。聽力音檔 `audio/*.mp3` 由 Kokoro TTS 英式語音產生。
- 盾牌依答對比例估算（官方沒有公布換算表）；成績存在 localStorage（`gary_movers_mock_test1_v1`），可下載 CSV、寄信給 Gary 教練。

## 全民英檢優級模擬考（2026-12）

- `/gept-superior-mock-test/`：原創 Test 1。優級只有整合式寫作（節目＋約 3,000 字文章＋約 750 字報告，3 小時）和整合式口說（準備 30 分、報告 10 分、問答約 10 分），沒有選擇題；官網說明只接受團體委託，不受理個人報名。
- 題庫在 `data-program.js`（逐字稿、中譯、時間點）、`data-article.js`、`data-ws.js`、`data-check.js`，作答程式在 `app.js`，音檔在 `audio/`（Kokoro TTS 合成語音）。
- 25 題理解檢核是本站加值練習，不是正式題型。問答題數（4 題）和題目指示語是推估。
- 草稿存在 localStorage（`gept-sup-t1-draft`），成績存在 `gept-sup-t1-history`，可下載 CSV；改逐字稿後要重新產生音檔並更新 `marks`。

## 全民英檢中高級模擬考（2026-12）

- `/gept-high-intermediate-mock-test/`：原創 Test 1，依現行中高級題型：聽力 40（問答 10、對話 15、談話 15；官網只寫後兩部分合計 30 題，各 15 題為推估）、閱讀 40（詞彙 10、段落填空 10、閱讀理解 20）、寫作 2（中譯英、引導寫作 150–180 字）、口說 10（回答問題 8、看圖敘述、申述）。
- 題庫、圖表與插圖在 `data.json`，作答程式在 `app.js`；聽力與口說題目音檔在 `a/`（kokoro 語音合成 mp3）。改聽力原文後要重新產生音檔。
- 成績與逐題紀錄存在 localStorage（`gept-hi-v1:*`），可下載 CSV、寄信給 Gary 教練。

## 陪跑網站（2026-12）

- 六站：`/toeic-500-coach/`、`/toeic-700-coach/`、`/toeic-900-coach/`、`/ielts-5-coach/`、`/ielts-6-coach/`、`/ielts-7-coach/`。每站有起點測驗 12 題、24 課（8 個單字、教學、6 題；雅思寫作課與口說課另有一項產出練習）、4 關檢核各 10 題，全部原創。
- 六站共用 `assets/coach/coach.js`、`assets/coach/coach.css`；每站只有 `site.js`（設定）、`data.js`（題庫與音檔時間點）、`index.html` 和 `a/`（Kokoro 語音合成 mp3）。改共用檔會同時影響六站，改完把各站 `index.html` 和 `site.js` 的 `?v=` 版本號一起加一。
- 改預設計畫：改 `site.js` 的 `def`（`weeks` 週數、`days` 每週天數、`min` 每天分鐘數）。學員可以自己調整，未完成的項目會重新分配到剩下的日子。
- 詳解不提選項代號，因為選項順序由程式平均分配。改了聽力、單字或口說範例的英文，要重新產生音檔並更新 `data.js` 的 `marks`。
- 進度與逐題紀錄存在 localStorage（`gary-coach:<站名>`），可下載備份、匯入和下載 CSV；每週回報用 mailto 寄給 Gary 教練，不會自動寄出。

## 多益陪跑計畫頁與週報（2026-12）

- `/toeic-coach-plan/`：說明網站、AI 助理和 Gary 教練的分工、12 週時程、燈號和寄送方式。一對一的名額、收費和聯絡方式還沒公布；決定後改這一頁的「常見問題」第 4 題。
- 週報在 `assets/coach/coach.js` 的「週報」區塊，六站都有（`#/week`），雅思的差異見下一節。燈號門檻集中在 `RULE`；改了要同步改計畫頁和 Gary 的 Muse 指令包。
- 週報不會自動寄出。Email 標題結尾是 `MUSEOK`（學員同意用 AI 整理）或 `GARYONLY`（不同意），內文最後一行是 `#TOEICWEEK v1` 代碼。改欄位要改版本號。

## 雅思自學陪跑計畫頁、週報與作文信（2026-12）

- `/ielts-coach-plan/`：分工、寫作和口說誰來看、12 週時程、燈號。名額、收費和聯絡方式還沒公布；決定後改「常見問題」第 6 題。
- 週報多記寫作字數、口說秒數和沒打勾的檢查項目（localStorage 的 `self`）。寫作、口說的選擇題只算「觀念題」，最多亮黃燈。
- 信件標記和多益不同：`IELTSOK`（同意 AI）或 `IELTSGARY`（不同意）；代碼是 `#IELTSWEEK v1` 和 `#IELTSESSAY v1`。不要改成多益的 `MUSEOK`、`GARYONLY`，否則 Gary 的 Muse 會把兩邊混在一起。
- 作文和週報分開寄、分開同意；換一篇作文，同意會自動取消。太長時 mailto 只放提示，整篇先複製到剪貼簿。
