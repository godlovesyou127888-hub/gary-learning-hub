/* Gary's Cambridge A1 Movers Mock Test 1 — Reading & Writing (original texts). */
window.MV = window.MV || {};
MV.rw = {
  minutes: 30,
  parts: [
    {
      id: "R1", title: "Part 1｜Look and read. Choose the correct words（看圖讀定義寫單字）", kind: "words",
      instr: "Look and read. Choose the correct words and write them on the lines. There is one example.",
      instrZh: "讀每一句說明，從八個字裡選出正確的那一個，抄在線上。有兩個字不會用到。",
      strategy: {
        en: "Read the whole sentence, then look for the key word: 'hospital', 'teeth', 'ship'. Copy the word carefully – every letter counts. Cross out each word when you use it.",
        zh: "整句讀完，再找關鍵字：hospital、teeth、ship。抄單字要一個字母一個字母對，拼錯就不給分。用過的字劃掉，剩下的選項會越來越少。家長小提醒：讓孩子把用過的字打勾，養成習慣。"
      },
      words: [["a clown", "clown"], ["a cook", "cook"], ["a dentist", "dentist"], ["a doctor", "doctor"], ["a driver", "driver"], ["a farmer", "farmer"], ["a nurse", "nurse"], ["a pirate", "pirate"]],
      example: { text: "This person makes people laugh at the circus.", a: "a clown" },
      items: [
        { n: 1, text: "This person works in a hospital and helps the doctors.", a: "a nurse", accept: ["a nurse", "nurse"],
          en: "A nurse works in a hospital and helps doctors. It isn't 'a doctor', because this person helps the doctors.",
          zh: "在醫院工作、幫忙醫生的人是 nurse（護理師）。不是 doctor，因為題目說「幫忙醫生」。",
          tip: { en: "Two words can be close. Read every word in the sentence before you choose.", zh: "兩個字意思很近時，每個字都要讀完再選。" } },
        { n: 2, text: "You visit this person when your teeth hurt.", a: "a dentist", accept: ["a dentist", "dentist"],
          en: "When your teeth hurt, you go to a dentist.",
          zh: "牙齒痛的時候要看 dentist（牙醫）。",
          tip: { en: "'teeth' → dentist. Make a list of jobs and the words that go with them.", zh: "teeth 就想到 dentist。可以做一張「職業＋相關字」的小卡。" } },
        { n: 3, text: "In stories, this person sails on a ship and looks for gold.", a: "a pirate", accept: ["a pirate", "pirate"],
          en: "A pirate sails on a ship and looks for gold in stories.",
          zh: "故事裡坐船、找金子的人是 pirate（海盜）。",
          tip: { en: "Key words: 'ship' and 'gold'. They tell you it's a pirate.", zh: "關鍵字是 ship 和 gold，就知道是海盜。" } },
        { n: 4, text: "This person makes food for people in a restaurant.", a: "a cook", accept: ["a cook", "cook"],
          en: "A cook makes food in a restaurant.",
          zh: "在餐廳做菜的人是 cook（廚師）。注意 cook 也可以當動詞「煮」。",
          tip: { en: "Write the word exactly as it is in the box: 'a cook', not 'a chef'.", zh: "要寫框裡的字：a cook，不要自己換成 chef。" } },
        { n: 5, text: "This person has cows, sheep and chickens and grows vegetables.", a: "a farmer", accept: ["a farmer", "farmer"],
          en: "A farmer has animals like cows, sheep and chickens and grows vegetables.",
          zh: "養牛、羊、雞又種菜的人是 farmer（農夫）。",
          tip: { en: "The words you don't use are 'a doctor' and 'a driver'. Two words are always left.", zh: "沒用到的是 a doctor 和 a driver。這部分永遠會剩兩個字。" } }
      ]
    },
    {
      id: "R2", title: "Part 2｜Read the text and choose the best answer（對話選答）", kind: "dialogue",
      instr: "Read the text and choose the best answer. There is one example.",
      instrZh: "Sally 和 Jim 在聊天。讀 Jim 說的話，選出 Sally 最好的回答（A、B 或 C）。",
      strategy: {
        en: "Look at the first word of the question: Who? → a person. How often? → every day, every summer. Where? → a place. Then read all three answers and say them out loud with the question.",
        zh: "先看問句的第一個字：Who 要回答人，How often 要回答頻率，Where 要回答地點。三個答案都讀一遍，配上問句小聲唸唸看，聽起來最自然的就是答案。家長小提醒：可以和孩子分角色唸這段對話。"
      },
      intro: "Sally is talking to her friend Jim about her picture.",
      example: { q: "Jim: What are you doing, Sally?", opts: ["I'm drawing a picture.", "Yes, I am.", "It's on the table."], a: "A" },
      items: [
        { n: 1, q: "Jim: Can I see it?", opts: ["No, it isn't.", "Yes, of course.", "I can't swim."], a: "B",
          en: "'Can I…?' asks for permission. 'Yes, of course' is a polite yes.",
          zh: "Can I…? 是在問「可以嗎」，最好的回答是 Yes, of course.（當然可以）。",
          tip: { en: "A 'Can…?' question needs 'can' or 'of course' in the answer, not 'is'.", zh: "Can 開頭的問句，回答用 can 或 of course，不用 is。" } },
        { n: 2, q: "Jim: Who is that in your picture?", opts: ["They're my pencils.", "It's next to the window.", "It's my grandmother."], a: "C",
          en: "'Who' asks about a person. 'It's my grandmother' tells us the person.",
          zh: "Who 問的是「人」，所以選 It's my grandmother.。",
          tip: { en: "Who → person. Where → place. What → thing.", zh: "Who 答人、Where 答地點、What 答東西。" } },
        { n: 3, q: "Jim: Does she live with you?", opts: ["No, she lives near the sea.", "Yes, I do.", "She's seventy."], a: "A",
          en: "The question is about 'she', so the answer must be about her: 'she lives near the sea'. 'Yes, I do' is about 'I'.",
          zh: "問的是 she（她），回答也要說她：No, she lives near the sea.。Yes, I do 的主詞不對。",
          tip: { en: "Does she…? → Yes, she does / No, she doesn't. Check the person.", zh: "Does she…? 的回答要用 she，主詞要一致。" } },
        { n: 4, q: "Jim: How often do you visit her?", opts: ["By car.", "Every summer.", "At the beach."], a: "B",
          en: "'How often' asks how many times. 'Every summer' answers it. 'By car' answers 'How do you go?'",
          zh: "How often 問「多常」，答 Every summer（每年夏天）。By car 是回答「怎麼去」。",
          tip: { en: "How often → always, every week, every summer, twice a year.", zh: "How often 的答案：always、every week、every summer、twice a year。" } },
        { n: 5, q: "Jim: What do you do there?", opts: ["Last week.", "She's very kind.", "We go fishing and play on the beach."], a: "C",
          en: "'What do you do' asks about activities. 'We go fishing and play on the beach' tells us what they do.",
          zh: "What do you do there? 問在那裡「做什麼」，答 We go fishing and play on the beach.。",
          tip: { en: "'What do you do?' needs action words: go, play, swim, read.", zh: "What do you do 要回答動作：go、play、swim、read。" } },
        { n: 6, q: "Jim: That sounds fun! Can I come with you next time?", opts: ["Yes, that's a great idea!", "No, thank you.", "I came yesterday."], a: "A",
          en: "Jim wants to come. 'Yes, that's a great idea!' is a friendly answer. 'No, thank you' is for an offer, not for this question.",
          zh: "Jim 想一起去，最好的回答是 Yes, that's a great idea!。No, thank you 是拒絕別人「給你東西」時用的。",
          tip: { en: "Choose the answer that a friend would really say. It must make sense in the conversation.", zh: "選真的朋友會說的話，放進對話裡要通順。" } }
      ]
    },
    {
      id: "R3", title: "Part 3｜Read the story. Choose a word from the box（故事選字填空＋選標題）", kind: "story",
      instr: "Read the story. Choose a word from the box. Write the correct word next to numbers 1–5. Then choose the best name for the story.",
      instrZh: "讀故事，從框裡選字填入 1–5 的空格（有三個字不會用到）。第 6 題選出最好的故事標題。",
      strategy: {
        en: "Look at the words before and after the gap. After 'some' you need a word like 'sandwiches' or 'milk'. After 'a little' you need a thing or an animal. Read the story again with your words in it.",
        zh: "看空格前後的字：some 後面接 sandwiches、milk 這類字；a little 後面接一個東西或動物。填完再把整篇唸一次，檢查通不通順。標題要說「整個故事」，不是只說其中一段。"
      },
      bank: [["park", "park"], ["sandwiches", "sandwiches"], ["grass", "grass"], ["kitten", "kitten"], ["milk", "milk"], ["road", "road"], ["clouds", "clouds"], ["hat", "hat"], ["money", "money"]],
      exampleWord: "park",
      text: [
        "Last Saturday, Bill and his sister Anna went to the ", { ex: "park" }, " with their dad. It was a sunny day and the sky was blue. They took a ball and some ", { n: 1 }, " for lunch.",
        "\n\nAfter lunch, Anna heard a small noise in the long ", { n: 2 }, ". 'Meow!' She looked and saw a little grey ", { n: 3 }, ". It was very hungry and thirsty. Bill gave it some ", { n: 4 }, " from their bottle.",
        "\n\nThe kitten had a collar with an address on it: 12 Green Street. 'That's the house across the ", { n: 5 }, ',\' said Dad. They carried the kitten to the house and an old woman opened the door. \'Smoky! There you are!\' she said. She was very happy. She gave the children some chocolate cake and said, \'Come and play with Smoky again!\''
      ],
      items: [
        { n: 1, a: "sandwiches", accept: ["sandwiches"],
          en: "They took a ball and some sandwiches for lunch. 'Some' + a food word, and 'for lunch' tells us it's food.",
          zh: "They took … some sandwiches for lunch. some 後面接食物，for lunch 也告訴你是吃的。",
          tip: { en: "Copy the word from the box exactly – 'sandwiches' with -es.", zh: "照框裡的字抄，sandwiches 結尾是 -es。" } },
        { n: 2, a: "grass", accept: ["grass"],
          en: "Anna heard a noise in the long grass. Grass can be long, and a small animal can hide in it.",
          zh: "in the long grass，長長的草裡傳來聲音。草可以是 long，小動物可以躲在裡面。",
          tip: { en: "'Long' can go with grass, hair or a road. Choose the one that makes sense.", zh: "long 可以修飾 grass、hair、road，選意思通的那個。" } },
        { n: 3, a: "kitten", accept: ["kitten"],
          en: "'Meow!' is the sound a cat makes. A kitten is a baby cat.",
          zh: "Meow! 是貓叫聲，kitten 是小貓。",
          tip: { en: "Sounds help: 'Meow' – cat, 'Woof' – dog, 'Quack' – duck.", zh: "叫聲是線索：Meow 貓、Woof 狗、Quack 鴨。" } },
        { n: 4, a: "milk", accept: ["milk"],
          en: "The kitten was thirsty, so Bill gave it some milk from their bottle.",
          zh: "小貓口渴（thirsty），所以 Bill 從瓶子倒牛奶給牠喝。",
          tip: { en: "'Thirsty' and 'bottle' both point to a drink.", zh: "thirsty 和 bottle 都指向「喝的東西」。" } },
        { n: 5, a: "road", accept: ["road"],
          en: "The house was across the road – on the other side of the road.",
          zh: "across the road 是「馬路對面」。",
          tip: { en: "Learn 'across the road', 'next to the house', 'in front of the shop' as whole phrases.", zh: "把 across the road 這種片語整組背起來。" } },
        { n: 6, q: "Now choose the best name for the story. Tick one box.", opts: ["Bill's new pet", "Smoky goes home", "Dad's favourite park"], a: "B", title: true,
          en: "The story is about a lost kitten called Smoky who goes back to his home. Bill doesn't keep the kitten, so A is wrong. The park is only the beginning, so C is wrong.",
          zh: "故事講走失的小貓 Smoky 回到主人家，所以是 B。Bill 沒有把貓留下來養，A 不對；公園只是開頭，C 不對。",
          tip: { en: "The best name is about the whole story, especially the end.", zh: "好標題要說整個故事，特別是結局。" } }
      ]
    },
    {
      id: "R4", title: "Part 4｜Read the text. Choose the right words（知識短文三選一）", kind: "cloze",
      instr: "Read the text. Choose the right words and write them on the lines.",
      instrZh: "讀一篇介紹袋鼠的短文，每個空格從三個字裡選出正確的一個。",
      strategy: {
        en: "This part tests small grammar words. Read the whole sentence. Ask: is it one or many? Is it about a boy, a girl or an animal? Is it 'bigger' (two things) or 'biggest' (all things)?",
        zh: "這部分考文法小字。整句讀完再問自己：是一個還是很多個？說的是男生、女生還是動物？比較兩個東西用 -er，所有東西裡最…用 -est。"
      },
      title: "Kangaroos",
      text: [
        "Kangaroos live in Australia. They ", { ex: "are" }, " brown or grey, and they have long tails and very strong back legs, ", { n: 1 }, " they can jump a long way. A mother kangaroo carries ", { n: 2 }, " baby in a pocket on the front of her body. A baby kangaroo is called a 'joey'. When it is born, it is ", { n: 3 }, " than your little finger! Joeys stay in the pocket for about six months.\n\nKangaroos eat grass and leaves. They don't ", { n: 4 }, " to drink much water. In the afternoon, when it is very hot, kangaroos sleep ", { n: 5 }, " the trees, and in the evening they wake up and look for food."
      ],
      example: { opts: ["are", "is", "be"], a: "A" },
      items: [
        { n: 1, opts: ["but", "so", "because"], a: "B",
          en: "Strong legs → they can jump far. The second idea is the result, so we use 'so'.",
          zh: "腿很強壯 → 所以能跳很遠。後面是「結果」，用 so。",
          tip: { en: "so = result (that's why). because = reason. but = something different.", zh: "so 接結果、because 接原因、but 接相反的事。" } },
        { n: 2, opts: ["her", "its", "their"], a: "A",
          en: "The mother kangaroo is a 'she' ('her body'), so it is 'her baby'.",
          zh: "袋鼠媽媽是「她」（後面也說 her body），所以是 her baby。",
          tip: { en: "Look for clues later in the sentence: 'her body' tells you the answer.", zh: "句子後面的 her body 就是線索。" } },
        { n: 3, opts: ["small", "smallest", "smaller"], a: "C",
          en: "There is 'than' after the gap, so we need 'smaller'.",
          zh: "空格後面有 than，比較兩樣東西要用 smaller。",
          tip: { en: "'than' → -er word (smaller, bigger, faster).", zh: "看到 than 就用 -er：smaller、bigger、faster。" } },
        { n: 4, opts: ["need", "needs", "needing"], a: "A",
          en: "After 'don't' we use the base verb: 'They don't need'.",
          zh: "don't 後面接原形動詞：They don't need。",
          tip: { en: "don't / doesn't / can → verb with no -s or -ing.", zh: "don't、doesn't、can 後面的動詞不加 -s 也不加 -ing。" } },
        { n: 5, opts: ["under", "between", "on"], a: "A",
          en: "When it is hot, kangaroos sleep under the trees, in the shade. They don't sleep on the trees.",
          zh: "天氣熱的時候，袋鼠在樹下（under the trees）的陰涼處睡覺。袋鼠不會爬到樹上睡。",
          tip: { en: "Think about what is true in real life. Kangaroos can't climb trees!", zh: "想想真實生活，袋鼠不會爬樹喔！" } }
      ]
    },
    {
      id: "R5", title: "Part 5｜Look at the pictures and read the story（看圖讀故事完成句子）", kind: "complete",
      instr: "Look at the pictures and read the story. Write some words to complete the sentences about the story. You can use 1, 2 or 3 words.",
      instrZh: "看三張圖、讀故事，用 1 到 3 個英文字完成句子。答案的字都可以在故事裡找到。",
      strategy: {
        en: "Find the part of the story that matches the sentence, then copy the words. Use 1, 2 or 3 words only – never more. Check the spelling against the story.",
        zh: "先在故事裡找到和句子對應的地方，再把字抄過來。只能寫 1 到 3 個字，不能更多。寫完對照故事檢查拼字。家長小提醒：讓孩子用手指在故事裡找出答案的位置。"
      },
      pictures: ["story1", "story2", "story3"],
      story: [
        "It was Daisy's birthday and she was eight. In the morning, Daisy and her brother Tom helped Mum make a chocolate cake in the kitchen. 'Let's have a picnic by the lake,' said Mum.",
        "At the lake, they sat on a big red blanket under a tree. Tom put the cake on the blanket. Then a big brown dog ran out of the trees. It jumped on the blanket and ate the cake! Daisy started to cry.",
        "A girl ran to them. 'I'm sorry! That's my dog, Rocky,' she said. Her name was Grace. She went to the café and came back with ice creams for everyone. Then Daisy and Grace played with Rocky all afternoon. 'This is my best birthday!' said Daisy."
      ],
      example: { text: "Daisy was ___ years old.", a: "eight" },
      items: [
        { n: 1, pic: 1, text: "Daisy and Tom made a ___ with Mum.", a: "chocolate cake", accept: ["chocolate cake", "cake", "birthday cake"],
          en: "The story says they helped Mum make a chocolate cake.",
          zh: "故事說他們幫媽媽做 chocolate cake（巧克力蛋糕）。寫 cake 也可以。",
          tip: { en: "After 'a' you need a thing: 'a chocolate cake'.", zh: "a 後面接一個東西：a chocolate cake。" } },
        { n: 2, pic: 1, text: "Mum wanted to have a picnic ___.", a: "by the lake", accept: ["by the lake", "at the lake", "near the lake", "next to the lake"],
          en: "Mum said, 'Let's have a picnic by the lake.'",
          zh: "媽媽說 Let's have a picnic by the lake.，答案是 by the lake（三個字）。",
          tip: { en: "Count the words: 'by the lake' is three words. That's OK.", zh: "數一下：by the lake 剛好三個字，可以。" } },
        { n: 3, pic: 2, text: "They sat on a big red blanket under ___.", a: "a tree", accept: ["a tree", "the tree", "a big tree"],
          en: "They sat on a big red blanket under a tree.",
          zh: "他們坐在樹下的紅色大野餐墊上，答案 a tree。",
          tip: { en: "Don't forget small words like 'a' or 'the'.", zh: "別忘了 a、the 這種小字。" } },
        { n: 4, pic: 2, text: "The big brown dog jumped on the blanket and ate ___.", a: "the cake", accept: ["the cake", "the chocolate cake", "the birthday cake", "daisy's cake"],
          en: "The dog jumped on the blanket and ate the cake.",
          zh: "狗跳上野餐墊，把蛋糕吃掉了：the cake。",
          tip: { en: "Use 'the' because we already know which cake.", zh: "已經知道是哪個蛋糕，所以用 the。" } },
        { n: 5, pic: 2, text: "When the dog ate the cake, Daisy ___.", a: "started to cry", accept: ["started to cry", "cried", "started crying", "was sad", "was very sad"],
          en: "The story says 'Daisy started to cry'. 'Cried' is also correct.",
          zh: "故事寫 Daisy started to cry.（開始哭），寫 cried 也對。",
          tip: { en: "The sentence needs a verb here. Use the past: cried, started.", zh: "這裡需要動詞，而且要用過去式：cried、started。" } },
        { n: 6, pic: 3, text: "The dog's name was ___.", a: "Rocky", accept: ["rocky"],
          en: "Grace said, 'That's my dog, Rocky.'",
          zh: "Grace 說 That's my dog, Rocky.，狗叫 Rocky。",
          tip: { en: "Names start with a capital letter: Rocky.", zh: "名字開頭要大寫：Rocky。" } },
        { n: 7, pic: 3, text: "Daisy and Grace played with Rocky ___.", a: "all afternoon", accept: ["all afternoon", "in the afternoon", "all the afternoon"],
          en: "They played with Rocky all afternoon.",
          zh: "她們和 Rocky 玩了一整個下午：all afternoon。",
          tip: { en: "Time words at the end of a sentence are often the answer: all afternoon, every day.", zh: "句尾的時間詞常是答案：all afternoon、every day。" } }
      ]
    },
    {
      id: "R6", title: "Part 6｜Look and read and write（看圖寫句子）", kind: "picture", picture: "kitchen",
      instr: "Look and read and write.",
      instrZh: "看廚房的圖：完成句子、回答問題，最後自己寫兩個關於這張圖的句子。",
      strategy: {
        en: "Look carefully at the picture. Answers must be true for THIS picture. For your own sentences, use 'There is / There are…' or 'The man is …ing'. Short, correct sentences get full marks.",
        zh: "仔細看圖，答案要符合「這張圖」。自己寫句子時可以用 There is / There are… 或 The man is …ing。短而正確的句子就能拿滿分。家長小提醒：先讓孩子口頭說出三件圖裡發生的事，再挑兩句寫下來。"
      },
      examples: [["Complete the sentence.", "The window is ___ the table.", "behind"], ["Answer the question.", "Who is drinking milk?", "the girl"]],
      items: [
        { n: 1, type: "Complete the sentence.", text: "The cat is sleeping on the ___.", a: "chair", accept: ["chair", "chair."],
          en: "The grey cat is sleeping on the chair on the left.",
          zh: "灰貓在左邊的椅子上睡覺：chair。",
          tip: { en: "Look for the cat in the picture first, then name what it's on.", zh: "先在圖上找到貓，再說牠在什麼上面。" } },
        { n: 2, type: "Complete the sentence.", text: "There are ___ apples in the bowl.", a: "three", accept: ["three", "3"],
          en: "There are three apples in the bowl on the table.",
          zh: "碗裡有三顆蘋果：three（寫 3 也可以）。",
          tip: { en: "Count twice! Numbers can be words (three) or figures (3).", zh: "數兩次！數字寫英文字或阿拉伯數字都可以。" } },
        { n: 3, type: "Answer the question.", text: "What is the boy doing?", a: "painting a picture", keys: [["paint"]],
          en: "The boy is painting a picture. 'He's painting' or 'painting a picture' are both correct.",
          zh: "男孩在畫畫：(He's) painting (a picture)。只寫 painting 也算對。",
          tip: { en: "To answer 'What is … doing?', use an -ing word.", zh: "回答 What is … doing? 要用 -ing。" } },
        { n: 4, type: "Answer the question.", text: "What's the weather like?", a: "It's raining", keys: [["rain", "wet"]],
          en: "Through the window you can see rain. 'It's raining' or 'It's rainy' is correct.",
          zh: "從窗戶可以看到下雨：It's raining 或 It's rainy 都對。",
          tip: { en: "Weather words: sunny, rainy, windy, cloudy, cold, hot.", zh: "天氣字：sunny、rainy、windy、cloudy、cold、hot。" } },
        { n: 5, type: "Now write two sentences about the picture.", text: "Sentence 1", free: true, model: "The man is washing a plate.", modelZh: "男人正在洗盤子。",
          en: "Any true sentence about the picture is correct, for example 'The man is washing a plate.' or 'The girl is drinking milk.'",
          zh: "只要是符合圖片、文法正確的句子都對，例如 The man is washing a plate.、The girl is drinking milk.。",
          tip: { en: "Use a full sentence with a verb: 'The girl is drinking.' Not just 'girl milk'.", zh: "要寫完整、有動詞的句子：The girl is drinking. 不能只寫 girl milk。" } },
        { n: 6, type: "Now write two sentences about the picture.", text: "Sentence 2", free: true, model: "There is a cup on the table.", modelZh: "桌上有一個杯子。",
          en: "Write something different from Sentence 1, for example 'There is a cup on the table.' or 'The boy has got orange hair.'",
          zh: "寫一件和第一句不同的事，例如 There is a cup on the table.、The boy has got orange hair.。",
          tip: { en: "Easy patterns: There is…, There are…, The … is …ing, The … has got…", zh: "好用句型：There is…、There are…、The … is …ing、The … has got…" } }
      ]
    }
  ]
};
