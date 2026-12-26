/* 陪跑設定：def＝預設週數、每週天數、每天分鐘數；改這裡就會改變預設計畫 */
window.COACH_SITE={
 "id": "toeic-700-coach",
 "name": "多益 700 陪跑",
 "exam": "TOEIC",
 "target": "700 分",
 "pass": 70,
 "av": "4",
 "def": {
  "weeks": 12,
  "days": 5,
  "min": 30
 },
 "stages": [
  {
   "name": "補洞",
   "goal": "詞性、時態、間接問句，把 500 分段常丟的分撿回來。"
  },
  {
   "name": "提速",
   "goal": "同義改寫、固定搭配、三人對話，減少回頭重看。"
  },
  {
   "name": "拉開差距",
   "goal": "分詞構句、近義字、句子插入，處理中高難度題。"
  },
  {
   "name": "上場",
   "goal": "20 秒一題、雙篇和三篇交叉比對，練 75 分鐘配速。"
  }
 ],
 "skills": {
  "P1": "P1 照片",
  "P2": "P2 問答",
  "P3": "P3 對話",
  "P4": "P4 談話",
  "P5": "P5 文法字彙",
  "P6": "P6 段落填空",
  "P7": "P7 閱讀"
 },
 "mocks": [
  {
   "id": "M1",
   "after": 2,
   "min": 45,
   "name": "期中模考・聽力 100 題",
   "sub": "多益模擬考 Test 1，選聽力 Part 1–4，一次做完",
   "url": "/toeic-official-guide-test1/"
  },
  {
   "id": "M2",
   "after": 2,
   "min": 75,
   "name": "期中模考・閱讀 100 題",
   "sub": "多益模擬考 Test 1，選閱讀 Part 5–7，計時 75 分鐘",
   "url": "/toeic-official-guide-test1/"
  },
  {
   "id": "M3",
   "after": 4,
   "min": 45,
   "name": "最後模考・聽力 100 題",
   "sub": "多益模擬考 Test 2，全新題目",
   "url": "/toeic-official-guide-test2/"
  },
  {
   "id": "M4",
   "after": 4,
   "min": 75,
   "name": "最後模考・閱讀 100 題",
   "sub": "多益模擬考 Test 2，計時 75 分鐘",
   "url": "/toeic-official-guide-test2/"
  }
 ],
 "extras": [
  {
   "name": "Part 5 文法 10 題",
   "sub": "計時做完，再看錯誤分類",
   "url": "/toeic-part5-grammar-lab/"
  },
  {
   "name": "分句跟讀與影子練習",
   "sub": "18 句情境短句，可以錄音回聽",
   "url": "/toeic-listening-shadowing-lab/"
  },
  {
   "name": "Part 6 短文填空",
   "sub": "一篇一題，練上下文判斷",
   "url": "/toeic-part6-context-lab/"
  },
  {
   "name": "Part 7 閱讀專項",
   "sub": "時間、目的、推論、同義改寫",
   "url": "/toeic-part7-reading-lab/"
  },
  {
   "name": "聽力訓練 20 題",
   "sub": "不同口音和語速",
   "url": "/toeic-listening-training-lab/"
  }
 ],
 "fields": [
  {
   "k": "L",
   "n": "聽力答對題數（0–100）",
   "min": 0,
   "max": 100,
   "step": 1
  },
  {
   "k": "R",
   "n": "閱讀答對題數（0–100）",
   "min": 0,
   "max": 100,
   "step": 1
  }
 ],
 "fieldNote": "填答對題數就好。目標參考：聽力約 75 題、閱讀約 70 題。這是粗估，每次試題難度不同，ETS 沒有公布固定換算表。",
 "mockIntro": "期中一次、最後一次，各拆成聽力和閱讀兩段。做完在這裡記成績，就看得出進步。",
 "up": {
  "name": "多益 900 陪跑",
  "url": "/toeic-900-coach/"
 },
 "down": {
  "name": "多益 500 陪跑",
  "url": "/toeic-500-coach/"
 }
};
