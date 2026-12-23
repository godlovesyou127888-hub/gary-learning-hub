/* Gary's Cambridge A2 Flyers Mock Test 1 — Reading & Writing (Parts 1–7). All texts and questions are original. */
window.FLY = window.FLY || {};
FLY.rw = {
  minutes: 40,
  parts: [
    {
      id: "P1", title: "Part 1｜Look and read. Choose the correct words（看定義寫單字）", count: 10, ui: "words",
      instr: "Look and read. Choose the correct words and write them on the lines. There is one example.",
      instrZh: "讀每句英文說明，從上面 15 個字裡選出正確的字寫在線上。有一個例題，有 4 個字用不到。拼字要正確（a／an 可寫可不寫）。",
      strategy: { en: "Find the key word in each sentence: is it a person, an animal, a place or a thing? Cross out each word after you use it. Copy the spelling from the box exactly.", zh: "先找每句的關鍵字：說的是人、動物、地方還是東西？用過的字劃掉。拼字照框框裡的抄，不要自己拼。" },
      bank: ["a museum", "the moon", "scissors", "a pilot", "gloves", "dinner", "a purse", "an octopus", "summer", "a clock", "a tent", "a dentist", "a dictionary", "a desert", "a scarf"],
      example: { text: "People go here to see old and interesting things.", answer: "a museum" },
      items: [
        { n: 1, text: "You can see this in the sky at night. It is big and round, and it isn't a star.", accept: ["the moon", "moon", "a moon"], en: "In the sky at night, big and round, not a star = the moon.", zh: "晚上在天空、又大又圓、不是星星＝月亮 the moon。", tip: { en: "'It isn't a star' is there to stop you guessing wrong.", zh: "it isn't a star 是在提醒你不要選錯。" } },
        { n: 2, text: "People use these to cut paper.", accept: ["scissors", "a scissors", "a pair of scissors"], en: "We cut paper with scissors.", zh: "剪紙用剪刀 scissors。", tip: { en: "'These' tells you the word is plural (scissors, gloves).", zh: "these 表示答案是複數字，例如 scissors、gloves。" } },
        { n: 3, text: "This person flies a plane.", accept: ["a pilot", "pilot"], en: "A pilot flies a plane. A dentist looks after teeth.", zh: "開飛機的人是機長 pilot；dentist 是牙醫。", tip: { en: "'This person' = a job word. Choose between the job words in the box.", zh: "this person 表示答案是「職業」，在框框裡的職業字中選。" } },
        { n: 4, text: "You wear these on your hands when it is cold.", accept: ["gloves", "glove", "a pair of gloves"], en: "Gloves go on your hands. A scarf goes around your neck.", zh: "戴在手上的是手套 gloves；scarf 是圍在脖子上的圍巾。", tip: { en: "Notice the body part: hands → gloves, neck → scarf.", zh: "注意身體部位：手→gloves，脖子→scarf。" } },
        { n: 5, text: "This is the meal that people eat in the evening.", accept: ["dinner", "a dinner", "the dinner"], en: "The evening meal is dinner.", zh: "晚上吃的那一餐是晚餐 dinner。", tip: { en: "Learn the meals in order: breakfast, lunch, dinner.", zh: "記住三餐順序：breakfast、lunch、dinner。" } },
        { n: 6, text: "You can carry your money in this. It is smaller than a bag.", accept: ["a purse", "purse"], en: "A small thing for money = a purse.", zh: "裝錢、比包包小的東西＝錢包 purse。", tip: { en: "'Smaller than a bag' gives the size. Picture it in your head.", zh: "smaller than a bag 告訴你大小，在腦中想像一下那個東西。" } },
        { n: 7, text: "This animal lives in the sea and it has eight long legs.", accept: ["an octopus", "octopus", "a octopus"], en: "A sea animal with eight legs = an octopus.", zh: "住在海裡、有八隻長腳＝章魚 octopus。", tip: { en: "Numbers are strong clues: eight legs → octopus.", zh: "數字是很強的線索：八隻腳→章魚。" } },
        { n: 8, text: "This is the season when it is usually very hot.", accept: ["summer", "the summer", "a summer"], en: "The hot season is summer.", zh: "通常很熱的季節是夏天 summer。", tip: { en: "Learn the four seasons: spring, summer, autumn, winter.", zh: "四季要會拼：spring、summer、autumn、winter。" } },
        { n: 9, text: "This tells you the time. You often see it on a wall.", accept: ["a clock", "clock", "the clock"], en: "A thing on the wall that tells the time = a clock.", zh: "掛在牆上、告訴你時間的東西＝時鐘 clock。", tip: { en: "A watch is on your wrist; a clock is on the wall.", zh: "戴在手上的是 watch，掛在牆上的是 clock。" } },
        { n: 10, text: "People sleep in this when they go camping.", accept: ["a tent", "tent"], en: "When you go camping, you sleep in a tent.", zh: "露營時睡在帳篷 tent 裡。", tip: { en: "The words you didn't use here are dentist, dictionary, desert and scarf. Check that each answer is used only once.", zh: "這部分沒用到的是 dentist、dictionary、desert、scarf。檢查每個字只用一次。" } }
      ]
    },
    {
      id: "P2", title: "Part 2｜Read the text and choose the best answer（對話選句）", count: 5, ui: "dialogue",
      instr: "Paul is talking to his friend Sarah about her holiday. What does Sarah say? Read the conversation and choose the best answer. Write a letter (A–H) for each answer. You do not need to use all the letters. There is one example.",
      instrZh: "Paul 在問朋友 Sarah 假期的事。每一格選出 Sarah 最適合的回答（A–H）。有三個選項用不到。",
      strategy: { en: "Read Paul's question and think about the answer type: 'Where' needs a place, 'How' needs a way, 'Was…?' needs yes or no. Also check the tense – past questions need past answers.", zh: "先看 Paul 問什麼：Where 要地點、How 要方式、Was…? 要 Yes/No 類。還要看時態：問過去的事，答案也要是過去式。" },
      example: { q: "Hi Sarah. Did you have a good holiday?", a: "Yes, it was fantastic, thanks!" },
      options: ["We went walking every day, and I climbed a really big hill.", "We went to the mountains in the north.", "Yes, but next time I want to go in winter.", "I'm going there next week.", "By train. It took six hours.", "No, I didn't take any.", "Not always. It rained on the last two days.", "It's my favourite sport."],
      items: [
        { n: 11, q: "Where did you go?", a: "B", en: "'Where' needs a place: the mountains in the north. D is about the future, so it doesn't fit 'did you go'.", zh: "Where 要回答地點：北部的山區，選 B。D 是未來式，不符合 did you go。", tip: { en: "Check the tense: 'did you go' → past answer.", zh: "看時態：did you go 要配過去式的回答。" } },
        { n: 12, q: "How did you get there?", a: "E", en: "'How did you get there?' asks about transport: by train.", zh: "How did you get there? 問交通方式：搭火車，選 E。", tip: { en: "'How did you get there?' = by car, by train, on foot…", zh: "How did you get there? 的答案常是 by train、by car、on foot。" } },
        { n: 13, q: "What did you do there?", a: "A", en: "She describes activities: walking and climbing a hill.", zh: "回答做了什麼活動：每天健行、爬了一座大山丘，選 A。", tip: { en: "'What did you do?' needs actions (verbs in the past).", zh: "What did you do? 要回答「動作」，用過去式動詞。" } },
        { n: 14, q: "Was the weather good?", a: "G", en: "'Not always' answers a yes/no question about the weather, and 'it rained' is about weather.", zh: "Not always（不一定）回答了天氣好不好，後面 it rained 也是天氣，選 G。", tip: { en: "Not every answer starts with Yes or No. 'Not always', 'Not really' also answer yes/no questions.", zh: "不是每個回答都用 Yes/No 開頭，Not always、Not really 也是。" } },
        { n: 15, q: "Would you like to go there again?", a: "C", en: "'Yes, but next time…' answers 'Would you like to go again?'. F ('I didn't take any') and H ('my favourite sport') don't fit any question.", zh: "Yes, but next time…（想，但下次想冬天去）回答了「想再去嗎」，選 C。F、H 都對不上任何問題。", tip: { en: "When you finish, read the whole conversation again. Does it sound natural?", zh: "做完把整段對話從頭讀一次，聽起來自然就對了。" } }
      ]
    },
    {
      id: "P3", title: "Part 3｜Read the story. Choose a word from the box（故事選字＋選標題）", count: 6, ui: "storybox",
      instr: "Read the story. Choose a word from the box. Write the correct word next to numbers 1–5. Then choose the best name for the story (question 6). There is one example.",
      instrZh: "讀故事，從框框裡選字填入 1–5 格（有 3 個字用不到），第 6 題選出最好的故事標題。",
      strategy: { en: "Look at the word before and after each gap. After 'a big…' you need a noun; after 'looked…' you need an adjective; after 'began to…' you need a verb. For the title, choose the one about the WHOLE story.", zh: "看空格前後：a big… 後面要名詞；looked… 後面要形容詞；began to… 後面要動詞原形。標題要選「整個故事」的重點。" },
      box: ["lake", "basket", "beautiful", "fish", "boot", "happy", "kitchen", "slowly", "cried"],
      exampleWord: "lake",
      text: "Last Saturday, Holly and her brother Tom went to the <u>&nbsp;lake&nbsp;</u> (example) with their grandfather. Grandpa carried a big {1} with sandwiches and drinks inside. When they arrived, the sun was shining and the water looked {2}. Tom sat down on a rock and began to {3}. Holly didn't want to fish, so she took photos of the ducks. Suddenly, Tom shouted, 'I've got one!' He pulled and pulled, but it wasn't a fish. It was an old {4}! Holly laughed so much that she almost fell into the water. In the end, nobody caught anything, but everyone was {5}. 'We'll come back next week,' said Grandpa, 'and bring a better fishing rod!'",
      items: [
        { n: 16, accept: ["basket"], en: "'A big ___ with sandwiches and drinks inside' needs a noun you can carry things in: basket.", zh: "a big ___ with sandwiches… inside 要一個能裝東西的名詞：籃子 basket。", tip: { en: "'A big' + noun. 'Kitchen' is a noun too, but you can't carry a kitchen!", zh: "a big 後接名詞。kitchen 也是名詞，但不能「提」一個廚房！" } },
        { n: 17, accept: ["beautiful"], en: "'The water looked ___' needs an adjective. The sun was shining, so it looked beautiful.", zh: "looked 後面接形容詞；太陽很亮，水看起來很美 beautiful。", tip: { en: "look / feel / be + adjective: looked beautiful, felt happy.", zh: "look、feel、be 後面接形容詞。" } },
        { n: 18, accept: ["fish"], en: "'Began to ___' needs a verb: began to fish. The next sentence says 'Holly didn't want to fish', which confirms it.", zh: "began to 後接動詞原形：開始釣魚 fish。下一句 Holly didn't want to fish 也證明了。", tip: { en: "The next sentence often helps you check the gap.", zh: "下一句常常可以幫你確認答案。" } },
        { n: 19, accept: ["boot"], en: "'It wasn't a fish. It was an old ___!' – a funny thing to catch: an old boot.", zh: "釣起來的不是魚，而是一隻舊靴子 boot，這是故事好笑的地方。", tip: { en: "'An old' + noun. Think: what is funny to catch?", zh: "an old 後接名詞；想想看釣到什麼東西會很好笑？" } },
        { n: 20, accept: ["happy"], en: "'Nobody caught anything, BUT everyone was ___' – 'but' shows a contrast, so it must be a good feeling: happy.", zh: "沒人釣到魚，「但是」大家都很 ___：but 表示相反，所以要填好的感覺 happy。", tip: { en: "'But' changes the direction of the sentence. Look for the opposite idea.", zh: "but 會讓句子轉彎，答案通常和前面意思相反。" } },
        { n: 21, title: true, opts: ["Tom's new fishing rod", "A funny day at the lake", "Holly's favourite ducks"], a: "B", en: "The whole story is about a funny day (the old boot, Holly laughing) at the lake. Tom doesn't have a new rod yet, and the ducks are only one small detail.", zh: "整個故事都在講湖邊有趣的一天（釣到舊靴子、Holly 笑到差點掉進水裡），選 B。Tom 還沒有新釣竿；鴨子只是小細節。", tip: { en: "A good title is about the whole story, not one small part.", zh: "好的標題要包含整個故事，不是只講一小段。" } }
      ]
    },
    {
      id: "P4", title: "Part 4｜Read the text. Choose the right words（知識短文三選一）", count: 10, ui: "cloze",
      instr: "Read the text. Choose the right words and write them on the lines. There is one example.",
      instrZh: "讀一篇介紹企鵝的短文，每一格從三個字中選出正確的一個。考的多是文法小字（介系詞、連接詞、比較級、代名詞）。",
      strategy: { en: "Read the whole sentence, not just the gap. Ask: Is it a person or a thing (who/which)? One or many (is/are)? Is there 'than' (→ -er)?", zh: "讀完整句再選，不要只看空格。問自己：是人還是東西（who／which）？單數還是複數？後面有沒有 than（→比較級 -er）？" },
      heading: "Penguins",
      exampleText: "Penguins are birds, (but) they cannot fly.",
      text: "Penguins are birds, <u>&nbsp;but&nbsp;</u> (example) they cannot fly. Most penguins live in places {1} are very cold, like Antarctica. Their bodies are covered {2} thick feathers that keep them warm. Penguins are very {3} swimmers. They can swim {4} than most fish, and they {5} their wings like arms to move through the water. Penguins eat fish and other small sea animals, and they {6} drink salty sea water. {7} the winter, some penguins walk a long way to find a safe place for their eggs. The father penguin often looks after the egg {8} the mother goes to the sea to find food. Baby penguins are grey and {9} feathers are very soft. Today, some kinds of penguins are in danger, so people are working hard {10} help them.",
      items: [
        { n: 22, opts: ["which", "who", "what"], a: "A", en: "'Places' are things, not people, so we use 'which': places which are very cold.", zh: "places 是地方（不是人），用 which 連接，選 which。", tip: { en: "People → who. Things and places → which.", zh: "人用 who；東西、地方用 which。" } },
        { n: 23, opts: ["with", "from", "at"], a: "A", en: "'Covered with' is a fixed phrase.", zh: "be covered with（被……覆蓋）是固定搭配，選 with。", tip: { en: "Learn word partners: covered with, full of, good at.", zh: "背固定搭配：covered with、full of、good at。" } },
        { n: 24, opts: ["good", "well", "best"], a: "A", en: "Before a noun (swimmers) we need an adjective: very good swimmers. 'Well' is an adverb, and 'very best' doesn't fit here.", zh: "名詞 swimmers 前要用形容詞：very good swimmers。well 是副詞；very best 在這裡不通。", tip: { en: "Adjective + noun (good swimmers). Verb + adverb (swim well).", zh: "形容詞＋名詞（good swimmers）；動詞＋副詞（swim well）。" } },
        { n: 25, opts: ["fast", "faster", "fastest"], a: "B", en: "'Than' tells you to use the comparative: faster than most fish.", zh: "後面有 than，用比較級 faster。", tip: { en: "See 'than'? Use -er or 'more'.", zh: "看到 than，就用 -er 或 more。" } },
        { n: 26, opts: ["use", "uses", "using"], a: "A", en: "The subject is 'they', so the verb is 'use' (no -s).", zh: "主詞是 they，動詞用原形 use（不加 s）。", tip: { en: "he / she / it + verb-s; I / you / we / they + verb.", zh: "he／she／it 動詞加 s；I／you／we／they 不加。" } },
        { n: 27, opts: ["can", "must", "should"], a: "A", en: "This sentence tells us what penguins are able to do: they can drink salty water. 'Must' and 'should' are for rules and advice.", zh: "這句在說企鵝「能夠」做什麼：可以喝海水，選 can。must、should 是規定和建議。", tip: { en: "can = able to; must = it's a rule; should = it's a good idea.", zh: "can＝能夠；must＝必須；should＝應該、建議。" } },
        { n: 28, opts: ["During", "While", "Since"], a: "A", en: "'During' + a noun (the winter). 'While' needs a full sentence after it.", zh: "During 後面接名詞（the winter）；While 後面要接完整句子。", tip: { en: "during + noun (during the lesson); while + sentence (while I was eating).", zh: "during＋名詞；while＋句子。" } },
        { n: 29, opts: ["while", "because of", "during"], a: "A", en: "After the gap there is a full sentence (the mother goes…), so we use 'while' = at the same time as.", zh: "空格後是完整句子（the mother goes…），用 while（當……的時候）。", tip: { en: "This gap tests the same rule as question 28 – good test writers like to do that!", zh: "這題和第 28 題考同一個規則，出題老師很喜歡這樣考！" } },
        { n: 30, opts: ["their", "they", "there"], a: "A", en: "'___ feathers' needs a possessive word: their feathers (the babies' feathers).", zh: "___ feathers 要所有格：their feathers（牠們的羽毛）。", tip: { en: "their = belongs to them; there = a place; they = the people/animals.", zh: "their＝他們的；there＝那裡；they＝他們。" } },
        { n: 31, opts: ["to", "for", "of"], a: "A", en: "'Working hard to help' – 'to' + verb shows the reason/purpose.", zh: "working hard to help them：to＋動詞表示目的，選 to。", tip: { en: "to + verb = in order to: I went to the shop to buy milk.", zh: "to＋動詞原形＝為了要……。" } }
      ]
    },
    {
      id: "P5", title: "Part 5｜Look at the pictures and read the story（讀故事完成句子）", count: 7, ui: "sentences",
      instr: "Read the story. Write some words to complete the sentences about the story. You can use 1, 2, 3 or 4 words. There is one example.",
      instrZh: "讀故事，完成下面的句子，每格可以寫 1–4 個字。答案的字都可以在故事裡找到，要拼對。",
      strategy: { en: "The sentences are in the same order as the story. Find the part of the story for each sentence and copy the words – but make sure the sentence is correct grammar when you finish. Never write more than four words.", zh: "句子的順序和故事一樣，一題一題往下找。找到後把字抄下來，但要確定填完的句子文法正確。絕對不要超過 4 個字。" },
      storyTitle: "The lost kitten",
      story: [
        "Last winter, Jack and his little sister Daisy were walking home from school when they heard a strange noise. 'Miaow!' It came from under a car. Jack looked under the car and saw a small white kitten. It was very cold, and it looked hungry.",
        "Daisy took off her scarf, and Jack put the kitten in it. They carried it home carefully. Their mum gave the kitten some warm milk, and it drank it all.",
        "'Who does it belong to?' asked Daisy. 'Let's find out,' said Mum. Jack drew some posters with a picture of the kitten on them, and Daisy wrote their phone number under the picture. They put the posters on the trees in their street.",
        "Two days later, the phone rang. It was an old lady called Mrs Grey. 'That's my kitten!' she said. 'His name is Snowball.' Mrs Grey came to their house, and she was very happy to see Snowball again. She gave the children a big box of chocolates, and she said they could visit Snowball every Saturday."
      ],
      example: { text: "Jack and Daisy were walking home from", answer: "school" },
      items: [
        { n: 32, before: "The children found the kitten under", after: ".", accept: ["a car", "the car", "a car in the street"], en: "'It came from under a car.'", zh: "原文：It came from under a car. 答案 a car。", tip: { en: "Keep the small word too: 'a car', not just 'car'.", zh: "連 a 一起寫，a car 比只寫 car 更安全。" } },
        { n: 33, before: "Daisy used her", after: "to keep the kitten warm.", accept: ["scarf"], en: "'Daisy took off her scarf, and Jack put the kitten in it.'", zh: "原文：Daisy took off her scarf…，答案 scarf。", tip: { en: "'Her' is already in the sentence, so write only 'scarf'.", zh: "句子裡已經有 her，只要寫 scarf，不要再寫 her。" } },
        { n: 34, before: "Mum gave the kitten some", after: ".", accept: ["warm milk", "milk"], en: "'Their mum gave the kitten some warm milk.'", zh: "原文：gave the kitten some warm milk，答案 warm milk。", tip: { en: "'Some' is already there. Don't write it twice.", zh: "句子裡已經有 some，不要重複寫。" } },
        { n: 35, before: "Jack drew a picture of the kitten on some", after: ".", accept: ["posters"], en: "'Jack drew some posters with a picture of the kitten on them.'", zh: "原文：Jack drew some posters…，答案 posters（要用複數）。", tip: { en: "'Some' + plural noun: posters, not poster.", zh: "some 後面接複數，要寫 posters。" } },
        { n: 36, before: "Daisy wrote", after: "on the posters.", accept: ["their phone number", "the phone number", "a phone number", "phone number", "their telephone number", "her phone number"], en: "'Daisy wrote their phone number under the picture.'", zh: "原文：Daisy wrote their phone number…，答案 their phone number（3 個字）。", tip: { en: "Count your words: 'their phone number' = 3 words. OK!", zh: "數字數：their phone number 是 3 個字，沒有超過 4 個。" } },
        { n: 37, before: "The kitten's owner phoned", after: "later.", accept: ["two days", "2 days"], en: "'Two days later, the phone rang. It was … Mrs Grey.'", zh: "原文：Two days later, the phone rang，答案 two days。", tip: { en: "'Later' is already after the gap – write only 'two days'.", zh: "later 已經在句子裡，只要寫 two days。" } },
        { n: 38, before: "Mrs Grey said the children could visit Snowball", after: ".", accept: ["every Saturday", "on Saturdays", "each Saturday", "every saturday"], en: "'She said they could visit Snowball every Saturday.'", zh: "原文最後一句：visit Snowball every Saturday，答案 every Saturday。", tip: { en: "Days of the week always start with a capital letter: Saturday.", zh: "星期幾開頭一定要大寫：Saturday。" } }
      ]
    },
    {
      id: "P6", title: "Part 6｜Read the diary and write the missing words（日記填空）", count: 5, ui: "diary",
      instr: "Read the diary and write the missing words. Write one word on each line. There is one example.",
      instrZh: "讀 Emily 的日記，每格寫一個字。沒有字可以選，要自己想（多半是 to、than、us 這種文法小字）。",
      strategy: { en: "Read the whole sentence and say it in your head. Ask: Which small word is missing? A preposition (to, at), a pronoun (us, them) or a word like 'than'? Only ONE word on each line.", zh: "把整句在心裡唸一次，想想少了哪個小字：介系詞（to、at）、代名詞（us、them），還是 than 這種字。每格只寫一個字。" },
      heading: "Saturday 14th June",
      text: "Today was my first day <u>&nbsp;at&nbsp;</u> (example) the new swimming club. I was a bit nervous, but the teacher, Mr Fox, was very kind. First, we swam two lengths of the pool {1} warm up. Then Mr Fox showed {2} how to dive. I tried it five times! The pool was much bigger {3} the one at my old school. After the lesson, my friend Ella and I {4} very hungry, so we had some pizza at the café. I'm going to go again {5} Saturday. I can't wait!",
      items: [
        { n: 39, accept: ["to"], en: "'…two lengths of the pool to warm up' – to + verb = the reason.", zh: "游兩趟「為了」暖身：to warm up，填 to。", tip: { en: "Why did they swim? To warm up. 'To' + verb gives a reason.", zh: "為什麼游？為了暖身。to＋動詞表示目的。" } },
        { n: 40, accept: ["us", "me", "them", "everyone", "everybody"], en: "'Mr Fox showed ___ how to dive' needs a person after 'showed': us (the children).", zh: "showed 後面要接「人」：showed us how to dive，填 us（me 也可以）。", tip: { en: "show + person + how to…: She showed me how to swim.", zh: "show＋人＋how to…（教某人怎麼做）。" } },
        { n: 41, accept: ["than"], en: "'Much bigger ___ the one…' – a comparative (bigger) is followed by 'than'.", zh: "bigger 是比較級，後面接 than。", tip: { en: "-er … than: taller than, bigger than.", zh: "比較級 -er 後面要接 than。" } },
        { n: 42, accept: ["were", "felt", "got"], en: "'My friend Ella and I ___ very hungry' – past tense of 'be' for two people: were.", zh: "Ella and I（兩個人）＋過去式：were very hungry，填 were（felt、got 也可以）。", tip: { en: "'Ella and I' = we → were, not was.", zh: "Ella and I＝we，be 動詞用 were，不是 was。" } },
        { n: 43, accept: ["next", "on", "this"], en: "'I'm going to go again ___ Saturday' – a future time: next Saturday.", zh: "be going to 是未來，時間用 next Saturday（下星期六），填 next（on、this 也可以）。", tip: { en: "Future plans: next week, next Saturday. Past: last week, last Saturday.", zh: "未來用 next…；過去用 last…。" } }
      ]
    }
  ],
  writing: {
    id: "P7", title: "Part 7｜Look at the three pictures. Write about this story（看三張圖寫故事）", minWords: 20,
    instr: "Look at the three pictures. Write about this story. Write 20 or more words.",
    instrZh: "看三張圖，寫一個小故事，至少 20 個字。三張圖都要寫到。",
    strategy: { en: "Write one or two sentences for each picture. Use the past tense (played, kicked, went) and words like 'One day', 'Then' and 'In the end'. 25–40 words is perfect.", zh: "每張圖寫一到兩句。用過去式（played、kicked、went），用 One day、Then、In the end 把故事串起來。寫 25–40 字最剛好。" },
    picturesZh: "圖一：哥哥和妹妹在花園踢足球；圖二：球飛過牆，掉到隔壁；圖三：隔壁的老爺爺把球還給他們，還送了一盒蛋糕。",
    checklist: ["三張圖都寫到：踢球 → 球飛過牆 → 老爺爺還球", "用過去式：played、kicked、went、gave、said", "用串連詞：One day、Then、In the end", "加一點感受：They were sad. / They were happy.", "至少 20 字（25–40 字最剛好）", "句首大寫、句尾有句點"],
    model: "One day, Sam and his little sister Kim were playing football in the garden. Then Sam kicked the ball very hard and it went over the wall. The children were sad. In the end, their old neighbour came and gave the ball back. He gave them some cakes too!",
    modelZh: "有一天，Sam 和妹妹 Kim 在花園踢足球。後來 Sam 用力一踢，球飛過了牆，孩子們很難過。最後，隔壁的老爺爺走過來把球還給他們，還送了他們一些蛋糕！",
    language: [["One day, … were playing …", "有一天，……正在……"], ["Then … kicked the ball very hard.", "然後……用力踢球。"], ["It went over the wall.", "球飛過了牆。"], ["The children were sad / worried.", "孩子們很難過／很擔心。"], ["In the end, … gave the ball back.", "最後，……把球還回來。"]],
    rubric: [
      [5, "三張圖都寫到，句子清楚，錯誤很少", "All three pictures; clear story; very few mistakes."],
      [4, "三張圖都寫到，有一些小錯但看得懂", "All three pictures; some small mistakes but easy to understand."],
      [3, "寫到兩張圖，或錯誤有時影響理解", "Two pictures, or mistakes sometimes make it hard to follow."],
      [2, "只寫到一張圖，或句子很不完整", "Only one picture, or sentences are not complete."],
      [1, "只寫了幾個字", "Only a few words."],
      [0, "沒寫或完全離題", "Nothing written or not about the pictures."]
    ]
  }
};
