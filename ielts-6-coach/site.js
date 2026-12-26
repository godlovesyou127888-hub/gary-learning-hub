/* 陪跑設定：def＝預設週數、每週天數、每天分鐘數；改這裡就會改變預設計畫 */
window.COACH_SITE={
 "id": "ielts-6-coach",
 "name": "雅思 6 分陪跑",
 "exam": "IELTS",
 "target": "6 分",
 "pass": 65,
 "av": "3",
 "def": {
  "weeks": 12,
  "days": 5,
  "min": 30
 },
 "stages": [
  {
   "name": "補穩",
   "goal": "定位、審題、Overview，先把基本功補到穩。"
  },
  {
   "name": "拉高",
   "goal": "論點能展開、故事有細節、標題配得準。"
  },
  {
   "name": "去掉 5.5 的習慣",
   "goal": "複合句、被動語態、拼字和單複數，一項一項修。"
  },
  {
   "name": "完整上場",
   "goal": "長文 20 分鐘、Task 2 四十分鐘，練到做得完。"
  }
 ],
 "skills": {
  "L": "聽力",
  "R": "閱讀",
  "W": "寫作",
  "S": "口說"
 },
 "mocks": [
  {
   "id": "M1",
   "after": 1,
   "min": 15,
   "name": "聽力小模考 1",
   "sub": "Part 1 和 Part 4，共 10 題",
   "url": "/ielts-listening-mini-test/"
  },
  {
   "id": "M2",
   "after": 2,
   "min": 15,
   "name": "閱讀小模考",
   "sub": "一篇文章 10 題，限時 15 分鐘",
   "url": "/ielts-academic-reading-mini-test/"
  },
  {
   "id": "M3",
   "after": 2,
   "min": 15,
   "name": "聽力小模考 2",
   "sub": "Part 2 和 Part 3，共 10 題",
   "url": "/ielts-listening-mini-test-2/"
  },
  {
   "id": "M4",
   "after": 3,
   "min": 15,
   "name": "口說小模考",
   "sub": "Part 1–3 連續作答，可以錄音",
   "url": "/ielts-speaking-mini-test/"
  },
  {
   "id": "M5",
   "after": 4,
   "min": 30,
   "name": "完整模考・聽力 40 題",
   "sub": "雅思完整模考 Test 1 的聽力，正式模式只播一次",
   "url": "/ielts-full-mock-test-1/"
  },
  {
   "id": "M6",
   "after": 4,
   "min": 60,
   "name": "完整模考・閱讀 40 題",
   "sub": "雅思完整模考 Test 1 的閱讀，計時 60 分鐘",
   "url": "/ielts-full-mock-test-1/"
  },
  {
   "id": "M7",
   "after": 4,
   "min": 60,
   "name": "完整模考・寫作兩篇",
   "sub": "Task 1 二十分鐘、Task 2 四十分鐘",
   "url": "/ielts-full-mock-test-1/"
  },
  {
   "id": "M8",
   "after": 4,
   "min": 15,
   "name": "完整模考・口說",
   "sub": "Part 1–3 錄音作答，對照範例自評",
   "url": "/ielts-full-mock-test-1/"
  }
 ],
 "extras": [
  {
   "name": "口說 Daily 5",
   "sub": "一個主題 5 題，開口就好",
   "url": "/ielts-speaking-daily-5/"
  },
  {
   "name": "閱讀速度練習",
   "sub": "一篇短文，練定位",
   "url": "/ielts-reading-speed-lab/"
  },
  {
   "name": "英澳口音辨識",
   "sub": "6 題聽力，習慣不同口音",
   "url": "/ielts-listening-accent-lab/"
  },
  {
   "name": "學術搭配詞",
   "sub": "12 組常用搭配",
   "url": "/ielts-vocabulary-collocation-lab/"
  },
  {
   "name": "Task 1 圖表練習",
   "sub": "分段練開頭、總覽和細節",
   "url": "/ielts-task1-graph-lab/"
  },
  {
   "name": "Task 2 想點子",
   "sub": "先有論點，再動筆",
   "url": "/ielts-task2-idea-builder/"
  }
 ],
 "fields": [
  {
   "k": "L",
   "n": "聽力（0–9）",
   "min": 0,
   "max": 9,
   "step": 0.5
  },
  {
   "k": "R",
   "n": "閱讀（0–9）",
   "min": 0,
   "max": 9,
   "step": 0.5
  },
  {
   "k": "W",
   "n": "寫作（0–9）",
   "min": 0,
   "max": 9,
   "step": 0.5
  },
  {
   "k": "S",
   "n": "口說（0–9）",
   "min": 0,
   "max": 9,
   "step": 0.5
  }
 ],
 "fieldNote": "填四科級分。官方參考：聽力約答對 23 題、學術組閱讀約答對 23 題是 6 分，每份試題會有些微差異。",
 "mockIntro": "前三個階段各有小模考，最後做一次四科完整模考。做完在這裡記級分，就看得出進步。",
 "up": {
  "name": "雅思 7 分陪跑",
  "url": "/ielts-7-coach/"
 },
 "down": {
  "name": "雅思 5 分陪跑",
  "url": "/ielts-5-coach/"
 }
};
