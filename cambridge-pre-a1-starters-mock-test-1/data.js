/* Gary Learning Hub · Cambridge Pre A1 Starters Mock Test 1 — all content is original (Coach Gary). */
window.STARTERS = {
  shields: {
    listening: [[18, 5], [15, 4], [12, 3], [8, 2], [0, 1]],
    rw: [[23, 5], [19, 4], [15, 3], [10, 2], [0, 1]]
  },

  /* =============================== LISTENING =============================== */
  listening: {
    minutes: 20,
    parts: [
      {
        id: "L1", type: "lines", audio: "L1", title: "Part 1｜Listen and draw lines（聽一聽，連連看）",
        instr: "Listen and look. There is one example.",
        instrZh: "看大圖、聽對話，把名字和圖裡正確的人連起來。名字有 7 個，其中一個是例題，還有一個用不到。",
        strategy: {
          en: "Before you listen, look at every person. What are they doing? What are they wearing? The name comes first, then the clue.",
          zh: "小朋友：先看每個人在做什麼、穿什麼顏色。聽到名字以後，再仔細聽後面那句「他在做什麼」，才連線。",
          parent: "家長：錄音常先說一個人「不是」誰（例如拿氣球的女孩不是 Lucy），要等到最後確定再連。平常可以和孩子玩「指一指：穿黃衣服的人在哪裡？」"
        },
        names: ["Ben", "Anna", "Tom", "Lucy", "Dan", "May", "Sue"],
        example: { name: "Ben", person: "ben" },
        people: { ben: "踢球的男孩 boy with a ball", anna: "放風箏的女孩 girl with a kite", tom: "樹下看書、戴眼鏡的男人 man reading", lucy: "長椅上吃冰淇淋的女孩 girl with an ice cream", girl: "拿氣球的女孩 girl with a balloon", dan: "騎腳踏車的男孩 boy on a bike", may: "牽狗的女人 woman with a dog" },
        script: [
          ["N", "Part 1. Look at the picture. Listen and look. There is one example."],
          ["W", "Look at the park, Katy! Can you see the boy with the ball?"],
          ["G", "Yes, I can. He's kicking it. What's his name?"],
          ["W", "His name's Ben."],
          ["N", "Can you see the line? This is an example. Now you listen and draw lines."],
          ["G", "Who's that girl? She's got a kite."],
          ["W", "The girl in the yellow T-shirt? That's Anna. She loves flying her kite."],
          ["P", ""],
          ["G", "And look at the man under the tree. He's reading a book."],
          ["W", "Oh, that's Tom. He's got glasses. He reads in the park every day."],
          ["P", ""],
          ["G", "There are two girls on the bench. Is the girl with the balloon Lucy?"],
          ["W", "No, she isn't. Lucy's the girl with the ice cream. She likes chocolate ice cream."],
          ["P", ""],
          ["G", "Who's the boy on the bike?"],
          ["W", "That's Dan. He's riding his new bike. It's red."],
          ["P", ""],
          ["G", "And who's that woman? She's got a dog."],
          ["W", "That's May. Her dog is very big!"],
          ["P", ""]
        ],
        items: [
          { n: 1, name: "Anna", a: "anna", en: "The girl with the kite wears a yellow T-shirt: \"That's Anna. She loves flying her kite.\"", zh: "女孩拿著風箏、穿黃色 T 恤：「That's Anna. She loves flying her kite.（那是 Anna，她很愛放風箏。）」所以 Anna 連到放風箏的女孩。", tip: { en: "Listen for the action word: flying a kite.", zh: "抓動作字：flying her kite（放風箏）。" } },
          { n: 2, name: "Tom", a: "tom", en: "\"Look at the man under the tree. He's reading a book… That's Tom. He's got glasses.\"", zh: "「樹下的男人在看書……那是 Tom，他戴眼鏡。」under the tree（在樹下）、reading a book（看書）、glasses（眼鏡）三個線索都指向他。", tip: { en: "Place words help you find people fast: under the tree, on the bench.", zh: "位置字幫你很快找到人：under the tree（樹下）、on the bench（長椅上）。" } },
          { n: 3, name: "Lucy", a: "lucy", en: "The girl with the balloon is NOT Lucy. \"Lucy's the girl with the ice cream.\"", zh: "陷阱題！女孩先問拿氣球的是不是 Lucy，媽媽說「No, she isn't.（不是）」，Lucy 是吃冰淇淋的女孩。", tip: { en: "Wait! \"No, she isn't\" changes the answer. Listen to the end.", zh: "聽到 No, she isn't（不是她）要馬上換人，聽完整句再連線。" } },
          { n: 4, name: "Dan", a: "dan", en: "\"Who's the boy on the bike? That's Dan. He's riding his new bike.\"", zh: "「騎腳踏車的男孩是誰？那是 Dan，他在騎他的新腳踏車。」", tip: { en: "on the bike = riding a bike.", zh: "on the bike 和 riding a bike 都是「騎腳踏車」。" } },
          { n: 5, name: "May", a: "may", en: "\"Who's that woman? She's got a dog. That's May.\"", zh: "「那個女人是誰？她牽著一隻狗。那是 May。」Sue 這個名字沒有用到。", tip: { en: "One name is extra. Don't use every name!", zh: "名字會多一個（這題是 Sue），不用每個名字都連。" } }
        ]
      },
      {
        id: "L2", type: "write", audio: "L2", title: "Part 2｜Listen and write（聽一聽，寫名字或數字）",
        instr: "Read the question. Listen and write a name or a number. There is one example.",
        instrZh: "先讀題目，再聽對話，寫下名字或數字。名字會一個字母一個字母拼出來，要拼對喔！",
        strategy: {
          en: "Numbers: you can write 8 or eight. Names: the speaker spells them. Write each letter you hear.",
          zh: "小朋友：數字寫阿拉伯數字（8）最快也最不會錯。名字會被拼出來，聽一個字母寫一個字母。",
          parent: "家長：常見陷阱是先說一個數字再改口，或提到別人的數字（例如哥哥 10 歲）。在家練字母發音，特別是容易混的 E/I、G/J、B/V。"
        },
        example: { q: "What's the girl's name?", a: "Kim" },
        script: [
          ["N", "Part 2. Look at the picture. Listen and write a name or a number. There is one example."],
          ["M", "Hello. What's your name?"],
          ["G", "My name's Kim."],
          ["M", "Kim? How do you spell that?"],
          ["G", "K, I, M."],
          ["N", "Can you see the answer? Now you listen and write a name or a number."],
          ["M", "How old are you, Kim?"],
          ["G", "I'm eight."],
          ["M", "Eight?"],
          ["G", "Yes. My brother is ten."],
          ["P", ""],
          ["M", "And where do you live?"],
          ["G", "In Bell Street."],
          ["M", "How do you spell Bell?"],
          ["G", "B, E, L, L."],
          ["P", ""],
          ["M", "What number is your house?"],
          ["G", "It's number fifteen."],
          ["M", "Fifteen?"],
          ["G", "Yes. My friend's house is number nineteen."],
          ["P", ""],
          ["M", "Have you got a pet?"],
          ["G", "Yes, I've got a cat. His name's Hugo."],
          ["M", "How do you spell Hugo?"],
          ["G", "H, U, G, O."],
          ["P", ""],
          ["M", "What's in your bag, Kim?"],
          ["G", "My books and my pencils."],
          ["M", "How many pencils have you got?"],
          ["G", "Twelve! Twelve pencils. And three pens."],
          ["P", ""]
        ],
        items: [
          { n: 1, q: "How old is Kim?", a: "8", accept: ["8", "eight"], en: "Kim says \"I'm eight.\" Ten is her brother's age, not Kim's.", zh: "Kim 說「I'm eight.（我 8 歲）」。10 歲是她哥哥（brother），不是她。", tip: { en: "Check WHO the number is about.", zh: "聽到數字要想一想：這是誰的數字？" } },
          { n: 2, q: "Kim lives in ______ Street.", a: "Bell", accept: ["bell", "bell street"], en: "\"In Bell Street… B, E, L, L.\"", zh: "她住在 Bell Street，拼法是 B-E-L-L，兩個 L 喔！", tip: { en: "Double letters: listen for \"L, L\" and write both.", zh: "注意重複的字母：聽到 L, L 就要寫兩個 L。" } },
          { n: 3, q: "What number is Kim's house?", a: "15", accept: ["15", "fifteen"], en: "\"It's number fifteen.\" Nineteen is her friend's house.", zh: "她家是 15 號（fifteen）。19 號（nineteen）是朋友家。", tip: { en: "fifteen (15) and fifty (50) sound similar. Teen numbers end with a long \"teen\" sound.", zh: "fifteen（15）和 fifty（50）很像，13–19 的結尾 -teen 是長長的「ee」音。" } },
          { n: 4, q: "What's the name of Kim's cat?", a: "Hugo", accept: ["hugo"], en: "\"His name's Hugo… H, U, G, O.\"", zh: "貓的名字是 Hugo，拼法 H-U-G-O。", tip: { en: "G sounds like \"jee\", J sounds like \"jay\". Practise the alphabet song!", zh: "G 念起來像「ㄐㄧ」，J 像「ㄐㄟ」，多唱字母歌就不會混。" } },
          { n: 5, q: "How many pencils has Kim got?", a: "12", accept: ["12", "twelve"], en: "\"Twelve pencils. And three pens.\" The question asks about pencils.", zh: "鉛筆有 12 枝（twelve）。3 是原子筆（pens）的數量，題目問的是鉛筆（pencils）。", tip: { en: "pencil ≠ pen. Read the question word carefully.", zh: "pencil（鉛筆）不是 pen（原子筆），看清楚題目問什麼。" } }
        ]
      },
      {
        id: "L3", type: "pics", title: "Part 3｜Listen and tick the box（聽一聽，選圖）",
        instr: "Look at the pictures. Listen and tick (✓) the box. There is one example.",
        instrZh: "每題有三張圖。聽對話，點選正確的那一張。",
        strategy: {
          en: "Look at the three pictures first and say the words in your head. You often hear all three things. The answer is the one that is true at the end.",
          zh: "小朋友：先看三張圖，在心裡說出英文。三樣東西常常都會被說到，最後「是」的那一個才是答案。",
          parent: "家長：這部分考「被否定的選項」，例如 No, I don't like bananas。練習時可以問孩子「哪一個是 No？哪一個是 Yes？」"
        },
        items: [
          { n: 1, q: "What's Tom eating?", pics: [["bananas", "bananas 香蕉"], ["apple", "an apple 蘋果"], ["cake", "cake 蛋糕"]], a: "B", audio: "L3_1",
            script: [["N", "One. What's Tom eating?"], ["W", "Are you eating a banana, Tom?"], ["B", "No. I don't like bananas."], ["W", "Oh. Is it cake?"], ["B", "No, it isn't. It's an apple. A big red apple!"]],
            en: "Tom says no to bananas and no to cake: \"It's an apple.\"", zh: "Tom 說不喜歡香蕉，也不是蛋糕，「It's an apple.（是蘋果）」，答案 B。", tip: { en: "Cross out each picture when you hear \"No\".", zh: "聽到 No 就在心裡把那張圖劃掉。" } },
          { n: 2, q: "Where's the cat?", pics: [["catBed", "on the bed 在床上"], ["catTable", "under the table 在桌子下"], ["catBox", "in the box 在箱子裡"]], a: "C", audio: "L3_2",
            script: [["N", "Two. Where's the cat?"], ["G", "Mum, where's my cat? Is she on my bed?"], ["W", "No, she isn't. Look under the table."], ["G", "She isn't under the table… Oh! There she is! She's in the box!"]],
            en: "The cat isn't on the bed or under the table. \"She's in the box!\"", zh: "貓不在床上，也不在桌子下，「She's in the box!（在箱子裡！）」答案 C。", tip: { en: "Learn the little words: in, on, under, next to.", zh: "位置小字一定要會：in（裡面）、on（上面）、under（下面）、next to（旁邊）。" } },
          { n: 3, q: "Which is Anna's bag?", pics: [["bagBlue", "blue bag with a duck 藍色有鴨子"], ["bagPink", "pink bag 粉紅色"], ["bagGreen", "green bag 綠色"]], a: "A", audio: "L3_3",
            script: [["N", "Three. Which is Anna's bag?"], ["M", "Is this your bag, Anna? The pink one?"], ["G", "No, that's Grace's bag. My bag's blue."], ["M", "This blue one, with a duck on it?"], ["G", "Yes! Thank you."]],
            en: "The pink bag is Grace's. Anna's bag is blue with a duck on it.", zh: "粉紅色的是 Grace 的包包。Anna 的包包是藍色、上面有一隻鴨子，答案 A。", tip: { en: "Colours are very important in Starters. Know all of them!", zh: "Starters 很常考顏色，紅橙黃綠藍紫粉紅棕灰黑白都要會。" } },
          { n: 4, q: "What can Ben do?", pics: [["swim", "swim 游泳"], ["bikeOnly", "ride a bike 騎腳踏車"], ["guitar", "play the guitar 彈吉他"]], a: "C", audio: "L3_4",
            script: [["N", "Four. What can Ben do?"], ["W", "Can you swim, Ben?"], ["B", "No, I can't."], ["W", "Can you ride a bike?"], ["B", "No, I can't. But I can play the guitar. Listen!"]],
            en: "Ben can't swim and can't ride a bike. \"But I can play the guitar.\"", zh: "Ben 不會游泳、不會騎腳踏車，「But I can play the guitar.（但我會彈吉他）」答案 C。", tip: { en: "\"But\" often brings the answer.", zh: "聽到 But（但是），後面常常就是答案。" } },
          { n: 5, q: "What's Grace's favourite animal?", pics: [["elephant", "an elephant 大象"], ["giraffe", "a giraffe 長頸鹿"], ["monkey", "a monkey 猴子"]], a: "B", audio: "L3_5",
            script: [["N", "Five. What's Grace's favourite animal?"], ["M", "Do you like monkeys, Grace?"], ["G", "Yes, they're funny. But my favourite animal is the giraffe. It's very tall!"], ["M", "And elephants?"], ["G", "They're OK."]],
            en: "Grace likes monkeys, but \"my favourite animal is the giraffe.\"", zh: "Grace 喜歡猴子，但「my favourite animal is the giraffe（我最喜歡的動物是長頸鹿）」，答案 B。", tip: { en: "like ≠ favourite. Listen for the word \"favourite\".", zh: "like（喜歡）不等於 favourite（最喜歡），要聽 favourite 後面接什麼。" } }
        ]
      },
      {
        id: "L4", type: "colour", audio: "L4", title: "Part 4｜Listen and colour（聽一聽，塗顏色）",
        instr: "Listen and colour. There is one example.",
        instrZh: "先點選下面的顏色，再點圖裡的球，就能塗上顏色。樹上的球是例題，已經塗好藍色。有一顆球不用塗。",
        strategy: {
          en: "First find the ball (where is it?), then listen for the colour. Sometimes a colour is said and then changed.",
          zh: "小朋友：先聽「哪一顆球」（在哪裡），再聽「什麼顏色」。有時候會先說一個顏色，再改成另一個。",
          parent: "家長：正式考試要用色筆塗，只要看得出顏色就好，不用塗很漂亮。這裡練的是 in / on / under / next to 和顏色字。"
        },
        palette: [["red", "#e53935", "紅"], ["blue", "#1e88e5", "藍"], ["green", "#43a047", "綠"], ["yellow", "#fdd835", "黃"], ["pink", "#f06292", "粉紅"], ["purple", "#8e24aa", "紫"], ["orange", "#fb8c00", "橘"], ["brown", "#8d6e63", "棕"], ["grey", "#9e9e9e", "灰"], ["black", "#212121", "黑"]],
        example: { ball: "tree", colour: "blue" },
        script: [
          ["N", "Part 4. Look at the picture. Listen and look. There is one example."],
          ["M", "Look at the balls! Can you see the ball in the tree?"],
          ["G", "Yes, I can."],
          ["M", "Colour it blue, please."],
          ["G", "OK. The ball in the tree is blue now."],
          ["N", "Can you see the blue ball in the tree? This is an example. Now you listen and colour."],
          ["M", "Now find the ball under the chair."],
          ["G", "Under the chair? I can see it."],
          ["M", "Colour it red."],
          ["G", "Red. OK."],
          ["P", ""],
          ["M", "Now look at the box. Can you see a ball in the box?"],
          ["G", "Yes. What colour?"],
          ["M", "Green, please. Make it green."],
          ["P", ""],
          ["M", "And there's a ball next to the dog."],
          ["G", "I can see it. Can I colour it pink?"],
          ["M", "No, not pink. Colour it yellow."],
          ["G", "OK, yellow."],
          ["P", ""],
          ["M", "The boy has got a ball in his hands."],
          ["G", "Yes! Can I colour it purple? It's my favourite colour."],
          ["M", "Yes, you can."],
          ["P", ""],
          ["M", "Now the ball on the table."],
          ["G", "On the table, or under it?"],
          ["M", "On the table. Colour it orange."],
          ["G", "All right. Orange. That's lovely!"],
          ["P", ""]
        ],
        items: [
          { n: 1, ball: "chair", a: "red", en: "\"Find the ball under the chair… Colour it red.\"", zh: "「椅子下面的球……塗紅色。」", tip: { en: "under = below something.", zh: "under 是「在……下面」。" } },
          { n: 2, ball: "box", a: "green", en: "\"Can you see a ball in the box? … Green, please.\"", zh: "「箱子裡的球……請塗綠色。」", tip: { en: "in = inside.", zh: "in 是「在……裡面」。" } },
          { n: 3, ball: "dog", a: "yellow", en: "The girl asks for pink, but the man says \"No, not pink. Colour it yellow.\"", zh: "陷阱題！女孩想塗粉紅色，但男生說「No, not pink. Colour it yellow.（不是粉紅色，塗黃色）」。", tip: { en: "When you hear \"No, not…\", wait for the new colour.", zh: "聽到 No, not…（不是……），等下一個顏色才是答案。" } },
          { n: 4, ball: "boy", a: "purple", en: "\"The boy has got a ball in his hands.\" The girl asks for purple and the man says yes.", zh: "男孩手上的球。女孩問可不可以塗紫色，男生說「Yes, you can.（可以）」，所以是紫色。", tip: { en: "\"Yes, you can\" means the colour is right.", zh: "Yes, you can（可以）表示這個顏色就對了。" } },
          { n: 5, ball: "table", a: "orange", en: "\"On the table. Colour it orange.\"", zh: "「桌子上面的球，塗橘色。」桌子下面沒有球要塗。墊子上的球不用塗。", tip: { en: "on = on top of. One ball in the picture is extra.", zh: "on 是「在……上面」。圖裡會多一顆不用塗的球（這題是墊子上那顆）。" } }
        ]
      }
    ]
  },

  /* =========================== READING & WRITING =========================== */
  rw: {
    minutes: 20,
    parts: [
      {
        id: "R1", type: "tick", title: "Part 1｜Look and read. Put a tick (✓) or a cross (✗)（看圖判斷對錯）",
        instr: "Look and read. Put a tick (✓) or a cross (✗) in the box. There are two examples.",
        instrZh: "看圖，讀句子。句子對就選 ✓，不對就選 ✗。",
        strategy: {
          en: "Look at the picture first and say the word. Then read the sentence. This is = one thing. These are = more than one.",
          zh: "小朋友：先看圖說出英文，再讀句子。This is 是「一個」，These are 是「好幾個」。",
          parent: "家長：常考外型相近的字（socks／shoes、kite／ball）。在家可以拿實物玩「對不對？」遊戲。"
        },
        examples: [{ pic: "cat", text: "This is a cat.", a: "yes" }, { pic: "car", text: "This is a bike.", a: "no" }],
        items: [
          { n: 1, pic: "bananas", text: "These are bananas.", a: "yes", en: "The picture shows bananas. The sentence is right.", zh: "圖是香蕉（bananas），句子正確 ✓。", tip: { en: "-s at the end = more than one.", zh: "字尾有 -s 代表不只一個。" } },
          { n: 2, pic: "kite", text: "This is a ball.", a: "no", en: "The picture is a kite, not a ball.", zh: "圖是風箏（kite），不是球（ball），✗。", tip: { en: "Say the picture word before you read.", zh: "讀句子之前先說出圖的英文：kite。" } },
          { n: 3, pic: "socks", text: "These are shoes.", a: "no", en: "These are socks, not shoes.", zh: "圖是襪子（socks），不是鞋子（shoes），✗。", tip: { en: "socks go in shoes! They are different words.", zh: "襪子穿在鞋子裡面，是兩個不同的字。" } },
          { n: 4, pic: "book", text: "This is a book.", a: "yes", en: "The picture shows a book. The sentence is right.", zh: "圖是一本書（book），句子正確 ✓。", tip: { en: "a book = one book.", zh: "a book 是一本書。" } },
          { n: 5, pic: "fish", text: "This is a bird.", a: "no", en: "It is a fish. Birds fly; fish swim.", zh: "圖是魚（fish），不是鳥（bird），✗。", tip: { en: "Animals are a big topic. Learn 20 animal words!", zh: "動物是 Starters 的大主題，至少要會 20 種動物的英文。" } }
        ]
      },
      {
        id: "R2", type: "yesno", title: "Part 2｜Look and read. Write yes or no（看大圖，寫 yes 或 no）",
        instr: "Look and read. Write yes or no. There are two examples.",
        instrZh: "看海邊的大圖，讀句子。對的寫 yes，不對的寫 no（請用打字的）。",
        strategy: {
          en: "Check every word: the thing, the colour, the number and the action. One wrong word = no.",
          zh: "小朋友：每個字都要對：東西、顏色、數量、動作。只要有一個不一樣，就寫 no。",
          parent: "家長：答案一定要拼對 yes / no，寫 Y 或打勾不給分。可以讓孩子用手指著圖一個字一個字核對。"
        },
        examples: [{ text: "There is a yellow sun in the sky.", a: "yes" }, { text: "Two birds are in the sky.", a: "no" }],
        items: [
          { n: 1, text: "The man in the boat has got a hat.", a: "yes", accept: ["yes"], en: "The man in the boat is wearing a yellow hat.", zh: "船上的男人戴著一頂黃色帽子，所以是 yes。", tip: { en: "has got = has.", zh: "has got 就是「有」。" } },
          { n: 2, text: "The boat is green.", a: "no", accept: ["no"], en: "The boat is red, not green.", zh: "船是紅色的，不是綠色，所以是 no。", tip: { en: "Check colours carefully.", zh: "顏色要仔細看。" } },
          { n: 3, text: "A boy is swimming in the sea.", a: "yes", accept: ["yes"], en: "There is a boy swimming in the sea.", zh: "海裡有一個男孩在游泳，所以是 yes。", tip: { en: "-ing words show what people are doing now.", zh: "-ing 的字表示「正在做」的動作。" } },
          { n: 4, text: "The dog is sleeping.", a: "no", accept: ["no"], en: "The dog is playing with a ball. It isn't sleeping.", zh: "狗在玩球，沒有在睡覺，所以是 no。", tip: { en: "Look at the action, not only the animal.", zh: "不只看是什麼動物，還要看牠在做什麼。" } },
          { n: 5, text: "The woman is reading a book.", a: "yes", accept: ["yes"], en: "The woman on the towel is reading a blue book.", zh: "坐在毛巾上的女人在看一本藍色的書，所以是 yes。", tip: { en: "Write the whole word: yes, not Y.", zh: "要寫完整的 yes，不能只寫 Y。" } }
        ]
      },
      {
        id: "R3", type: "spell", title: "Part 3｜Look at the pictures. Write the words（重組字母）",
        instr: "Look at the pictures. Look at the letters. Write the words. There is one example.",
        instrZh: "看動物圖，把亂掉的字母排好，寫出英文單字。橫線的數量就是字母的數量。",
        strategy: {
          en: "Say the animal's name first. Then use every letter once. Count the dashes.",
          zh: "小朋友：先說出動物的英文，再把字母一個一個用掉，每個字母只用一次。數一數橫線有幾條。",
          parent: "家長：這部分全是同一個主題（這次是動物）。拼錯一個字母就不給分，平常可以用字母卡玩重組遊戲。"
        },
        example: { pic: "fish", letters: "h s f i", a: "fish" },
        items: [
          { n: 1, pic: "frog", letters: "g o r f", a: "frog", accept: ["frog"], en: "This is a frog: f-r-o-g.", zh: "青蛙 frog，拼法 f-r-o-g。", tip: { en: "Start with the first sound: /f/ is f.", zh: "先想第一個音：/f/ 就是 f。" } },
          { n: 2, pic: "duck", letters: "c k u d", a: "duck", accept: ["duck"], en: "This is a duck: d-u-c-k.", zh: "鴨子 duck，拼法 d-u-c-k，結尾是 ck。", tip: { en: "Many short words end in -ck: duck, sock, clock.", zh: "很多短字結尾是 -ck：duck、sock、clock。" } },
          { n: 3, pic: "snake", letters: "k e a n s", a: "snake", accept: ["snake"], en: "This is a snake: s-n-a-k-e.", zh: "蛇 snake，拼法 s-n-a-k-e，最後有一個不發音的 e。", tip: { en: "Silent e: snake, cake, kite.", zh: "結尾不發音的 e：snake、cake、kite。" } },
          { n: 4, pic: "mouse", letters: "s u o m e", a: "mouse", accept: ["mouse"], en: "This is a mouse: m-o-u-s-e.", zh: "老鼠 mouse，拼法 m-o-u-s-e，中間是 ou。", tip: { en: "ou says /aʊ/: mouse, house.", zh: "ou 念 /aʊ/：mouse、house。" } },
          { n: 5, pic: "spider", letters: "d e r i p s", a: "spider", accept: ["spider"], en: "This is a spider: s-p-i-d-e-r.", zh: "蜘蛛 spider，拼法 s-p-i-d-e-r，結尾是 er。", tip: { en: "Count the dashes: spider has 6 letters.", zh: "數橫線：spider 有 6 個字母。" } }
        ]
      },
      {
        id: "R4", type: "gaps", title: "Part 4｜Read the text. Choose a word（看圖選字填空）",
        instr: "Read this. Choose a word from the box. Write the correct word next to numbers 1–5. There is one example.",
        instrZh: "讀短文，從框框裡選一個字填進空格。可以點框框裡的字，也可以自己打字。有 2 個字用不到。",
        strategy: {
          en: "Read the whole sentence. Is the word one thing or more than one? Copy the word carefully.",
          zh: "小朋友：讀完整句再選字。想一想要「一個」還是「好幾個」（有沒有 -s）。抄寫要和框框裡一模一樣。",
          parent: "家長：正式考試要把字抄在空格上，抄錯字母不給分。這裡可以點選，練習時建議讓孩子自己打字或寫在紙上。"
        },
        title2: "Monkeys",
        box: [["tree", "tree", "樹"], ["tail", "tailPic", "尾巴"], ["hands", "hand", "手"], ["bananas", "bananas", "香蕉"], ["friends", "friends", "朋友"], ["zoo", "zoo", "動物園"], ["cake", "cake", "蛋糕"], ["boat", "boat", "船"]],
        text: "A monkey lives in a <b class=\"ex\">tree</b> (example). It has got two arms, two legs and a long {1}. A monkey can hold things with its feet and its {2}. Monkeys love fruit. Their favourite food is {3}. Monkeys like playing with their {4}. They jump and run all day. You can see monkeys at the {5}. They are very funny!",
        items: [
          { n: 1, a: "tail", accept: ["tail"], en: "\"two arms, two legs and a long tail\" – a monkey's long tail.", zh: "「兩隻手臂、兩條腿和一條長長的 tail（尾巴）」。long（長的）後面要接身體部位。", tip: { en: "Body words: arms, legs, tail, hands.", zh: "身體部位字：arms、legs、tail、hands。" } },
          { n: 2, a: "hands", accept: ["hands"], en: "\"with its feet and its hands\" – feet and hands go together.", zh: "「用牠的腳和 hands（手）拿東西」。feet 是複數，所以 hands 也用複數。", tip: { en: "feet and hands: both more than one.", zh: "feet 和 hands 都是好幾個，要有 -s。" } },
          { n: 3, a: "bananas", accept: ["bananas"], en: "\"Monkeys love fruit. Their favourite food is bananas.\" Bananas are fruit; cake is not.", zh: "「猴子愛吃水果，最喜歡的食物是 bananas（香蕉）」。cake（蛋糕）不是水果。", tip: { en: "Use the clue before the gap: fruit.", zh: "看空格前面的線索：fruit（水果）。" } },
          { n: 4, a: "friends", accept: ["friends"], en: "\"Monkeys like playing with their friends.\"", zh: "「猴子喜歡和牠們的 friends（朋友）玩」。", tip: { en: "play with + a person or animal.", zh: "play with 後面接人或動物。" } },
          { n: 5, a: "zoo", accept: ["zoo"], en: "\"You can see monkeys at the zoo.\" A boat is not a place to see monkeys.", zh: "「你可以在 zoo（動物園）看到猴子」。boat（船）不對。", tip: { en: "Two words in the box are not used: cake and boat.", zh: "框框裡有兩個字用不到（cake、boat），不用每個都用。" } }
        ]
      },
      {
        id: "R5", type: "story", title: "Part 5｜Look at the pictures and read. Write one-word answers（看圖回答）",
        instr: "Look at the pictures and read the questions. Write one-word answers. There is one example.",
        instrZh: "看三張連環圖，回答問題。每個空格只寫一個英文字。",
        strategy: {
          en: "Find the right picture for each question. Look for the answer in the picture. Write only one word.",
          zh: "小朋友：每題先找到是第幾張圖，答案就在圖裡。只寫一個字，不要寫整句。",
          parent: "家長：題目已經給了前面的字（例如 a ___、in the ___），孩子只要補一個字。拼字要對，大小寫不影響。"
        },
        title2: "The red kite",
        example: { pic: 0, q: "Where are the boy and his dad?", stem: "in the ___", a: "park" },
        items: [
          { n: 1, pic: 0, q: "What has the boy got?", stem: "a ___", a: "kite", accept: ["kite"], en: "In picture 1 the boy has got a red kite.", zh: "第 1 張圖，男孩手上拿著一個紅色風箏（kite）。", tip: { en: "The title helps: The red kite.", zh: "標題也有提示：The red kite（紅色風箏）。" } },
          { n: 2, pic: 1, q: "Where is the kite now?", stem: "in the ___", a: "tree", accept: ["tree"], en: "In picture 2 the kite is in the tree.", zh: "第 2 張圖，風箏卡在樹上，in the tree。", tip: { en: "now = look at the next picture.", zh: "now（現在）表示要看下一張圖。" } },
          { n: 3, pic: 1, q: "What is next to the boy?", stem: "a ___", a: "dog", accept: ["dog"], en: "A brown dog is next to the boy.", zh: "男孩旁邊有一隻棕色的狗（dog）。", tip: { en: "next to = beside.", zh: "next to 是「在……旁邊」。" } },
          { n: 4, pic: 2, q: "Who gets the kite?", stem: "the boy's ___", a: "dad", accept: ["dad", "father", "daddy"], en: "In picture 3 the boy's dad gets the kite. (dad or father)", zh: "第 3 張圖，男孩的爸爸把風箏拿下來了，寫 dad 或 father 都可以。", tip: { en: "Family words: mum, dad, brother, sister.", zh: "家人單字：mum、dad、brother、sister。" } },
          { n: 5, pic: 2, q: "How does the boy feel now?", stem: "___", a: "happy", accept: ["happy"], en: "He is smiling with his arms up. He is happy.", zh: "男孩笑著舉起雙手，他很開心（happy）。", tip: { en: "Look at the face: smile = happy, sad face = sad.", zh: "看臉：笑臉是 happy，哭臉是 sad。" } }
        ]
      }
    ]
  },

  /* ================================ SPEAKING ================================ */
  speaking: {
    minutes: "3–5",
    cards: [["cat", "cat", "貓"], ["ball", "ballRed", "紅色的球"], ["apple", "apple", "蘋果"]],
    parts: [
      {
        id: "S1", title: "Part 1｜Point and put（指一指、放卡片）",
        zh: "考官會請孩子在大圖上指出東西，再把小卡片放到指定的位置。這裡可以點小卡片，再點大圖，把卡片「放上去」。",
        strategy: {
          en: "You don't need to speak much here. Listen, point and put. Listen for in, on, under, next to.",
          zh: "小朋友：這部分不用說很多話，聽懂就指、就放。注意 in、on、under、next to。",
          parent: "家長：正式考試前，會有老師或熟悉的人用中文先說明考試怎麼進行。孩子如果沒聽懂，可以說 Sorry, can you say that again?"
        },
        q: [
          ["Hello. What's your name?", "你好，你叫什麼名字？", "My name's Amy."],
          ["Look at the picture. Where's the clock?", "看這張圖，時鐘在哪裡？", "（指著時鐘）Here!"],
          ["Where's the dog?", "狗在哪裡？", "（指著狗）There."],
          ["Put the cat on the sofa.", "把貓放到沙發上。", "（把貓卡片放到沙發上）"],
          ["Put the ball under the TV.", "把球放到電視下面。", "（把球卡片放到電視下面）"],
          ["Put the apple next to the flowers.", "把蘋果放到花的旁邊。", "（把蘋果卡片放到花的旁邊）"]
        ]
      },
      {
        id: "S2", title: "Part 2｜Questions about the picture（回答大圖的問題）",
        zh: "考官問大圖裡的東西：是什麼、什麼顏色、有幾個、在做什麼，最後請孩子說說其中一樣東西。",
        strategy: {
          en: "One word is OK, but a short sentence is great: It's blue. / Four books.",
          zh: "小朋友：回答一個字也可以，說短短一句更棒：It's blue.（它是藍色的）",
          parent: "家長：Tell me about… 是這部分最難的題，只要說 2 句以內的簡單描述（顏色、大小、在哪裡）就很好。"
        },
        q: [
          ["What's this? (point to the window)", "這是什麼？（指著窗戶）", "It's a window."],
          ["What colour is the sofa?", "沙發是什麼顏色？", "Blue. / It's blue."],
          ["How many books are there?", "有幾本書？（書架上）", "Four."],
          ["What's the girl doing?", "女孩在做什麼？", "She's drawing."],
          ["Tell me about the dog.", "說說這隻狗。", "It's brown. It's next to the girl."]
        ]
      },
      {
        id: "S3", title: "Part 3｜Questions about the cards（回答小卡片的問題）",
        zh: "考官拿起小卡片，問是什麼、什麼顏色，再問孩子自己的經驗（有沒有、喜不喜歡）。",
        strategy: {
          en: "Answer with Yes, I have. / No, I haven't. / Yes, I do. / No, I don't.",
          zh: "小朋友：用 Yes, I do. / No, I don't. 或 Yes, I have. / No, I haven't. 回答。",
          parent: "家長：Have you got…? 用 have 回答；Do you like…? 用 do 回答，這是孩子最常混的地方。"
        },
        q: [
          ["(apple card) What's this?", "（蘋果卡）這是什麼？", "It's an apple."],
          ["Do you like apples?", "你喜歡蘋果嗎？", "Yes, I do."],
          ["(ball card) What colour is this ball?", "（球卡）這顆球是什麼顏色？", "It's red."],
          ["(cat card) Have you got a cat?", "（貓卡）你有養貓嗎？", "No, I haven't. I've got a dog."]
        ]
      },
      {
        id: "S4", title: "Part 4｜Questions about you（關於自己的問題）",
        zh: "考官問孩子自己的事：幾歲、家人、喜歡的東西、朋友。",
        strategy: {
          en: "Be ready to talk about yourself: age, family, favourite colour, food and friends.",
          zh: "小朋友：先準備好說自己的事：幾歲、家裡有誰、最喜歡的顏色和食物、好朋友。",
          parent: "家長：這是最容易事先準備的部分，可以每天晚餐時用英文問一題。"
        },
        q: [
          ["How old are you?", "你幾歲？", "I'm seven."],
          ["Who is in your family?", "你家裡有誰？", "My mum, my dad and my sister."],
          ["What's your favourite colour?", "你最喜歡什麼顏色？", "Green."],
          ["What's your favourite food?", "你最喜歡什麼食物？", "Chicken and rice."],
          ["Tell me about your friend.", "說說你的朋友。", "My friend is Sam. He is eight. We play football."]
        ]
      }
    ],
    checklist: [
      ["聽得懂指令：能指出圖中的東西，也能把卡片放對位置（in / on / under / next to）", "Understands and follows instructions"],
      ["能用單字或短句回答大圖的問題（是什麼、顏色、數量、動作）", "Answers questions about the picture"],
      ["Tell me about… 能說出 1–2 句簡單描述", "Can say a little about one thing"],
      ["能回答關於自己的問題（年齡、家人、喜好）", "Answers personal questions"],
      ["發音聽得懂，大部分不需要考官重複", "Pronunciation is clear enough"]
    ]
  }
};
