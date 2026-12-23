/* Gary's Cambridge B1 Preliminary (PET) Mock Test 1 — Writing and Speaking. All tasks and model answers are original. */
window.PET = window.PET || {};
PET.writingCriteria = [
  ["content", "Content 內容", "Have you answered every part of the task? Will the reader understand everything?", "四個要點都有寫到嗎？讀者看得懂你要表達的嗎？"],
  ["comm", "Communicative Achievement 溝通效果", "Is the style right for the reader (friendly email, interesting article, exciting story)?", "語氣和格式是否適合讀者（朋友的信要親切、文章要吸引人、故事要有起伏）？"],
  ["org", "Organisation 組織", "Is it well organised, with paragraphs and linking words (because, however, so, then)?", "有分段嗎？有用連接詞（because、however、so、then）串起來嗎？"],
  ["lang", "Language 語言", "Do you use a range of vocabulary and grammar with good control?", "用字和句型有變化嗎？錯誤會不會影響理解？"]
];
PET.writingBands = [
  [5, "Excellent：全部做到，錯誤很少", "All parts done well; only small slips."],
  [4, "Good：大致做到，偶有小錯", "Mostly done; some minor errors."],
  [3, "OK：做到一部分，錯誤偶爾影響理解", "Partly done; errors sometimes affect meaning."],
  [2, "Weak：缺要點或很難讀懂", "Some parts missing or hard to follow."],
  [1, "Very weak：只寫了一點點", "Very little is achieved."],
  [0, "沒寫或完全離題", "Nothing written or off-topic."]
];
PET.writing = {
  minutes: 45,
  tasks: [
    {
      id: "W1", title: "Part 1｜Email（必寫，約 100 字）",
      prompt: "<p>Read this email from your English friend Alex and the notes you have made.</p><div class='email'><b>From:</b> Alex<br><b>Subject:</b> Your visit in July<p>Hi!</p><p>I'm so happy you're coming to stay with us in July! <span class='note'>Great!</span></p><p>What kind of food do you like? I want to make sure we have things you enjoy. <span class='note'>Tell Alex</span></p><p>We could spend a day at the beach or go walking in the mountains – which would you prefer? <span class='note'>Say which and why</span></p><p>Is there anything you'd like me to get for you before you arrive? <span class='note'>Explain</span></p><p>Write back soon,<br>Alex</p></div><p><b>Write your email to Alex using all the notes.</b> Write about 100 words.</p>",
      promptZh: "回信給英國朋友 Alex，四個筆記都要寫到：①表達開心 ②說你喜歡的食物 ③海邊或山上選一個並說明原因 ④說明需要對方幫你準備什麼。",
      checklist: ["Great! → 回應對方的好消息", "Tell Alex → 說喜歡的食物", "Say which and why → 選海邊或山上＋原因", "Explain → 需要幫忙準備的東西＋原因", "開頭 Hi Alex、結尾 Best wishes / See you soon", "大約 100 字"],
      model: "Hi Alex,\n\nThanks for your email. I'm really excited about my trip, too!\n\nI love trying new food, so please don't worry about me. I especially enjoy fish and fresh vegetables, but I'm not keen on very spicy dishes.\n\nI'd prefer to go walking in the mountains, because I live in a big city and I rarely get the chance to see beautiful countryside. Also, I can go to the beach at home.\n\nCould you possibly get me a local SIM card before I arrive? My phone company charges a lot for using the internet abroad, and I'd like to send photos to my family.\n\nSee you in July!\nBest wishes,\nSam",
      modelZh: "嗨 Alex：謝謝你的信，我也很期待這趟旅行！我很喜歡嘗試新食物，別擔心我。我特別喜歡魚和新鮮蔬菜，但不太敢吃很辣的菜。我比較想去山上健行，因為我住在大城市，很少有機會看到美麗的鄉間，而且海邊在我家那裡也去得到。你可以在我到之前幫我買一張當地的 SIM 卡嗎？我的電信公司在國外上網很貴，我想傳照片給家人。七月見！",
      language: [["I'm really excited about…", "我很期待……"], ["I'm not keen on…", "我不太喜歡……（比 I don't like 更自然）"], ["I'd prefer to… because…", "我比較想……因為……"], ["Could you possibly…?", "可以麻煩你……嗎？（禮貌請求）"], ["See you in July! / Best wishes,", "七月見！／祝好（結尾）"]],
      strategy: { en: "Spend 3 minutes planning one or two sentences for each note. Answer every note – missing one costs Content marks. Use a friendly, informal style with contractions (I'm, I'd).", zh: "先花 3 分鐘，每個筆記規劃一兩句。四個筆記缺一個就會扣內容分。用朋友間的輕鬆語氣，多用縮寫（I'm、I'd）。" }
    },
    {
      id: "W2", title: "Part 2｜Article 或 Story（二選一，約 100 字）", choose: true,
      options: [
        { id: "W2a", label: "Question 2：Article 文章",
          prompt: "<p>You see this announcement on an English-language website.</p><div class='notice'><b>Articles wanted!</b><br><b>My favourite place to relax</b><br>Where do you go when you want to relax? What do you do there? Why is this place special to you?<br>Write an article answering these questions. We will publish the best articles on our website.</div><p><b>Write your article.</b> Write about 100 words.</p>",
          promptZh: "寫一篇網站文章：你放鬆時會去哪裡？在那裡做什麼？為什麼這個地方對你很特別？",
          checklist: ["有吸引人的標題", "開頭用問句或一句話抓住讀者", "回答三個問題：哪裡、做什麼、為什麼特別", "結尾對讀者說一句話", "大約 100 字"],
          model: "My Secret Garden on the Roof\n\nDo you ever need to escape from your busy life? I certainly do, and when I want to relax, I go up to the roof of my apartment building.\n\nMy neighbours and I have filled it with plants and flowers, and there's an old wooden bench in the corner. I usually take a book and a cup of tea up there, or I just listen to music and watch the clouds.\n\nWhy is it special? It's the only place where I can't hear traffic, and nobody asks me to do anything! It makes me feel calm in minutes.\n\nSo why not find your own quiet corner?",
          modelZh: "我在屋頂的祕密花園。你曾經需要逃離忙碌的生活嗎？我想放鬆時會上公寓頂樓。鄰居和我在那裡種滿花草，角落有張舊木長椅。我常帶書和一杯茶上去，或聽音樂看雲。為什麼特別？那是唯一聽不到車聲、也沒人叫我做事的地方，幾分鐘就讓我平靜下來。所以，何不找一個屬於你的安靜角落呢？",
          language: [["Do you ever…?", "你曾經……嗎？（用問句開頭吸引讀者）"], ["I certainly do.", "我當然會。（拉近距離）"], ["Why is it special?", "為什麼特別？（自問自答，讓文章有節奏）"], ["It makes me feel…", "它讓我覺得……"], ["So why not…?", "何不……？（結尾邀請讀者）"]],
          strategy: { en: "An article should be interesting for readers: give it a title, talk directly to the reader (you), and use descriptive adjectives.", zh: "文章要讓讀者有興趣：下標題、直接對讀者說話（you）、多用形容詞描述畫面。" } },
        { id: "W2b", label: "Question 3：Story 故事",
          prompt: "<p>Your English teacher has asked you to write a story.</p><div class='notice'>Your story must begin with this sentence:<br><b><i>When Lily opened the box, she couldn't believe her eyes.</i></b></div><p><b>Write your story.</b> Write about 100 words.</p>",
          promptZh: "寫一個故事，必須用指定句開頭：When Lily opened the box, she couldn't believe her eyes.",
          checklist: ["第一句一字不改照抄", "交代人物、地點、發生什麼事", "有轉折或驚喜", "有結局", "用過去式並有時間連接詞（then, suddenly, in the end）", "大約 100 字"],
          model: "When Lily opened the box, she couldn't believe her eyes. Inside was the silver camera she had lost on the train two years earlier.\n\nThere was also a short note: 'I found this and kept it safe. I hope it finds its owner.' At first, Lily wondered how the stranger had found her. Then she noticed a sticker with her school's name on the bottom of the camera.\n\nShe quickly switched it on. Amazingly, all her old holiday photos were still there, including the last picture of her grandfather.\n\nThat evening, Lily wrote a long thank-you letter. She had never felt so grateful in her life.",
          modelZh: "Lily 打開盒子時，簡直不敢相信自己的眼睛。裡面是她兩年前在火車上弄丟的銀色相機。還有一張紙條：「我撿到它並好好保管，希望它能回到主人身邊。」她一開始納悶陌生人怎麼找到她，接著發現相機底部貼著學校名稱。她趕快開機，驚人的是舊假期照片都還在，包括爺爺的最後一張照片。那天晚上她寫了一封長長的感謝信，她這輩子從沒這麼感激過。",
          language: [["At first… Then…", "一開始……接著……（安排時間順序）"], ["Amazingly, …", "令人驚訝的是……（製造驚喜）"], ["She had lost… two years earlier.", "過去完成式：比過去更早發生的事"], ["She quickly switched it on.", "副詞讓動作更生動"], ["She had never felt so… in her life.", "她這輩子從沒這麼……（漂亮結尾）"]],
          strategy: { en: "Copy the first sentence exactly. Plan beginning, problem/surprise and ending. Use past tenses and time linkers to tell the story clearly.", zh: "第一句一字不改。先規劃開頭、轉折或驚喜、結局三段。用過去式和時間連接詞讓故事清楚。" } }
      ]
    }
  ]
};
PET.speakingCriteria = [
  ["gv", "Grammar & Vocabulary 文法與字彙", "Do you use a good range of grammar and words correctly?", "文法和字彙有變化又正確嗎？"],
  ["dm", "Discourse Management 言談組織", "Are your answers long enough, with reasons and examples, and easy to follow?", "回答夠長、有理由和例子、前後連貫嗎？"],
  ["pr", "Pronunciation 發音", "Is your speech clear, with good stress and intonation?", "發音清楚、重音和語調自然嗎？"],
  ["ic", "Interactive Communication 互動溝通", "Do you respond to your partner, ask for opinions and work towards a decision?", "有回應夥伴、詢問對方意見、一起做出決定嗎？"],
  ["ga", "Global Achievement 整體表現", "Overall, how well did you handle the tasks?", "整體來說，你完成任務的表現如何？"]
];
PET.speaking = {
  parts: [
    {
      id: "S1", title: "Part 1｜Interview（約 2 分鐘）", seconds: 120,
      instrZh: "考官問你個人資料和日常生活。第一階段簡單回答，第二階段要多說一點，加上理由或例子。",
      questions: ["What's your name?", "Where do you live?", "Do you work or are you a student?", "Tell us about a place you like to go to at the weekend.", "What did you do last weekend?", "Do you prefer mornings or evenings? Why?", "Tell us about a hobby you would like to try in the future."],
      model: [["Tell us about a place you like to go to at the weekend.", "I really like going to the riverside park near my home. It's quiet in the morning, so I usually cycle there with my brother, and sometimes we have breakfast by the water.", "我很喜歡去家附近的河濱公園。早上很安靜，我通常和弟弟騎車過去，有時在河邊吃早餐。"], ["Do you prefer mornings or evenings? Why?", "I'd say evenings, because I've finished school by then and I can relax. In the morning I'm always in a hurry, so I don't enjoy it very much.", "我會選晚上，因為那時已經放學可以放鬆。早上總是很趕，所以不太喜歡。"]],
      strategy: { en: "Phase 2 questions need 2–3 sentences: answer + reason + example. Don't learn answers by heart – examiners notice.", zh: "第二階段要回答兩三句：答案＋理由＋例子。不要背稿，考官聽得出來。" }
    },
    {
      id: "S2", title: "Part 2｜Describe a photograph（每人約 1 分鐘）", seconds: 60,
      instrZh: "看一張照片，描述約一分鐘：人物、地點、在做什麼、感覺如何。（本模考用插圖代替照片）",
      photos: ["kitchen", "library"],
      photoQ: ["Candidate A: Please tell us what you can see in the photograph. (People cooking together)", "Candidate B: Please tell us what you can see in the photograph. (Students studying)"],
      model: [["Photo A（kitchen）", "In this picture I can see a family in a kitchen. I think they're cooking dinner together. On the left, there's a man who's stirring something in a big pot – maybe it's soup. Next to him, a girl is cutting some vegetables, and an older woman is watching and smiling. In the background there's a window, and it looks sunny outside. They all look happy and relaxed, so I think it might be the weekend.", "這張圖裡有一家人在廚房，我想他們在一起煮晚餐。左邊一個男人在大鍋裡攪拌，可能是湯。旁邊女孩在切菜，一位年長女士在旁邊看、微笑。背景有窗戶，外面看起來是晴天。大家都很開心放鬆，所以我猜可能是週末。"], ["Photo B（library）", "This photo shows two students in a library. They're sitting at a table with some books and a laptop. The boy is typing, and the girl is pointing at something in a book, so maybe they're doing a project together. Behind them there are lots of shelves full of books. It looks very quiet, and they seem quite busy, but not stressed.", "這張照片是兩個學生在圖書館。他們坐在桌旁，有書和筆電。男生在打字，女生指著書上的東西，可能在一起做報告。後面有很多書架，看起來很安靜，他們有點忙但不緊張。"]],
      language: [["In this picture I can see…", "在這張圖裡我看到……"], ["On the left / On the right / In the background…", "左邊／右邊／背景……"], ["He's wearing… / She's holding…", "他穿著……／她拿著……"], ["I think they might be… / It looks like…", "我想他們可能在……／看起來像……"], ["I'm not sure what it's called, but it's something you use for…", "不知道英文怎麼說時：這是一種用來……的東西"]],
      strategy: { en: "Keep talking for the whole minute. Describe people, place, actions, then guess feelings and reasons ('maybe', 'I think'). If you don't know a word, explain it.", zh: "撐滿一分鐘：依序講人物、地點、動作，再用 maybe、I think 猜感覺和原因。不會的單字就用描述的方式說。" }
    },
    {
      id: "S3", title: "Part 3｜Collaborative task（兩人討論約 2–3 分鐘）", seconds: 180,
      instrZh: "和夥伴一起看選項圖，討論各個選項的優缺點，最後一起決定哪一個最好。",
      situation: "A young man is moving to a new city where he doesn't know anyone. Here are some things he could do to make new friends. Talk together about the different things he could do, and say which would be the best.",
      situationZh: "一位年輕人要搬到一個沒有認識任何人的新城市。以下是他交新朋友的幾種方法，請一起討論，並決定哪一個最好。",
      choices: [["⚽", "join a sports team", "加入運動隊"], ["🎨", "take an evening class", "上晚間課程"], ["🤝", "do volunteer work", "當志工"], ["📱", "use a friendship app", "用交友 App"], ["☕", "invite neighbours for coffee", "邀鄰居喝咖啡"]],
      model: [["A", "Shall we start with the sports team? I think it's a great idea, because you see the same people every week.", "我們先從運動隊開始好嗎？我覺得很棒，因為每週都會見到同一群人。"], ["B", "That's true, but what if he isn't very sporty? An evening class might be better – everyone there is interested in the same thing.", "沒錯，但如果他不太愛運動呢？晚間課程可能更好，大家都有相同興趣。"], ["A", "Good point. What do you think about the app?", "說得好。你覺得交友 App 怎麼樣？"], ["B", "It's quick, but I'm not sure it's safe to meet strangers from the internet.", "很快速，但我不確定跟網路上的陌生人見面安不安全。"], ["A", "I agree. So which one is the best, do you think? For me, volunteering, because he would help people and meet kind friends at the same time.", "我同意。那你覺得哪個最好？我會選當志工，因為可以幫助別人又同時認識好朋友。"], ["B", "Yes, let's choose that.", "好，就選這個。"]],
      language: [["Shall we start with…?", "我們先從……開始好嗎？"], ["What do you think about…?", "你覺得……怎麼樣？（邀請對方）"], ["That's true, but… / Good point.", "沒錯，但……／說得好。"], ["I'm not sure that… because…", "我不確定……因為……"], ["So, which one is the best, do you think?", "那你覺得哪個最好？（引導做決定）"]],
      strategy: { en: "Don't rush to decide. Talk about most of the options first, ask your partner's opinion often, and only agree on the best one at the end.", zh: "不要急著做決定。先討論大部分選項，常問夥伴意見，最後才一起決定哪個最好。互動分佔很重。" }
    },
    {
      id: "S4", title: "Part 4｜General conversation（約 3 分鐘）", seconds: 180,
      instrZh: "考官延伸 Part 3 的主題，問你個人經驗和看法。可以回應夥伴的答案。",
      questions: ["Do you find it easy to make new friends? Why / Why not?", "Is it better to have a lot of friends or a few close friends?", "How do young people in your country usually meet new friends?", "Would you like to live in a different city one day? Why?", "Do you think online friends can be as good as friends in real life?"],
      model: [["Is it better to have a lot of friends or a few close friends?", "Personally, I think a few close friends are better. You can tell them anything, and they help you when you have problems. Having lots of friends is fun, but you can't really know all of them well.", "我個人覺得少數幾個好朋友比較好。你可以跟他們說任何事，有問題時他們會幫你。朋友多很好玩，但不可能每個都很了解。"], ["Do you think online friends can be as good as friends in real life?", "In some ways, yes. I have an online friend in Japan, and we help each other with English. But I think meeting in person is still important, because you can do things together.", "某些方面是的。我有個日本網友，我們互相練英文。但我覺得見面還是很重要，因為可以一起做事。"]],
      language: [["Personally, I think…", "我個人認為……"], ["In some ways, yes, but…", "某些方面是，但……"], ["For example, …", "舉例來說……"], ["I agree with (partner) because…", "我同意夥伴，因為……"]],
      strategy: { en: "Give your opinion, a reason and a personal example. You can also respond to your partner: 'I agree with what she said…'.", zh: "給意見＋理由＋個人例子。也可以回應夥伴：I agree with what she said…，展現互動。" }
    }
  ]
};
PET.scale = {
  /* Official practice-test conversion points (Cambridge English, B1 Preliminary): raw score -> Cambridge English Scale */
  reading: [[0, 102], [13, 120], [23, 140], [29, 160], [32, 170]],
  writing: [[0, 102], [16, 120], [24, 140], [34, 160], [40, 170]],
  listening: [[0, 102], [11, 120], [18, 140], [23, 160], [25, 170]],
  speaking: [[0, 102], [12, 120], [18, 140], [27, 160], [30, 170]]
};
