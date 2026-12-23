/* Gary's Cambridge A2 Key (KET) Mock Test 1 — Writing (Parts 6–7) and Speaking. All tasks and model answers are original. */
window.KET = window.KET || {};
KET.writingCriteria = [
  ["content", "Content 內容", "Have you included all the information? Will the reader understand everything?", "要求的內容都寫到了嗎？讀者看得懂嗎？"],
  ["org", "Organisation 組織", "Are your ideas in a good order, joined with words like and, but, because, so, then?", "內容有順序嗎？有用 and、but、because、so、then 串起來嗎？"],
  ["lang", "Language 語言", "Do you use everyday words and simple grammar correctly? Is the spelling OK?", "常用字和基本文法用得對嗎？拼字正確嗎？"]
];
KET.writingBands = [
  [5, "Excellent：全部做到，錯誤很少", "Everything done well; only small slips."],
  [4, "Good：大致做到，偶有小錯", "Mostly done; some minor errors."],
  [3, "OK：做到大部分，錯誤偶爾影響理解", "Most points done; errors sometimes affect meaning."],
  [2, "Weak：缺要點或不太好懂", "Some points missing or hard to follow."],
  [1, "Very weak：只寫了一點點", "Very little is achieved."],
  [0, "沒寫或完全離題", "Nothing written or off-topic."]
];
KET.writing = {
  tasks: [
    {
      id: "W6", title: "Part 6｜Guided writing（短 Email，至少 25 字）", minWords: 25,
      prompt: "<div class='email'><p>Your English friend Pat has invited you to a birthday party on Saturday, but you can't go.</p><p><b>Write an email to Pat.</b></p><p>In your email:</p><ul><li>say sorry that you can't come to the party</li><li>explain why you can't come</li><li>suggest another day to meet</li></ul><p><b>Write 25 words or more.</b></p></div>",
      promptZh: "英國朋友 Pat 邀你星期六去生日派對，但你不能去。寫一封 email 給 Pat，三個要點都要寫：①說抱歉不能參加 ②說明原因 ③提議另一天見面。至少 25 字。",
      checklist: ["說抱歉：I'm sorry, but I can't come…", "說明原因：because…", "提議另一天：Can we meet on…?／Shall we…?", "開頭 Hi Pat / Dear Pat，結尾 Love / See you soon＋名字", "至少 25 字（30–40 字最安全）"],
      model: "Hi Pat,\n\nThank you for inviting me to your party. I'm really sorry, but I can't come on Saturday because I'm visiting my grandparents in another city. Can we meet on Sunday afternoon instead? We could go for a pizza and I'll bring your present!\n\nLove,\nAmy",
      modelZh: "嗨 Pat：謝謝你邀我參加派對。真的很抱歉，我星期六不能去，因為要去另一個城市看爺爺奶奶。我們可以改成星期天下午見面嗎？可以一起去吃披薩，我會把你的禮物帶去！愛你的 Amy",
      language: [["Thank you for inviting me to…", "謝謝你邀我參加……"], ["I'm really sorry, but I can't…", "真的很抱歉，但我不能……"], ["…because I have to / I'm going to…", "……因為我必須／我要……"], ["Can we meet on… instead?", "我們可以改在……見面嗎？"], ["We could… / Shall we…?", "我們可以……／要不要……？"]],
      strategy: { en: "All three points are needed for full marks in Content. Write one or two sentences for each point, and join them with 'because', 'but' and 'so'. Don't write a long story – 30–40 words is perfect.", zh: "三個要點缺一不可，否則 Content 會被扣分。每點寫一兩句，用 because、but、so 串起來。不需要寫長，30–40 字最剛好。" }
    },
    {
      id: "W7", title: "Part 7｜Picture story（看三張圖寫故事，至少 35 字）", minWords: 35,
      prompt: "<p><b>Look at the three pictures. Write the story shown in the pictures.</b> Write 35 words or more.</p>",
      panels: [["🌳 🪑 👛", "🧒", "in the park"], ["👮 🏢", "🧒 👛", "at the police station"], ["👵 🎁", "🧒 😊", "at home"]],
      promptZh: "看三張圖寫一個故事，至少 35 字。圖一：男孩在公園長椅上發現一個錢包；圖二：他把錢包交到警察局；圖三：失主（一位老太太）到他家送禮物謝謝他。三張圖的內容都要寫到。",
      checklist: ["三張圖都要寫到：發現 → 交給警察 → 失主道謝", "用過去式：found、took、gave、said", "用時間詞串起來：One day、then、later、the next day", "加一點感受：He was very happy.", "至少 35 字（40–50 字最安全）"],
      model: "One day, Leo was walking in the park when he found a purse on a bench. There was a lot of money in it. He took it to the police station and gave it to a police officer. The next day, an old woman came to his house. She thanked Leo and gave him a big box of chocolates. Leo was very happy.",
      modelZh: "有一天，Leo 在公園散步時，在長椅上發現一個錢包，裡面有很多錢。他把錢包送到警察局，交給一位警察。隔天，一位老太太到他家，向 Leo 道謝，還送他一大盒巧克力。Leo 非常開心。",
      language: [["One day, … was walking … when he found…", "有一天，……正在……時發現了……"], ["He took it to… and gave it to…", "他把它帶去……交給……"], ["Then / After that / The next day…", "然後／之後／隔天……"], ["She thanked him and gave him…", "她向他道謝，送他……"], ["He felt / was very happy (surprised, pleased).", "他感到很開心（驚訝、高興）。"]],
      strategy: { en: "Write about all three pictures, in order. Use the past simple and time words (One day, Then, The next day). Give the person a name – it makes the story easier to write.", zh: "三張圖都要寫，照順序。用過去式和時間詞（One day、Then、The next day）。幫主角取個名字，寫起來更順。" }
    }
  ]
};
KET.speakingCriteria = [
  ["gv", "Grammar & Vocabulary 文法與字彙", "Do you use simple grammar and everyday words correctly?", "基本文法和日常用字正確嗎？", 2],
  ["pr", "Pronunciation 發音", "Is your speech clear and easy to understand?", "發音清楚、容易聽懂嗎？", 2],
  ["ic", "Interactive Communication 互動溝通", "Do you answer, ask your partner questions and keep the conversation going?", "能回答、會問夥伴問題、讓對話繼續嗎？", 2],
  ["ga", "Global Achievement 整體表現", "Overall, how well do you deal with the tasks?", "整體來說，任務完成得好嗎？", 3]
];
KET.speaking = {
  parts: [
    {
      id: "S1", title: "Part 1｜Interview（約 3–4 分鐘）", seconds: 210,
      instrZh: "第一階段：考官問你名字、住哪裡、上學或工作等簡單資料。第二階段：問兩個生活話題，最後一題是 Please tell me something about…，要多說幾句。",
      questions: ["What's your name?", "How old are you? / Where do you live?", "Do you work or are you a student?", "Phase 2 – Free time: What do you like doing at the weekend?", "Who do you usually spend your free time with?", "Where do you like to go with your friends?", "Please tell me something about a sport or hobby you enjoy.", "Phase 2 – Food: What do you usually have for breakfast?", "What's your favourite restaurant? Why?", "Please tell me something about a meal you had on a special day."],
      model: [["What do you like doing at the weekend?", "I like playing basketball with my friends on Saturday morning. On Sunday I usually stay at home and watch films with my family.", "我星期六早上喜歡和朋友打籃球。星期天通常待在家，和家人看電影。"], ["Please tell me something about a sport or hobby you enjoy.", "I really enjoy drawing. I started when I was eight. I usually draw animals and people, and I use my tablet. Last year I won a prize at school, so I was very happy.", "我很喜歡畫畫，八歲就開始了。通常畫動物和人物，用平板畫。去年我在學校得獎，非常開心。"], ["Please tell me something about a meal you had on a special day.", "On my birthday last year, my family took me to a Japanese restaurant. We had sushi and noodles, and there was a big chocolate cake at the end. It was delicious!", "去年生日，家人帶我去日本餐廳，吃了壽司和麵，最後還有一個大巧克力蛋糕，非常好吃！"]],
      language: [["I usually / often / sometimes…", "我通常／常常／有時……"], ["I like… because…", "我喜歡……因為……"], ["My favourite… is… because…", "我最喜歡的……是……因為……"], ["Last year / Last weekend, I…", "去年／上週末，我……（用過去式）"]],
      strategy: { en: "Short questions → short answers are fine. But for 'Please tell me something about…', say three or four sentences: what, when, who, and why you like it.", zh: "簡單問題簡短回答就好。但 Please tell me something about… 要說三、四句：做什麼、何時、和誰、為什麼喜歡。" }
    },
    {
      id: "S2", title: "Part 2｜Discussion（約 5–6 分鐘）", seconds: 330,
      instrZh: "第一階段：考官給你和夥伴看五張圖，兩人一起討論喜不喜歡、為什麼（約 1–2 分鐘），考官再追問。第二階段：考官問兩人延伸問題。",
      situation: "Here are some pictures that show different places to go at the weekend. Do you like these different places to go at the weekend? Say why or why not. I'll say that again… Do you like these different places? Say why or why not. All right? Now, talk together.",
      situationZh: "這些圖片是週末可以去的不同地方。你們喜歡這些地方嗎？說說為什麼喜歡或不喜歡。現在兩人一起討論。",
      choices: [["🏖️", "the beach", "海邊"], ["🏛️", "a museum", "博物館"], ["🛍️", "a shopping centre", "購物中心"], ["🏞️", "the mountains", "山上"], ["🎢", "a theme park", "遊樂園"]],
      followUp: ["Do you think going to a museum is interesting?", "Do you think a shopping centre is a good place to meet friends?", "Which of these places do you like best?", "Phase 2: Do you prefer going out with your family or your friends at the weekend? Why?", "What did you do last weekend?"],
      model: [["A", "Shall we start with the beach? I love going to the beach because I can swim and play volleyball. Do you like it?", "我們先從海邊開始好嗎？我很喜歡海邊，因為可以游泳、打排球。你喜歡嗎？"], ["B", "Yes, I do, but not in winter. It's too cold! What about the museum? I think museums are a bit boring.", "喜歡，但冬天不行，太冷了！那博物館呢？我覺得博物館有點無聊。"], ["A", "Really? I like museums, especially science museums, because you can try things. Do you like shopping centres?", "真的嗎？我喜歡博物館，尤其是科學博物館，因為可以動手玩。你喜歡購物中心嗎？"], ["B", "Not really. They're always very crowded at the weekend. I prefer the mountains, because the air is fresh and it's quiet.", "不太喜歡，週末總是很擠。我比較喜歡山上，空氣新鮮又安靜。"], ["A", "Me too! And a theme park is exciting, but it's expensive.", "我也是！遊樂園很刺激，但很貴。"], ["Examiner", "Which of these places do you like best?", "你最喜歡哪個地方？"], ["B", "I like the mountains best, because I can walk with my dog there.", "我最喜歡山上，因為可以在那裡遛狗。"]],
      language: [["Shall we start with…?", "我們先從……開始好嗎？"], ["Do you like…? / What about…?", "你喜歡……嗎？／那……呢？"], ["I think… is fun / boring / exciting because…", "我覺得……很好玩／無聊／刺激，因為……"], ["Me too. / I don't agree. / Really?", "我也是。／我不同意。／真的嗎？"], ["I like… best because…", "我最喜歡……因為……"]],
      strategy: { en: "Talk WITH your partner, not to the examiner. Give your opinion + a reason, then ask 'What about you?' or 'Do you like…?'. You don't need to talk about all five pictures or agree.", zh: "要「跟夥伴」對話，不是對考官說。說看法＋理由，再問 What about you?／Do you like…?。不必五張都講，也不一定要意見相同。" }
    }
  ]
};
KET.scale = {
  /* Official practice-test conversion points (Cambridge English, A2 Key): raw score -> Cambridge English Scale.
     Reading 30: 13→100, 20→120, 28→140. Writing 30: 12→100, 18→120, 26→140. Listening 25: 11→100, 17→120, 23→140. Speaking 45: 18→100, 27→120, 41→140.
     Lowest reported score 82; top of A2 Key scale 150. */
  reading: [[0, 82], [7, 82], [13, 100], [20, 120], [28, 140], [30, 150]],
  writing: [[0, 82], [8, 82], [12, 100], [18, 120], [26, 140], [30, 150]],
  listening: [[0, 82], [6, 82], [11, 100], [17, 120], [23, 140], [25, 150]],
  speaking: [[0, 82], [10, 82], [18, 100], [27, 120], [41, 140], [45, 150]]
};
