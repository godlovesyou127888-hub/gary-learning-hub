/* Gary's Cambridge A1 Movers Mock Test 1 — Speaking (original prompts) + scoring notes. */
window.MV = window.MV || {};
MV.speaking = {
  intro: "In the real test the child speaks alone with one examiner for 5–7 minutes. First the examiner asks: 'What's your name? How old are you?'",
  introZh: "正式考試是孩子單獨和一位考官面對面，約 5–7 分鐘。一開始考官會問 What's your name? How old are you?。在家練習時，請家長或老師當考官，照下面的「考官台詞」念，孩子回答。",
  parts: [
    {
      id: "S1", title: "Part 1｜Find the differences（找不同）", seconds: 120, pictures: ["diffA", "diffB"],
      instrZh: "考官拿一張圖，孩子看另一張。考官先示範一個不同點，孩子要說出另外四個不同點。",
      strategy: {
        en: "Use the examiner's pattern: 'In my picture, …' Check the same things: people, hair, animals, the window, the shelf. Say short sentences with numbers, colours and places.",
        zh: "照考官的句型說：In my picture, … 依序檢查人、頭髮、動物、窗戶、書架。用短句說出數量、顏色、位置就好。家長小提醒：孩子說錯不用打斷，等他說完再一起看答案。"
      },
      examiner: [
        "Here are two pictures. My picture is different from your picture. Your picture is B.",
        "Look! In my picture the girl has got short hair. In your picture the girl has got long hair.",
        "Now you tell me about the differences. In my picture there are two books on the shelf. In your picture…",
        "In my picture the dog is under the table. In your picture…",
        "In my picture it's sunny. In your picture…",
        "In my picture the man is drinking tea. In your picture…"
      ],
      answers: [
        ["…there are four books.", "書架上有四本書（我的圖兩本）。"],
        ["…the dog is on the sofa.", "狗在沙發上（我的圖在桌子下）。"],
        ["…it's raining.", "在下雨（我的圖是晴天）。"],
        ["…the man is reading a newspaper.", "男人在看報紙（我的圖在喝茶）。"]
      ],
      language: [["In my picture there are four books.", "我的圖裡有四本書。"], ["The dog is on the sofa.", "狗在沙發上。"], ["It's raining.", "正在下雨。"], ["He's reading a newspaper.", "他在看報紙。"]]
    },
    {
      id: "S2", title: "Part 2｜Tell the story（看圖說故事）", seconds: 120, pictures: ["kite1", "kite2", "kite3", "kite4"],
      instrZh: "四張圖是一個故事，叫 Fred's kite。考官說第一張，孩子接著說第二、三、四張發生什麼事。",
      strategy: {
        en: "Say one or two sentences for each picture. Use 'Now…', 'Then…', 'In the end…'. You can use the present: 'Fred is sad', 'Dad is climbing'. Say how people feel: happy, sad, worried.",
        zh: "每張圖說一兩句就好，用 Now…、Then…、In the end… 串起來。用現在式就可以：Fred is sad、Dad is climbing。記得說出人物的感受：happy、sad、worried。"
      },
      examiner: [
        "These pictures tell a story. It's called 'Fred's kite'. Just look at the pictures first.",
        "Fred and his dad are going to the park. Fred has got a new kite. It's blue. Fred is very happy.",
        "Now you tell the story."
      ],
      prompts: ["Picture 2: What happens to the kite?", "Picture 3: Who is helping?", "Picture 4: How does Fred feel now?"],
      model: [
        ["Picture 2", "It's very windy. The kite is flying, but now it's in a tree. Fred is sad.", "風很大，風箏飛起來了，可是卡在樹上了。Fred 很難過。"],
        ["Picture 3", "A man from the park brings a ladder. Dad climbs the ladder and gets the kite.", "公園的工作人員拿來一把梯子，爸爸爬上梯子把風箏拿下來。"],
        ["Picture 4", "Fred is flying his kite again. He's happy. Dad has got an ice cream.", "Fred 又在放風箏了，他很開心。爸爸拿著冰淇淋。"]
      ],
      language: [["The kite is in the tree.", "風箏卡在樹上。"], ["He climbs the ladder.", "他爬上梯子。"], ["Fred is happy again.", "Fred 又開心了。"], ["Then… / In the end…", "然後… / 最後…"]]
    },
    {
      id: "S3", title: "Part 3｜Odd one out（找出不一樣的）", seconds: 90,
      instrZh: "每組四張圖，有一張和其他三張不一樣。孩子要指出是哪一張，並說出原因。第一組是考官示範。",
      strategy: {
        en: "Say what the other three have in common, then say why one is different: 'These are pets. A lion isn't a pet.' Any good reason is OK – there is more than one right answer.",
        zh: "先說另外三個的共同點，再說哪一個不一樣、為什麼：These are pets. A lion isn't a pet. 只要理由合理就對，答案不只一種。家長小提醒：鼓勵孩子用 because。"
      },
      sets: [
        { ex: true, pics: ["apple", "banana", "pear", "carrot"], odd: 3, model: "The carrot is different. It's a vegetable. The others are fruit.", modelZh: "紅蘿蔔不一樣，它是蔬菜，其他是水果。" },
        { pics: ["catIcon", "dogIcon", "rabbitIcon", "lion"], odd: 3, model: "The lion is different. It's a wild animal. The others are pets.", modelZh: "獅子不一樣，牠是野生動物，其他是寵物。" },
        { pics: ["bus", "car", "bikeIcon", "boatIcon"], odd: 3, model: "The boat is different. It goes on the water. The others go on the road.", modelZh: "船不一樣，它在水上，其他在馬路上跑。" },
        { pics: ["guitar", "football", "piano", "drum"], odd: 1, model: "The football is different. You can't play music with it. The others are instruments.", modelZh: "足球不一樣，它不能演奏音樂，其他是樂器。" }
      ],
      language: [["The … is different.", "…不一樣。"], ["The others are pets / fruit.", "其他的是寵物／水果。"], ["It goes on the water.", "它在水上。"], ["You can't play music with it.", "不能用它演奏音樂。"]]
    },
    {
      id: "S4", title: "Part 4｜Questions about you（回答個人問題）", seconds: 90,
      instrZh: "考官問孩子自己的生活：學校、週末、朋友、喜好。回答完整一點，加一個理由更好。",
      strategy: {
        en: "Give a short answer and then one more thing: 'I go to school by bus. It's yellow!' If you don't understand, say 'Sorry, can you say that again, please?' That's OK in the test.",
        zh: "先簡短回答，再多說一件事：I go to school by bus. It's yellow! 聽不懂可以說 Sorry, can you say that again, please?，考試時這樣說完全沒問題。"
      },
      questions: ["Now let's talk about your school. How do you go to school?", "Who do you sit next to in class?", "What's your favourite lesson? Why?", "What do you do after school?", "Tell me about your weekend."],
      model: [
        ["How do you go to school?", "I walk to school with my mum. It's near my house.", "我和媽媽走路上學，學校離我家很近。"],
        ["Who do you sit next to?", "I sit next to Amy. She's my best friend.", "我坐在 Amy 旁邊，她是我最好的朋友。"],
        ["What's your favourite lesson?", "English, because I like singing songs.", "英文，因為我喜歡唱歌。"],
        ["What do you do after school?", "I do my homework and then I play basketball.", "我寫功課，然後打籃球。"],
        ["Tell me about your weekend.", "On Saturday I go swimming. On Sunday I visit my grandma.", "星期六我去游泳，星期天去看奶奶。"]
      ],
      language: [["because…", "因為…"], ["and then…", "然後…"], ["Sorry, can you say that again, please?", "不好意思，可以再說一次嗎？"]]
    }
  ],
  criteria: [
    ["vg", "Vocabulary & Grammar 字彙與文法", "能用正確的字說出圖裡的東西，句子大致正確。", "5：幾乎都對、會用完整句子　3：大部分懂，常只說單字　1：只能說很少的字"],
    ["pr", "Pronunciation 發音", "說話清楚，考官聽得懂。", "5：清楚好懂　3：有些字不清楚但聽得懂　1：很難聽懂"],
    ["ia", "Interaction 互動", "聽懂問題並回應，需要時會請考官再說一次。", "5：馬上回應、會多說一點　3：需要一些提示　1：常常沒有回應"]
  ]
};
/* Shield estimate: Cambridge reports 1–5 shields per paper but publishes no raw-score table, so these bands are Gary's practice estimate. */
MV.shieldBands = [[0.9, 5], [0.75, 4], [0.55, 3], [0.35, 2], [0, 1]];
