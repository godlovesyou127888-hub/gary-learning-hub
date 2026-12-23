/* Gary's Cambridge A2 Flyers Mock Test 1 — Listening. All recordings are original scripts (British voices made with text-to-speech). */
window.FLY = window.FLY || {};
FLY.listening = {
  minutes: 25,
  parts: [
    {
      id: "L1", title: "Part 1｜Listen and draw lines（聽音連線）", count: 5, audio: ["L1"], ui: "lines",
      instr: "Listen and draw lines. There is one example.",
      instrZh: "看圖、聽對話，把名字連到圖中正確的人。網頁版：在每個名字旁邊選出那個人的字母（A–H）。有一個例題，有一個名字用不到。",
      strategy: { en: "Before you listen, look at every person: what are they wearing and what are they doing? The speakers often talk about two people who look the same, so wait for the detail that is different.", zh: "播放前先看每個人：穿什麼、在做什麼。對話常常先提到兩個很像的人，要等到「不一樣的細節」出現才決定。" },
      example: { name: "Helen", a: "A", note: "Helen 是戴眼鏡、拿相機的阿姨（A）。" },
      names: ["Helen", "Robert", "Emma", "Michael", "Sophia", "William", "Holly"],
      script: [
        ["N", "Part 1. Listen and look. There is one example."],
        ["W", "Hi Jack. Is this a photo of your grandma's birthday party?"],
        ["B", "Yes, it is. It was in her garden. Lots of my family came."],
        ["W", "Who's the woman with the camera? She's wearing glasses."],
        ["B", "That's my aunt. Her name's Helen. She took lots of photos that day."],
        ["N", "Can you see the line? This is an example. Now you listen and draw lines."],
        ["W", "Is Robert the man who's cooking the sausages?"],
        ["B", "No, Robert's my grandpa. He's sitting on a chair and drinking a cup of tea. He doesn't like coffee."],
        ["W", "There are two girls with long hair. Who's the girl with the blue hat?"],
        ["B", "That's my cousin, Emma. She's flying her new kite. It's green."],
        ["W", "I like the boy with curly hair. What's he doing?"],
        ["B", "That's Michael. He's playing the guitar. He's really good at music."],
        ["W", "Is Michael your brother?"],
        ["B", "No, he's my friend from school."],
        ["W", "And who's eating an ice cream? Is it the girl who's watering the flowers?"],
        ["B", "No, she doesn't like gardening! That's Sophia. She's eating an ice cream. She's wearing a T-shirt with red and white stripes."],
        ["W", "And who's the boy who's reading a book under the tree?"],
        ["B", "That's my brother, William. He's got glasses, like Aunt Helen. He always reads at parties!"]
      ],
      items: [
        { n: 1, name: "Robert", a: "G", en: "The man cooking (D) is a trap. Robert is the grandpa 'sitting on a chair and drinking a cup of tea' – that's G.", zh: "正在烤香腸的男人（D）是陷阱。Robert 是「坐在椅子上喝茶」的爺爺，所以是 G。", tip: { en: "When you hear 'No, …', the first idea is wrong. Wait for the next sentence.", zh: "聽到 No, 就代表前面猜的是錯的，答案在下一句。" } },
        { n: 2, name: "Emma", a: "E", en: "Two girls have long hair, but Emma has the blue hat and is flying a green kite – that's E.", zh: "有兩個長頭髮的女生，Emma 是戴藍帽子、在放綠色風箏的那位，選 E。", tip: { en: "Listen for colours and actions: 'blue hat', 'flying a kite'.", zh: "抓住顏色和動作：blue hat、flying a kite。" } },
        { n: 3, name: "Michael", a: "B", en: "Michael is the boy with curly hair who is playing the guitar – B. 'He's my friend from school' is extra information.", zh: "Michael 是捲髮、在彈吉他的男孩，選 B。「他是我學校的朋友」只是補充資訊。", tip: { en: "Curly hair + guitar = two clues pointing to one person. Check both.", zh: "捲髮＋吉他，兩個線索指向同一個人，兩個都對才連線。" } },
        { n: 4, name: "Sophia", a: "C", en: "The girl watering the flowers (H) is a trap. Sophia is eating an ice cream and wearing a red and white striped T-shirt – C.", zh: "澆花的女生（H）是陷阱。Sophia 在吃冰淇淋、穿紅白條紋 T 恤，選 C。", tip: { en: "A question in the recording ('Is it the girl who…?') is often a trap. Wait for the answer.", zh: "錄音裡的問句（Is it the girl who…?）常是陷阱，要聽後面的回答。" } },
        { n: 5, name: "William", a: "F", en: "William is reading a book under the tree and wears glasses – F. Holly is the name that is not used.", zh: "William 在樹下看書、戴眼鏡，選 F。這題 Holly 是用不到的名字。", tip: { en: "There is always one name you don't need. Don't worry if a name is left over.", zh: "一定會有一個名字用不到，剩下一個名字是正常的。" } }
      ]
    },
    {
      id: "L2", title: "Part 2｜Listen and write（聽音填寫）", count: 5, audio: ["L2"], ui: "write",
      instr: "Listen and write. There is one example.",
      instrZh: "聽 Lily 和爸爸的對話，在筆記上寫下一個字或數字。拼字要正確。",
      strategy: { en: "Read the notes first and guess what kind of answer you need: a day, a time, a name, a thing or a price. Names are spelled for you – write each letter carefully.", zh: "先讀筆記，猜每格要填什麼：星期、時間、名字、東西還是價錢。名字會一個字母一個字母拼出來，要仔細寫。" },
      noteTitle: "School trip 校外教學",
      example: { label: "Place:", answer: "City Science Museum" },
      script: [
        ["N", "Part 2. Listen and write. There is one example."],
        ["M", "Hi Lily. Have you got the letter about your school trip?"],
        ["G", "Yes, Dad. Here it is. We're going to the City Science Museum."],
        ["M", "Great. Let's write it in the notebook so we don't forget."],
        ["N", "Can you see the answer? Now you listen and write."],
        ["M", "When are you going? Is it on Tuesday?"],
        ["G", "No. Tuesday was the old day. Now it's on Thursday."],
        ["M", "Thursday. OK. What time does the bus leave?"],
        ["G", "We have to be at school at half past eight, and the bus leaves at quarter to nine."],
        ["M", "So the bus leaves at eight forty-five. Which teacher is going with you?"],
        ["G", "Mrs Pelling."],
        ["M", "How do you spell that?"],
        ["G", "P, E, double L, I, N, G. She's our new science teacher."],
        ["M", "Do you need to take anything? A packed lunch?"],
        ["G", "No, the museum has a café. But we must bring a notebook, because we have to draw some of the rockets."],
        ["M", "A notebook. I'll find one for you. And how much is the ticket?"],
        ["G", "It's usually eight pounds for children, but schools only pay four pounds."],
        ["M", "Four pounds. That's cheap!"]
      ],
      items: [
        { n: 6, label: "Day:", accept: ["Thursday", "Thurs", "Thu"], en: "Tuesday was 'the old day'. Now it is on Thursday.", zh: "Tuesday 是「原本的日子」，現在改成 Thursday（星期四）。", tip: { en: "'Was' and 'old' tell you the information changed. Write the new one.", zh: "聽到 was、old day 就代表改了，要寫新的。" } },
        { n: 7, label: "Bus leaves at:", accept: ["8.45", "8:45", "quarter to nine", "8 45", "845", "eight forty-five", "eight forty five"], en: "Half past eight (8.30) is when they arrive at school. The bus leaves at quarter to nine = 8.45.", zh: "8 點半是到學校的時間；公車 quarter to nine（差 15 分 9 點）＝ 8:45 出發。", tip: { en: "'Quarter to nine' = 8.45, not 9.15. Writing numbers is fine.", zh: "quarter to nine 是 8:45，不是 9:15。可以直接寫數字。" } },
        { n: 8, label: "Teacher's name: Mrs", accept: ["Pelling"], en: "The name is spelled: P-E-double L-I-N-G = Pelling.", zh: "名字被拼出來：P-E-兩個 L-I-N-G＝Pelling。", tip: { en: "'Double L' means write the letter twice: LL.", zh: "double L 就是 L 寫兩次。" } },
        { n: 9, label: "Must bring:", accept: ["a notebook", "notebook", "notebooks", "a note book", "note book"], en: "They don't need a packed lunch because there is a café. They must bring a notebook to draw the rockets.", zh: "不用帶午餐（博物館有咖啡廳），但一定要帶筆記本（notebook）畫火箭。", tip: { en: "'But we must…' – the word after 'but' is usually the answer.", zh: "But we must… 後面的東西通常就是答案。" } },
        { n: 10, label: "Ticket costs: £", accept: ["4", "four", "£4", "4 pounds", "four pounds", "4.00"], en: "£8 is the usual price for children. Schools only pay £4.", zh: "8 英鎊是一般兒童票，學校團體只要 4 英鎊。", tip: { en: "Two numbers are often said. Listen for 'only', 'but' or 'now'.", zh: "常會聽到兩個數字，注意 only、but、now 後面那個。" } }
      ]
    },
    {
      id: "L3", title: "Part 3｜Listen and match（聽音配對）", count: 5, audio: ["L3"], ui: "match",
      instr: "What did each person give Ben for his birthday? Listen and write a letter in each box. There is one example.",
      instrZh: "Ben 生日時每個人送了他什麼禮物？在每個人旁邊選出正確禮物的字母。有兩張圖用不到。",
      strategy: { en: "Look at all eight pictures before you listen. Most pictures are mentioned, but some are things people wanted to buy, or didn't need. Listen for the present each person really gave.", zh: "播放前先把八張圖都看過。大部分的圖都會被提到，但有些是「想買卻沒買」或「不需要」的東西，要聽出真正送的禮物。" },
      example: { person: "Grandma 奶奶", a: "D" },
      pics: [["umbrella", "an umbrella"], ["kite", "a kite"], ["camera", "a camera"], ["cake", "a cake"], ["book", "a book"], ["watch", "a watch"], ["ball", "a football"], ["helmet", "a helmet"]],
      script: [
        ["N", "Part 3. What did each person give Ben for his birthday? Listen and write a letter in each box. There is one example."],
        ["W", "Hello Ben. Happy birthday! Did you get lots of presents?"],
        ["B", "Yes, I did, Mrs Wood! My grandma made me a big chocolate cake."],
        ["W", "Lovely!"],
        ["N", "Can you see the letter D? Now you listen and write a letter in each box."],
        ["W", "What did your dad give you?"],
        ["B", "Well, he gave me a new bike last month, so this time he bought me a helmet to wear when I ride it."],
        ["W", "That's a good present. And your Aunt Mary? She always gives great presents."],
        ["B", "She wanted to buy me a kite, but the shop didn't have any. So she gave me a camera instead. Now I can take photos of everyone."],
        ["W", "What about your brother, Peter?"],
        ["B", "Peter gave me a football. We played with it in the park after lunch."],
        ["W", "Did it rain?"],
        ["B", "A little, but we didn't need an umbrella!"],
        ["W", "Your cousin Lucy came too, didn't she?"],
        ["B", "Yes. She gave me a book about dinosaurs. I've read half of it already."],
        ["W", "And did Mr Brown next door give you something?"],
        ["B", "Yes! A watch. It's blue, and it's got a little light so I can see the time at night."]
      ],
      items: [
        { n: 11, person: "Dad 爸爸", a: "H", en: "The bike was last month's present. This time Dad bought a helmet.", zh: "腳踏車是上個月送的，這次爸爸送的是安全帽（helmet），選 H。", tip: { en: "Listen for time words: 'last month' vs 'this time'.", zh: "注意時間詞：last month（以前）和 this time（這次）。" } },
        { n: 12, person: "Aunt Mary 瑪麗阿姨", a: "C", en: "She wanted a kite, but the shop didn't have any, so she gave a camera 'instead'.", zh: "她想買風箏，但店裡沒有，所以改送相機（camera），選 C。", tip: { en: "'Wanted to…, but…' = that thing is NOT the answer. 'Instead' gives the answer.", zh: "wanted to…, but… 後面說的才是答案；instead 前面那個就是她真正送的。" } },
        { n: 13, person: "Peter（哥哥）", a: "G", en: "Peter gave a football. They didn't need an umbrella, so A is wrong.", zh: "Peter 送足球，選 G。他們「不需要」雨傘，所以不是 A。", tip: { en: "'We didn't need…' means that thing isn't part of the answer.", zh: "didn't need 的東西不會是答案。" } },
        { n: 14, person: "Lucy（表姊）", a: "E", en: "Lucy gave a book about dinosaurs.", zh: "Lucy 送了一本恐龍的書，選 E。", tip: { en: "Some answers are easy. Write them quickly and get ready for the next person.", zh: "有些題很直接，填好後馬上準備聽下一個人。" } },
        { n: 15, person: "Mr Brown（鄰居）", a: "F", en: "Mr Brown gave a watch that is blue and has a little light.", zh: "鄰居 Mr Brown 送了一支藍色、會發光的手錶，選 F。", tip: { en: "'Next door' = neighbour. Learn family and people words: aunt, cousin, neighbour.", zh: "next door＝隔壁鄰居。要熟悉 aunt、cousin、neighbour 這些人物字。" } }
      ]
    },
    {
      id: "L4", title: "Part 4｜Listen and tick（聽音選圖）", count: 5, ui: "tick",
      instr: "Listen and tick the box. There is one example.",
      instrZh: "五段短對話，每題三張圖，選出正確的那一張。每段播放兩次。",
      strategy: { en: "Read the question and look at the three pictures before each conversation. All three things are usually talked about, so listen to the end before you choose.", zh: "每段對話前先讀題目、看三張圖。三樣東西通常都會被提到，一定要聽到最後再選。" },
      items: [
        { n: 16, q: "What will the weather be like on Saturday?", audio: "L4-16", pics: [["icon:sunny", "sunny"], ["icon:rainy", "rainy"], ["icon:snowy", "snowy"]], a: "B",
          script: [["N", "Part 4. Question one. What will the weather be like on Saturday?"], ["G", "Dad, can we go to the beach on Saturday?"], ["M", "Let's check the weather. It's sunny today, but on Saturday it's going to rain all day."], ["G", "Oh no! Will it snow too?"], ["M", "No, it isn't cold enough for snow. Let's go to the museum instead."]],
          en: "It's sunny today, not on Saturday. On Saturday it will rain all day. It isn't cold enough for snow.", zh: "晴天是「今天」；星期六會下一整天雨，選 B。天氣不夠冷，不會下雪。", tip: { en: "Match the day in the question (Saturday) with the day in the recording.", zh: "題目問星期六，就要對準錄音裡說 Saturday 的那一句。" } },
        { n: 17, q: "Which is Kate's bike?", audio: "L4-17", pics: [["bike:red:basket", "red bike with a basket"], ["bike:blue:bell", "blue bike with a bell"], ["bike:blue:basket", "blue bike with a basket"]], a: "C",
          script: [["N", "Question two. Which is Kate's bike?"], ["W", "Kate, is your bike the red one with the basket?"], ["G", "No, mine isn't red. It's blue."], ["W", "There are two blue bikes here."], ["G", "Mine's the one with a basket. I put my school bag in it."]],
          en: "Kate's bike isn't red, so A is wrong. Of the two blue bikes, hers has a basket.", zh: "她的車不是紅色（排除 A）；兩台藍色的車中，她的是有籃子的那台，選 C。", tip: { en: "Use two clues to cross out pictures one by one: colour first, then basket.", zh: "用兩個線索一步步刪：先看顏色，再看籃子。" } },
        { n: 18, q: "What time does the film start?", audio: "L4-18", pics: [["clock:6:30", "6.30"], ["clock:7:15", "7.15"], ["clock:7:45", "7.45"]], a: "C",
          script: [["N", "Question three. What time does the film start?"], ["B", "Mum, does the film start at half past six, like last time?"], ["W", "Not today. Today it starts later, at quarter to eight."], ["B", "Great! So we can have dinner first."], ["W", "Yes. Let's meet Grandpa at the restaurant at quarter past seven."]],
          en: "Half past six was 'last time'. Today the film starts at quarter to eight = 7.45. 7.15 is when they meet Grandpa for dinner.", zh: "6:30 是「上次」的時間；今天電影 quarter to eight（7:45）開始，選 C。7:15 是和爺爺吃晚餐的時間。", tip: { en: "Each time in the pictures is usually said. Ask yourself: is this time for the film or for something else?", zh: "三個時間通常都會出現，要問自己：這是電影的時間，還是別的事情的時間？" } },
        { n: 19, q: "Where did Sam find his phone?", audio: "L4-19", pics: [["phone:bed", "under the bed"], ["phone:jacket", "in the jacket pocket"], ["phone:table", "on the table"]], a: "B",
          script: [["N", "Question four. Where did Sam find his phone?"], ["W", "Sam, did you find your phone?"], ["B", "Yes! I looked under my bed and on the kitchen table, but it wasn't there."], ["W", "So where was it?"], ["B", "In the pocket of my red jacket. I wore it yesterday."]],
          en: "He looked under the bed and on the table, 'but it wasn't there'. It was in his jacket pocket.", zh: "床底下和桌上都找過，「不在那裡」；手機在紅外套口袋裡，選 B。", tip: { en: "'I looked… but it wasn't there' crosses out two pictures at once!", zh: "I looked… but it wasn't there 一次就幫你刪掉兩個選項！" } },
        { n: 20, q: "What will Anna take to the picnic?", audio: "L4-20", pics: [["icon:juice", "orange juice"], ["icon:sandwich", "sandwiches"], ["icon:apples", "apples"]], a: "C",
          script: [["N", "Question five. What will Anna take to the picnic?"], ["M", "What are you taking to the picnic, Anna? Sandwiches?"], ["G", "No. Jane's mum is making sandwiches for everyone."], ["M", "What about some orange juice?"], ["G", "I wanted to take some, but the bottle's too heavy to carry. So I'm going to take some apples."]],
          en: "Jane's mum is making the sandwiches. The juice is too heavy. Anna is going to take apples.", zh: "三明治是 Jane 的媽媽做；柳橙汁太重拿不動；Anna 要帶蘋果，選 C。", tip: { en: "'So I'm going to…' gives the final plan.", zh: "So I'm going to… 後面是最後的決定。" } }
      ]
    },
    {
      id: "L5", title: "Part 5｜Listen, colour and write（聽音著色與寫字）", count: 5, audio: ["L5"], ui: "colour",
      instr: "Listen and colour and write. There is one example.",
      instrZh: "看海邊的圖，聽指示：三題要「把某樣東西塗上顏色」，兩題要「在某樣東西上寫一個字」。網頁版：選出物品的小字母（a–j），再選顏色或打字，圖會跟著變。",
      strategy: { en: "There are often two of the same thing (two birds, two fish, two towels). Listen for where it is: 'on the boat', 'in the bucket', 'the big one'. For words, check the spelling the speaker gives.", zh: "圖裡常有兩個一樣的東西（兩隻鳥、兩條魚、兩條毛巾），要聽「在哪裡」：on the boat、in the bucket、the big one。寫字題要照錄音拼出來的字母寫。" },
      example: { text: "Colour the boat blue. 船（b）已經塗成藍色了。", obj: "boat", colour: "blue" },
      colours: [["red", "紅 red"], ["blue", "藍 blue"], ["green", "綠 green"], ["yellow", "黃 yellow"], ["orange", "橘 orange"], ["purple", "紫 purple"], ["pink", "粉紅 pink"], ["brown", "咖啡 brown"], ["black", "黑 black"]],
      script: [
        ["N", "Part 5. Listen and colour and write. There is one example."],
        ["W", "Look at this picture of the beach. Would you like to colour it?"],
        ["G", "Yes, please!"],
        ["W", "OK. Can you see the boat? Colour the boat blue."],
        ["N", "Can you see the blue boat? This is an example. Now you listen and colour and write."],
        ["W", "Now find the birds. There are two birds. Colour the bird on the boat."],
        ["G", "What colour?"],
        ["W", "Make it yellow."],
        ["W", "Can you see the fish in the bucket?"],
        ["G", "The one in the red bucket?"],
        ["W", "Yes. Colour that fish orange."],
        ["G", "And the fish in the sea?"],
        ["W", "No, leave that one."],
        ["W", "Now, there's a sign next to the sea. I'd like you to write something on it."],
        ["G", "What shall I write?"],
        ["W", "Write the word 'swim'."],
        ["G", "S, W, I, M?"],
        ["W", "That's right."],
        ["W", "Look at the two towels. Colour the big towel."],
        ["G", "The towel with the girl on it?"],
        ["W", "Yes, that's the one. Colour it green."],
        ["W", "Last thing. The boy has got a white T-shirt. Write his name on it."],
        ["G", "OK. What's his name?"],
        ["W", "It's Max. M, A, X."],
        ["G", "Great. I've finished!"]
      ],
      items: [
        { n: 21, kind: "colour", obj: "birdBoat", colour: "yellow", en: "There are two birds. The bird on the boat (c) should be yellow – not the bird on the sand (g).", zh: "有兩隻鳥，要塗的是「船上的鳥」（c），塗黃色；沙灘上的鳥（g）不用塗。", tip: { en: "'On the boat' tells you which bird. Find the place word first.", zh: "on the boat 告訴你是哪一隻，先抓地點詞。" } },
        { n: 22, kind: "colour", obj: "fishBucket", colour: "orange", en: "Colour the fish in the red bucket (h) orange. 'Leave that one' means don't colour the fish in the sea (d).", zh: "把紅色水桶裡的魚（h）塗橘色。leave that one＝海裡那條（d）不要塗。", tip: { en: "'Leave it' = don't do anything to it.", zh: "leave that one 是「那個不要動」。" } },
        { n: 23, kind: "write", obj: "sign", word: "SWIM", en: "Write the word SWIM on the sign next to the sea (e). The girl spells it: S-W-I-M.", zh: "在海邊的告示牌（e）上寫 SWIM，錄音有拼出 S-W-I-M。", tip: { en: "Copy the letters you hear one by one, then read the word back.", zh: "一個字母一個字母寫下來，寫完再唸一次確認。" } },
        { n: 24, kind: "colour", obj: "towelBig", colour: "green", en: "Colour the big towel (i), the one with the girl on it, green. The small towel (j) stays white.", zh: "把大毛巾（i，女生坐在上面那條）塗綠色；小毛巾（j）不用塗。", tip: { en: "Size words (big, small, long, short) help you choose between two things.", zh: "big、small 這些大小詞，幫你在兩個一樣的東西中選對。" } },
        { n: 25, kind: "write", obj: "tshirt", word: "MAX", en: "Write the boy's name, MAX, on his T-shirt (f).", zh: "在男孩的 T 恤（f）上寫他的名字 MAX。", tip: { en: "Names start with a capital letter. On the picture you can write it in big letters: MAX.", zh: "名字開頭要大寫；在圖上可以全部用大寫寫 MAX。" } }
      ]
    }
  ]
};
