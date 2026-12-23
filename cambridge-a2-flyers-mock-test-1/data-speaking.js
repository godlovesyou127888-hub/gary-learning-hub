/* Gary's Cambridge A2 Flyers Mock Test 1 — Speaking. All tasks and model answers are original. */
window.FLY = window.FLY || {};
FLY.speaking = {
  minutes: 9,
  intro: { en: "In the real test, a child talks to one examiner for 7–9 minutes. First the examiner asks: 'What's your name? What's your surname? How old are you?'", zh: "正式考試是孩子一個人和一位口試官對話，約 7–9 分鐘。開始時口試官會先問名字、姓氏和年齡。" },
  warmup: { audio: "S0", lines: ["Hello. What's your name?", "What's your surname?", "How old are you?"], model: ["My name's Amy.", "It's Chen. C-H-E-N.", "I'm ten (years old)."], modelZh: ["我叫 Amy。", "我姓 Chen，拼法 C-H-E-N。", "我十歲。"] },
  parts: [
    {
      id: "S1", title: "Part 1｜Find the differences（找不同）",
      instr: "The examiner has one picture and you have another. They are nearly the same, but some things are different. The examiner says something about their picture. You say how your picture is different.",
      instrZh: "口試官和你各有一張很像的圖，但有些地方不一樣。口試官說他的圖怎麼樣，你要說「你的圖」哪裡不同。共 4 題。",
      strategy: { en: "Answer with a full sentence: 'In my picture, …'. Use the same pattern as the examiner and change only the different part.", zh: "用完整句回答：In my picture, …。照著口試官的句型說，只改掉不同的地方。" },
      examinerPic: { rain: false, clock: 3, sofa: "#3d7fd8", pet: "cat", books: 2, girlHair: "long", girlProp: "book" },
      yourPic: { rain: true, clock: 5, sofa: "#e5483f", pet: "dog", books: 4, girlHair: "long", girlProp: "book" },
      audio: "S1",
      example: { examiner: "In my picture, it's sunny.", you: "In my picture, it's raining." },
      items: [
        { n: 1, examiner: "In my picture, the clock says three o'clock.", model: "In my picture, it says five o'clock.", modelZh: "我的圖裡是五點。" },
        { n: 2, examiner: "In my picture, there's a cat on the sofa.", model: "In my picture, there's a dog on the sofa.", modelZh: "我的圖裡沙發上是一隻狗。" },
        { n: 3, examiner: "In my picture, there are two books on the table.", model: "In my picture, there are four books on the table.", modelZh: "我的圖裡桌上有四本書。" },
        { n: 4, examiner: "In my picture, the sofa is blue.", model: "In my picture, the sofa is red.", modelZh: "我的圖裡沙發是紅色的。" }
      ],
      tips: ["是 there is 還是 there are，要看後面的東西是一個還是很多個。", "說不出某個字時，可以描述它：It's an animal. It says 'woof'.", "可以指著圖說，但還是要說英文句子。"]
    },
    {
      id: "S2", title: "Part 2｜Information exchange（資訊問答）",
      instr: "The examiner asks you five questions about Harry's new pet. Use your card to answer. Then ask the examiner five questions about Grace's new pet.",
      instrZh: "先用你的卡片回答口試官 5 個關於 Harry 寵物的問題（簡短回答就可以），再看提示問口試官 5 個關於 Grace 寵物的問題。",
      strategy: { en: "When you answer, short answers are fine ('A rabbit.' 'It's white and brown.'). When you ask, make real questions with question words: What…? How old…? What colour…?", zh: "回答時簡短就好（A rabbit. It's white and brown.）。發問時要說完整問句，用 What…? How old…? What colour…? 開頭。" },
      yourCard: { title: "Harry's new pet", rows: [["What?", "a rabbit 🐇"], ["Name?", "Snowy"], ["How old?", "two months"], ["What colour?", "white and brown"], ["Eats?", "carrots"]] },
      askCard: { title: "Grace's new pet", rows: [["What / pet?", "What is Grace's pet?", "It's a parrot."], ["Name?", "What is its name?", "Its name is Rio."], ["How old?", "How old is it?", "It's five years old."], ["What colour?", "What colour is it?", "It's green and red."], ["Eats?", "What does it eat?", "It eats fruit."]] },
      audioAnswer: "S2a",
      answerQs: [["What is Harry's new pet?", "It's a rabbit."], ["What is its name?", "Snowy."], ["How old is it?", "It's two months old."], ["What colour is it?", "It's white and brown."], ["What does it eat?", "It eats carrots."]],
      audioAsk: "S2b",
      tips: ["問「牠吃什麼」要說 What does it eat?，不是 What it eats?", "名字聽不懂可以問：Can you spell that, please?", "問完要聽口試官的答案，點點頭或說 Thank you。"]
    },
    {
      id: "S3", title: "Part 3｜Tell the story（看圖說故事）",
      instr: "These pictures tell a story. It's called 'Ben's hat'. The examiner tells you about the first picture. Then you tell the story of the other three pictures.",
      instrZh: "四張圖是一個故事，叫「Ben 的帽子」。口試官先說第一張圖，接下來三張由你來說。",
      strategy: { en: "For each picture, say who is there, what is happening, and how people feel. You can use the present ('The wind blows…') or the past ('The wind blew…') – just don't change in the middle.", zh: "每張圖說三件事：有誰、發生什麼事、心情如何。可以用現在式或過去式，但說到一半不要換。" },
      audio: "S3",
      examinerStart: "Ben and his mum are at the beach with their dog, Spot. It's a hot, sunny day, and Ben is wearing his new yellow hat. Now you tell the story.",
      models: [
        { pic: 2, en: "Then it's very windy. The wind blows Ben's hat into the sea. Ben and his mum are sad.", zh: "然後風很大，把 Ben 的帽子吹進海裡。Ben 和媽媽很難過。" },
        { pic: 3, en: "Spot jumps into the water and swims to the hat. He brings it back in his mouth.", zh: "Spot 跳進水裡游向帽子，用嘴把帽子叼回來。" },
        { pic: 4, en: "Ben is very happy. He puts his hat on again and gives Spot a sausage. Good dog!", zh: "Ben 非常開心，重新戴上帽子，還給 Spot 一根香腸。好狗狗！" }
      ],
      tips: ["每張圖至少說兩句。", "用 Then、Next、In the end 把圖連起來。", "說出心情：happy、sad、worried、surprised。"]
    },
    {
      id: "S4", title: "Part 4｜Personal questions（個人問答）",
      instr: "Now let's talk about your school.",
      instrZh: "口試官會問你一些關於學校和生活的問題。回答時多說一點，最好加上理由。",
      strategy: { en: "Give more than one word. Add a reason with 'because' or an extra detail with 'and'. If you don't understand, say 'Sorry, can you say that again, please?'", zh: "不要只說一個字，用 because 加理由，或用 and 多說一個細節。聽不懂就說：Sorry, can you say that again, please?" },
      audio: "S4",
      items: [
        { q: "What's your favourite subject at school?", model: "My favourite subject is art, because I love drawing animals.", modelZh: "我最喜歡美術，因為我很喜歡畫動物。" },
        { q: "What do you do at break time?", model: "I usually play basketball with my friends in the playground.", modelZh: "我通常和朋友在操場打籃球。" },
        { q: "How do you get to school?", model: "I walk to school with my brother. It takes ten minutes.", modelZh: "我和哥哥走路上學，要十分鐘。" },
        { q: "Tell me about your best friend.", model: "My best friend is Leo. He's funny and he's good at maths. We sit next to each other.", modelZh: "我最好的朋友是 Leo，他很好笑、數學很好，我們坐在隔壁。" }
      ],
      tips: ["Tell me about… 是要你多說幾句（2–3 句）。", "可以先說 Well, … 讓自己有時間想。"]
    }
  ],
  criteria: [
    ["vocab", "Vocabulary & grammar 字彙與文法", "Did the child use the right words and make full sentences (In my picture, there's…)?", "有沒有用對字、說出完整句子？"],
    ["pron", "Pronunciation 發音", "Was the child easy to understand? Were word endings clear (books, played)?", "聽得懂嗎？字尾（books、played）清楚嗎？"],
    ["inter", "Interaction 互動", "Did the child understand the questions, answer quickly, ask questions in Part 2 and say more in Part 4?", "聽得懂問題嗎？有沒有很快回答、在 Part 2 主動發問、在 Part 4 多說一點？"]
  ],
  bands: [
    [5, "非常好：幾乎都說對，說得多又流利", "Excellent"],
    [4, "很好：大部分說對，偶爾小錯", "Very good"],
    [3, "不錯：能回答，但常只說幾個字", "Good"],
    [2, "還要練習：常需要提示或用中文", "Needs practice"],
    [1, "剛起步：只能說一兩個字", "Beginning"]
  ]
};
