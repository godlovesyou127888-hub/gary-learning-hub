/* 全民英檢初級原創模擬考 Test 1｜寫作與口說（全部自編）
   寫作單句：ans 為可接受答案（比對時忽略大小寫、多餘空白和句尾標點）；
   分數為模擬評分：完全正確 2 分、小錯 1 分、錯誤或未作答 0 分（參考 GEPT 單句寫作每題 0–2 分的做法，非官方標準）。 */
(function(G){
'use strict';
function emo(x,y,size,e){ return '<text x="'+x+'" y="'+y+'" font-size="'+size+'" dominant-baseline="central" text-anchor="middle">'+e+'</text>'; }
function lab(x,y,t,size){ return '<text x="'+x+'" y="'+y+'" font-size="'+(size||15)+'" font-weight="700" text-anchor="middle" fill="#1b2333" font-family="Nunito,Arial,sans-serif">'+t+'</text>'; }
function panel(n,body){ return '<svg viewBox="0 0 220 180" role="img" class="comic"><rect x="1" y="1" width="218" height="178" rx="12" fill="#fffdf5" stroke="#c9cfdb" stroke-width="2"/><circle cx="22" cy="22" r="14" fill="#1f4fa3"/>'+lab(22,27,n,15).replace('#1b2333','#fff')+body+'</svg>'; }

G.WRITING = {
  time: 40*60,
  parts:[
  { part:1, name:'第一部分　單句寫作', en:'Part 1  Sentence Writing', count:15,
    how:'共 15 題，分三種題型。請寫出完整的英文句子，注意大小寫、標點和拼字。每題 2 分。',
    strategy:'寫完一定要檢查四件事：句首大寫、句尾標點、動詞時態、主詞和動詞一致（三單加 s）。題目給的字一個都不能漏，也不能自己多加。',
    groups:[
    { key:'rewrite', name:'句子改寫（第 1–5 題）', how:'依照括號裡的提示改寫句子，意思要和原句一樣（或符合提示）。', items:[
      { id:'W1-01', skill:'過去式', src:'Tom plays the guitar every day.', cue:'Tom ________ yesterday.', ans:['Tom played the guitar yesterday.'],
        en:'"Yesterday" is in the past, so "plays" becomes "played". Keep "the guitar".',
        zh:'yesterday（昨天）是過去時間，plays 改成過去式 played，the guitar 要保留，every day 刪掉換成 yesterday。',
        tip:'時態改寫題只改「動詞」和「時間字」，其他字照抄，最不容易失分。'},
      { id:'W1-02', skill:'Yes/No 問句', src:'Linda is cleaning her room.', cue:'（改成疑問句）', ans:['Is Linda cleaning her room?'],
        en:'To make a question with "is", move "Is" to the front and end with a question mark.',
        zh:'有 be 動詞的句子，把 Is 移到句首，句尾改成問號。cleaning 不用變。',
        tip:'疑問句最常被扣分的是「忘了問號」和「Is 沒有大寫、Linda 卻還大寫」以外的字亂改。'},
      { id:'W1-03', skill:'How many 問句', src:'There are five students in the classroom.', cue:'How many ________?', ans:['How many students are there in the classroom?'],
        en:'"How many" + plural noun + "are there" + place? The number "five" disappears because it is the answer.',
        zh:'句型是 How many＋複數名詞＋are there＋地點？ five 是答案，所以問句裡要拿掉。',
        tip:'針對畫線部分問問題時，「答案那個字」要消失，換成疑問詞。'},
      { id:'W1-04', skill:'未來式 be going to', src:'Amy will visit her aunt tomorrow.', cue:'Amy is ________.', ans:['Amy is going to visit her aunt tomorrow.'],
        en:'"Will + verb" can be changed to "be going to + verb". The verb "visit" stays in the base form.',
        zh:'will＋原形動詞 ＝ be going to＋原形動詞。is 已經給了，後面寫 going to visit her aunt tomorrow。',
        tip:'going to 後面一定接「原形動詞」，寫成 visits 或 visiting 都會扣分。'},
      { id:'W1-05', skill:'比較級改寫', src:'Mike is taller than Sam.', cue:'Sam is ________ than Mike.', ans:['Sam is shorter than Mike.'],
        en:'If Mike is taller, then Sam is shorter. Use the opposite adjective: short → shorter.',
        zh:'Mike 比 Sam 高，換 Sam 當主詞就變成「Sam 比 Mike 矮」，用反義詞 short 的比較級 shorter。',
        tip:'主詞對調時要換「反義詞」：taller↔shorter、older↔younger、bigger↔smaller。'}
    ]},
    { key:'combine', name:'句子合併（第 6–10 題）', how:'用提示的字把兩個句子合併成一句。', items:[
      { id:'W1-06', skill:'so 連接', src:'I was tired. I went to bed early.', cue:'（so）', ans:['I was tired, so I went to bed early.','I was tired so I went to bed early.'],
        en:'"So" joins a reason and its result. Put a comma before "so".',
        zh:'so 連接「原因, so 結果」，so 前面通常加逗號。',
        tip:'so 和 because 不能同時出現在一句裡，這是初級寫作最常見的錯誤之一。'},
      { id:'W1-07', skill:'Both...and...', src:'Jenny likes cats. Her brother likes cats, too.', cue:'Both ________.', ans:['Both Jenny and her brother like cats.'],
        en:'"Both A and B" is plural, so the verb is "like", not "likes". Remove "too".',
        zh:'Both A and B 當主詞是複數，動詞要用 like 不能用 likes，而且 too 要刪掉。',
        tip:'Both...and... 後面的動詞一律用複數形，這是最常被扣分的地方。'},
      { id:'W1-08', skill:'關係代名詞 who', src:'The boy is my cousin. He is wearing a red cap.', cue:'The boy who ________.', ans:['The boy who is wearing a red cap is my cousin.'],
        en:'"Who" replaces "he". Put the clause right after "the boy", then finish with "is my cousin".',
        zh:'who 取代 He，子句 who is wearing a red cap 緊跟在 The boy 後面，最後再接 is my cousin。',
        tip:'關係子句合併：先寫被修飾的名詞＋who 子句，最後才補上原本句子的動詞。'},
      { id:'W1-09', skill:'Because 子句', src:'It rained. We stayed at home.', cue:'Because ________.', ans:['Because it rained, we stayed at home.','Because it rained we stayed at home.'],
        en:'When "Because" starts the sentence, put a comma after the reason: Because it rained, we stayed at home.',
        zh:'Because 放句首時，原因子句後面要加逗號，再接結果。',
        tip:'Because 開頭的句子不能只寫一半（Because it rained.），後面一定要接主要子句。'},
      { id:'W1-10', skill:'間接問句', src:'I don\'t know. Where does Mr. Wang live?', cue:'I don\'t know where ________.', ans:['I don\'t know where Mr. Wang lives.','I do not know where Mr. Wang lives.'],
        en:'In an indirect question, use statement order and remove "does": where Mr. Wang lives. The verb adds -s.',
        zh:'間接問句要用直述句的語順：where＋主詞＋動詞。does 要拿掉，live 變成 lives，句尾用句號。',
        tip:'間接問句口訣：「疑問詞＋主詞＋動詞」，助動詞 do/does/did 要消失，時態交給動詞。'}
    ]},
    { key:'order', name:'重組（第 11–15 題）', how:'把括號裡的字詞重新排列，寫出完整句子。題目給的字都要用到。', items:[
      { id:'W1-11', skill:'動詞＋受詞', src:'My mother ________.', cue:'（cooks / breakfast / me / for / every morning）', ans:['My mother cooks breakfast for me every morning.','Every morning my mother cooks breakfast for me.','Every morning, my mother cooks breakfast for me.'],
        en:'Order: subject + verb + thing + for + person + time. "Every morning" goes at the end.',
        zh:'語順：主詞＋動詞＋東西＋for＋人＋時間。時間 every morning 放句尾。',
        tip:'英文句子的基本順序：誰＋做什麼＋什麼東西＋給誰＋什麼時候。'},
      { id:'W1-12', skill:'疑問詞＋to V', src:'Could you ________?', cue:'（me / tell / to / how / get to / the station）', ans:['Could you tell me how to get to the station?'],
        en:'"Tell me how to get to..." is a common way to ask for directions.',
        zh:'tell me how to get to...（告訴我怎麼去…）是問路的固定句型，句尾要用問號。',
        tip:'Could you 開頭的是問句，最後一定是問號，寫成句號會被扣分。'},
      { id:'W1-13', skill:'It is＋形容詞＋to V', src:'It ________.', cue:'（to / exciting / was / watch / the game）', ans:['It was exciting to watch the game.'],
        en:'Pattern: It + be + adjective + to + verb. It was exciting to watch the game.',
        zh:'句型 It＋be＋形容詞＋to＋原形動詞：It was exciting to watch the game.（看那場比賽很刺激。）',
        tip:'看到 It 開頭、選項裡有 to 和形容詞，八成就是「It is＋形容詞＋to V」句型。'},
      { id:'W1-14', skill:'as...as 句型', src:'Sam ________.', cue:'（as / as / runs / fast / his father）', ans:['Sam runs as fast as his father.','Sam runs as fast as his father does.'],
        en:'"As + adjective/adverb + as" compares two equal things: Sam runs as fast as his father.',
        zh:'as＋副詞＋as 表示「和…一樣」。動詞 runs 先寫，再接 as fast as his father。',
        tip:'題目給兩個 as，就是 as...as 句型，兩個 as 中間只放形容詞或副詞原級。'},
      { id:'W1-15', skill:'過去進行式問句', src:'What ________?', cue:'（doing / were / at eight / you / last night）', ans:['What were you doing at eight last night?'],
        en:'Past continuous question: What + were + you + doing + time?',
        zh:'過去進行式問句：What＋were＋主詞＋V-ing＋時間？ 時間 at eight 在 last night 前面（小單位在前）。',
        tip:'兩個時間詞並列時，小的在前、大的在後：at eight last night、on Monday morning。'}
    ]}
    ]},
  { part:2, name:'第二部分　段落寫作', en:'Part 2  Paragraph Writing', count:1,
    how:'請根據三張連環圖畫，寫一篇約 50 字的英文短文，說明發生了什麼事。',
    strategy:'每張圖至少寫一到兩句，三張圖都要寫到。用 First / Then / Finally 串起來，最後加一句感想，就能有清楚的開頭、經過和結尾。時態全部用過去式。',
    comics:[
      panel('1', emo(70,92,58,'👧')+emo(150,122,34,'👛')+emo(170,48,30,'🏫')+'<line x1="20" y1="142" x2="200" y2="142" stroke="#d9c6a5" stroke-width="4"/>'+lab(110,168,'on the way home',13)),
      panel('2', emo(65,92,58,'👧')+emo(155,88,58,'👮')+emo(110,122,28,'👛')+lab(110,168,'police station',13)),
      panel('3', emo(70,95,58,'👵')+emo(150,95,58,'👧')+emo(110,45,30,'❤️')+lab(110,168,'"Thank you!"',13))
    ],
    words:'可參考的字：wallet（錢包）、on the way home（回家路上）、pick up（撿起）、police station（警察局）、owner（失主）、thank（感謝）',
    model:'Last Friday, Emma found a wallet on the street on her way home from school. There was some money in it. She did not keep it. Instead, she took the wallet to the police station. The next day, the owner, an old woman, came to thank Emma. Emma felt very happy because she did the right thing.',
    modelZh:'上週五，Emma 放學回家的路上在街上撿到一個錢包，裡面有一些錢。她沒有占為己有，而是把錢包送到警察局。隔天，失主，一位老太太，來向 Emma 道謝。Emma 覺得很開心，因為她做了對的事。',
    rubric:[
      ['5','三張圖都寫到且內容連貫；文法、拼字幾乎沒有錯誤；用了 and / so / because 等連接詞。'],
      ['4','三張圖都寫到；有少數文法或拼字錯誤，但不影響理解。'],
      ['3','內容大致完整，但有一張圖寫得太少，或錯誤較多、句子較單調。'],
      ['2','只寫到部分圖片，錯誤多，讀者需要猜意思。'],
      ['1','只有零星字詞或句子，無法表達故事。'],
      ['0','未作答，或內容與圖片無關。']
    ],
    check:['三張圖都有寫到','字數約 50 字（40–70 字都可以）','全部用過去式','每句開頭大寫、結尾有標點','用了至少一個連接詞（and / so / because / then）','最後有一句結尾或感想']
  }]
};

G.SPEAKING = {
  parts:[
  { part:1, name:'第一部分　複誦', en:'Part 1  Repeat', count:5,
    how:'每題會念一個英文句子，請仔細聽，然後跟著唸一次。每題播放兩次，聽完後有約 15 秒可以複誦。',
    strategy:'不要邊聽邊唸。先專心聽完，抓住「意思」和「句子的節奏」再開口。漏掉一個字時不要停下來，把句子說完比完美更重要。',
    items:[
      { id:'S1-01', t:'Please close the door when you leave.', zh:'離開時請關門。', tip:'注意 close 的 s 發 /z/，when you 要連起來念。'},
      { id:'S1-02', t:'My brother is going to the zoo this weekend.', zh:'我弟弟這個週末要去動物園。', tip:'going to 不要省略 to；zoo 的 oo 要拉長。'},
      { id:'S1-03', t:'Can I borrow your pencil for a minute?', zh:'我可以跟你借一下鉛筆嗎？', tip:'問句句尾語調上揚；minute 重音在第一音節 MIN-ute。'},
      { id:'S1-04', t:'We had chicken soup and rice for dinner.', zh:'我們晚餐吃雞湯和白飯。', tip:'had 的 d 要輕輕發出來，表示過去式。'},
      { id:'S1-05', t:'It usually takes me ten minutes to walk to school.', zh:'我走路上學通常要十分鐘。', tip:'這句比較長，按意群斷句：It usually takes me ／ ten minutes ／ to walk to school。'}
    ]},
  { part:2, name:'第二部分　朗讀句子與短文', en:'Part 2  Read Aloud', count:6,
    how:'先有 1 分鐘準備時間，再用約 1 分鐘把 5 個句子和 1 篇短文清楚地念出來。',
    strategy:'準備時間先找「難念的字」和句子的斷句位置。朗讀時速度放慢、咬字清楚，看到逗號稍停、句號停久一點；問句語調要上揚。',
    prep:60, speak:90,
    sentences:[
      'Where did you put my blue jacket?',
      'The museum opens at nine in the morning.',
      'Don\'t forget to bring your umbrella tomorrow.',
      'Would you like some tea or coffee?',
      'Peter and his friends played baseball after school.'
    ],
    passage:'Every Saturday, my family goes to the market near our house. My mother buys fresh fruit and vegetables, and my father looks for fish. My little sister and I always visit the bakery. The bread there is soft and warm. After shopping, we have lunch together at a small noodle shop.',
    passageZh:'每個星期六，我們全家都會去家附近的市場。媽媽買新鮮的水果和蔬菜，爸爸找魚。我和妹妹總是去麵包店，那裡的麵包又軟又熱。買完東西後，我們一起在一家小麵店吃午餐。',
    tips:['Where 開頭的問句（第 1 句）語調下降；Would you like...（第 4 句）是 Yes/No 選擇問句，tea 上揚、coffee 下降。','vegetables 念 VEJ-tuh-bulz（三個音節），bakery 重音在 BA。','played、looks、buys 的字尾音（/d/、/s/、/z/）不要吞掉。']},
  { part:3, name:'第三部分　回答問題', en:'Part 3  Answer Questions', count:7,
    how:'每題會念一個問題，聽完後請在 15 秒內用英文回答。問題播放兩次。',
    strategy:'用「完整句＋一個理由或細節」回答，例如 I like…because…。不會的字就換簡單的說法，不要沉默。15 秒大約說 2 句就足夠。',
    answer:15,
    items:[
      { id:'S3-01', q:'What do you usually do on Sunday mornings?', zh:'你星期天早上通常做什麼？', model:'I usually sleep late on Sunday mornings. Then I have breakfast with my family.', modelZh:'我星期天早上通常會睡晚一點，然後和家人吃早餐。', tip:'問 usually 就用現在簡單式回答，加一個時間順序（Then…）更完整。'},
      { id:'S3-02', q:'What is your favorite food? Why?', zh:'你最喜歡的食物是什麼？為什麼？', model:'My favorite food is beef noodles, because they are hot and delicious. My dad often cooks them for me.', modelZh:'我最喜歡牛肉麵，因為又熱又好吃。我爸爸常煮給我吃。', tip:'有 Why 的題目一定要用 because 回答理由，沒回答理由會被扣分。'},
      { id:'S3-03', q:'How do you go to school every day?', zh:'你每天怎麼去上學？', model:'I go to school by bus. It takes about twenty minutes.', modelZh:'我搭公車上學，大約要二十分鐘。', tip:'by bus / by MRT / on foot 前面不用加 the；再補一句花多少時間。'},
      { id:'S3-04', q:'Who is your best friend? Tell me about him or her.', zh:'你最好的朋友是誰？說說看他／她。', model:'My best friend is Annie. She is funny and kind, and we often play badminton together.', modelZh:'我最好的朋友是 Annie，她很有趣又善良，我們常一起打羽毛球。', tip:'描述人可以用「外表或個性＋一起做的事」兩個重點。'},
      { id:'S3-05', q:'What did you do last weekend?', zh:'你上個週末做了什麼？', model:'Last weekend I went to the beach with my cousins. We swam and ate ice cream.', modelZh:'上週末我和表兄弟姊妹去海邊，我們游泳還吃了冰淇淋。', tip:'last weekend 問過去，動詞全部用過去式：went、swam、ate。'},
      { id:'S3-06', q:'Do you like rainy days? Why or why not?', zh:'你喜歡下雨天嗎？為什麼？', model:'No, I don\'t. On rainy days I can\'t play outside, and my shoes always get wet.', modelZh:'不喜歡。下雨天我不能在外面玩，而且鞋子總是會濕掉。', tip:'Yes/No 問句先清楚回答 Yes, I do. / No, I don\'t.，再給理由。'},
      { id:'S3-07', q:'Your friend is sick and can\'t go to school today. What will you say to him or her?', zh:'你的朋友生病了，今天不能上學，你會對他／她說什麼？', model:'I will say, "I\'m sorry you are sick. Take care and get well soon. I can bring you the homework."', modelZh:'我會說：「很遺憾你生病了，好好照顧自己，早日康復。我可以幫你帶功課。」', tip:'情境題直接「用說的」回應：Get well soon. / Take care. 再加一句你可以幫忙的事。'}
    ]}
  ],
  rubric:[
    ['5','發音、語調正確，說話流利；回答切題、完整，幾乎沒有文法錯誤。'],
    ['4','發音和語調大致正確，偶有停頓；回答切題，有少數錯誤但不影響理解。'],
    ['3','發音或語調有些錯誤，停頓較多；回答簡短，但聽得懂。'],
    ['2','錯誤多、常停頓，只能說出片段，聽者需要猜意思。'],
    ['1','只能說出零星字詞。'],
    ['0','未作答或無法理解。']
  ]
};
})(window);
