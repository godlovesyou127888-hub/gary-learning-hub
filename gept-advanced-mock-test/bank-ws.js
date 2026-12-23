/* 全民英檢高級原創模擬考 Test 1｜題庫（ws）。全部由 Gary Learning Hub 原創編寫，與 LTTC 官方試題無關。 */
window.GA_W = {
  time: 6300,
  /* 模擬評分說明（本站自編，非官方評分標準） */
  rubric: [
    [5, "完全切題：摘要精準涵蓋兩篇文章或兩張圖表的重點，個人觀點或建議清楚具體且有說服力；段落組織嚴謹、銜接自然；詞彙與句型豐富精確，幾乎沒有錯誤。"],
    [4, "切題：重點大致完整，觀點或建議清楚；組織良好、銜接大致順暢；詞彙句型有變化，偶有小錯但不影響理解。"],
    [3, "大致切題（及格）：能說明主要重點並提出觀點或建議，但部分內容不夠完整或論述較淺；組織尚可；詞彙句型較有限，有些錯誤，但整體仍可理解。"],
    [2, "部分切題：遺漏重要重點，或摘要與意見混雜不清；組織鬆散；詞彙句型簡單且錯誤頻繁，部分內容難以理解。"],
    [1, "僅略微相關：內容零碎，難以看出摘要或觀點；錯誤嚴重，大多難以理解。"],
    [0, "未作答、少於 80 字、離題、背誦套用文章，或大量照抄原文（連續超過五個字未標示引用）。"]
  ],
  tasks: [
    {
      id: "W1",
      name: "第一部分　摘要寫作",
      en: "Task 1  Summary Writing",
      minutes: 60,
      words: 250,
      how: "閱讀兩篇針對同一議題、立場不同的文章，在 60 分鐘內寫出約 250 字的英文短文：先摘要兩篇文章的主要論點，再清楚提出你自己的看法並說明理由。依官方說明，少於 80 字、離題或背誦文章不予計分；從原文連續照抄超過五個字而未標示為引用，可能導致不及格，因此務必用自己的話改寫。",
      strategy: "先花 10–12 分鐘標出兩篇各自的「主張＋2–3 個理由＋解決方案」，再用三到四段結構寫作：摘要甲、摘要乙（用對比連接詞）、個人觀點。摘要部分要改寫、不加入自己的意見，觀點段則要明確表態並給出具體理由。",
      texts: [
        {
          title: "When a Town Becomes a Theme Park",
          text: "Ten years ago, the hillside village of Lanshan was known mainly to hikers and a handful of photographers. Today, on a typical Saturday, more than twelve thousand visitors squeeze through its single lane of teahouses and souvenir stalls. For the roughly nine hundred people who still live there, the transformation has been less a blessing than a slow eviction.\n\nThe most visible cost is congestion. Residents describe waiting forty minutes for a bus that arrives already full, and ambulances that struggle to reach elderly patients because tour coaches block the only access road. Less visible, but more corrosive, is the change in the local economy. As rents rise, the pharmacy, the barber and the family-run grocery have been replaced by bubble-tea chains and shops selling identical key rings. The village still looks charming in photographs, yet it no longer meets the everyday needs of the people who give it its character.\n\nDefenders of mass tourism argue that visitors bring money. They do, but the money rarely stays. Many of the new businesses are owned by investors from outside the area, and much of the employment they offer is seasonal, poorly paid and insecure. Meanwhile, the costs of collecting litter, extra policing and repairing roads fall on the local government, and therefore on residents' taxes.\n\nSome destinations have begun to push back. A number of European cities now cap the number of cruise passengers who may come ashore each day, and several Asian heritage sites require visitors to book timed entry slots. Others charge a modest daily fee, with the revenue reserved for housing and public services. Critics call such measures elitist, but a fee of a few hundred dollars is hardly a barrier for travellers who have already paid for transport and accommodation, and a booking system simply spreads visitors more evenly across the week.\n\nThe deeper question is who a place is for. A village is not a product to be consumed until it is exhausted; it is a community with schools, elderly residents and a way of life that took generations to build. If tourism is allowed to grow without limits, the very authenticity that attracts visitors will disappear, and the crowds will eventually move on to the next undiscovered spot, leaving behind empty shops and a population that has already left.\n\nLimiting numbers is not hostility towards travellers. It is the only way to make sure there is still something worth visiting in twenty years' time.",
          tr: "十年前，山坡上的蘭山村主要只有登山客和少數攝影愛好者知道。如今，在一個普通的星期六，超過一萬兩千名遊客擠進村裡唯一一條滿是茶館與紀念品攤的小街。對仍住在那裡的大約九百名居民來說，這場轉變與其說是福氣，不如說是一場緩慢的驅逐。\n\n最明顯的代價是壅塞。居民描述，等了四十分鐘的公車到站時早已客滿；救護車也因為遊覽車堵住唯一的聯外道路，難以抵達年長病患的住處。較不明顯、卻更具侵蝕性的，是地方經濟的改變。隨著租金上漲，藥局、理髮店和家庭經營的雜貨店，被手搖飲連鎖店和販賣一模一樣鑰匙圈的商店取代。這座村子在照片裡依然迷人，卻再也無法滿足那些賦予它特色的居民的日常需求。\n\n支持大眾觀光的人主張遊客會帶來錢。確實如此，但錢很少留在當地。許多新開的店家由外地投資者擁有，提供的工作多半是季節性、低薪且不穩定的。同時，清理垃圾、增加警力和修補道路的成本落在地方政府身上，也就是落在居民所繳的稅上。\n\n有些觀光地已開始反擊。不少歐洲城市現在限制每天可上岸的郵輪旅客人數，數個亞洲的古蹟景點也要求遊客預約分時段入場。還有些地方收取少量的每日費用，並將收入專款用於住宅與公共服務。批評者說這類措施是菁英主義，但對於已經付了交通和住宿費的旅客而言，幾百元的費用很難構成障礙；而預約制度只是讓遊客在一週內分布得更平均。\n\n更深層的問題是：一個地方究竟是為誰而存在？村莊不是一件可以被消費到枯竭為止的商品；它是一個社區，有學校、有年長居民，還有花了好幾代人才建立起來的生活方式。如果放任觀光無限制成長，吸引遊客的那份道地感終將消失，人潮最後也會轉往下一個尚未被發掘的地點，只留下空蕩的店面和早已離開的居民。\n\n限制人數並不是敵視旅客。這是確保二十年後這裡仍有值得造訪之處的唯一方法。"
        },
        {
          title: "Crowds Are Not the Enemy",
          text: "For many rural towns in Taiwan, the problem is not too many visitors but too few residents. Young people leave for jobs in the cities, schools merge or close, and the average age of those who remain creeps steadily upward. Against this background, a steady stream of tourists can be the difference between a community that survives and one that quietly disappears.\n\nConsider the income that tourism generates. Even when large chains capture part of it, visitors still eat in local restaurants, stay in guesthouses run by families and buy produce directly from farmers. In several mountain townships, tourism-related work is now the main reason young adults are willing to move back home. A café or a guided-walk business may not look like a serious industry, but it allows a graduate to earn a living without leaving the place where they grew up.\n\nCalls to cap visitor numbers or impose entry fees sound reasonable, but they carry hidden costs. A daily charge may be trivial for a well-off tourist, yet it discourages students, families and older people on fixed incomes, turning shared heritage into a privilege for those who can afford it. Strict quotas are also blunt instruments: they reduce crowds on busy weekends, but they cut spending on quiet weekdays too, when local businesses need customers most.\n\nThe real issue is not the number of visitors but how they are managed. Crowding on a single famous street usually reflects poor planning rather than an absolute limit. Better public transport, park-and-ride schemes, clearly marked walking routes and information about alternative attractions can spread visitors across a much wider area. Digital tools can help as well: real-time crowd maps encourage people to arrive earlier or later, and online platforms can promote lesser-known villages nearby so that the benefits are shared rather than concentrated in one place.\n\nResidents' concerns about rising rents and disappearing shops are legitimate, but they can be addressed directly. Local governments can reserve a proportion of commercial space for everyday services, regulate short-term holiday rentals, and invest revenue from accommodation taxes in affordable housing for local workers. These targeted measures tackle the side effects of tourism without shutting the door on its benefits.\n\nUltimately, closing a town to visitors does not preserve it; it merely freezes it. Communities have always changed, and tourism, if it is carefully managed, can give them the resources to change on their own terms rather than slowly fading away.",
          tr: "對台灣許多鄉鎮而言，問題不是遊客太多，而是居民太少。年輕人到都市找工作，學校合併或廢校，留下來的人平均年齡也穩定攀升。在這樣的背景下，源源不絕的遊客，可能就是一個社區能存活下去或悄悄消失的分野。\n\n想想觀光帶來的收入。即使大型連鎖店拿走了一部分，遊客仍會在在地餐廳用餐、住進家庭經營的民宿，並直接向農民購買農產品。在幾個山區鄉鎮，與觀光相關的工作如今已是年輕人願意返鄉的主要原因。一家咖啡館或一個導覽步行團的小生意，看起來也許不像正經的產業，卻能讓一名畢業生不必離開自己成長的地方就能謀生。\n\n限制遊客人數或收取入場費的呼聲聽來合理，卻有隱藏的代價。每日收費對富裕的遊客也許微不足道，卻會讓學生、家庭和靠固定收入生活的長者卻步，把共同的文化資產變成只有負擔得起的人才能享有的特權。嚴格的配額也是很粗糙的工具：它能減少繁忙週末的人潮，但也同時減少了平日冷清時的消費，而那正是在地店家最需要客人的時候。\n\n真正的問題不在於遊客的數量，而在於如何管理他們。單一條知名老街的擁擠，通常反映的是規劃不良，而非絕對的承載上限。更好的大眾運輸、停車轉乘方案、標示清楚的步行路線，以及其他景點的資訊，都能把遊客分散到更廣的區域。數位工具也能幫上忙：即時人潮地圖鼓勵大家提早或延後抵達，線上平台則可推廣附近較不知名的村落，讓利益得以分享，而不是集中在一處。\n\n居民對租金上漲和店家消失的擔憂是合理的，但可以直接處理。地方政府可以保留一定比例的商業空間給日常生活所需的店家、規範短期度假出租，並把住宿稅的收入投入在地工作者負擔得起的住宅。這些針對性的措施能處理觀光的副作用，而不必把它帶來的好處拒於門外。\n\n說到底，對遊客關上大門並不能保存一個小鎮，只是讓它凍結而已。社區一直都在改變；觀光若經過妥善管理，就能給社區資源，讓它們依照自己的方式改變，而不是慢慢凋零。"
        }
      ],
      prompt: "Read the two articles above. Write an essay of about 250 words in which you summarise the main ideas of both articles and then give your own opinion on how small communities should respond to large numbers of tourists. Use your own words; do not copy long phrases from the articles.",
      promptZh: "閱讀上面兩篇文章，寫一篇約 250 字的短文：摘要兩篇文章的主要觀點，然後提出你自己的看法，說明小型社區應如何因應大量遊客。請用自己的話改寫，不要照抄文章中的長句。",
      plan: [
        "第一段（引言，1–2 句）：點出共同議題 the impact of mass tourism on small communities，並說明兩位作者 reach different conclusions。",
        "第二段（摘要文章一）：主張限制人數；理由是 congestion、rising rents replace essential shops、profits go to outsiders；方案是 daily caps / timed entry / a modest fee。",
        "第三段（摘要文章二，用 By contrast 開頭）：觀光是 a lifeline for ageing rural areas；收費與配額 exclude less wealthy visitors；改以 better transport、crowd information、targeted rules on rents 管理。",
        "第四段（個人觀點）：明確表態 In my opinion…，提出折衷方案：先投資交通與分散人潮，只在 peak days 實施預約，並強調 residents should have a genuine voice。",
        "最後 5 分鐘：檢查字數約 250–290、是否有連續五字以上照抄原文、時態與主詞動詞一致。"
      ],
      model: "The two articles examine the impact of mass tourism on small communities, but they reach very different conclusions about how such places should respond.\n\nThe first writer argues that unrestricted tourism gradually pushes residents out of popular villages. Overcrowded roads and buses make daily life difficult, while rising rents force out essential shops in favour of outlets aimed at visitors. Because many new businesses belong to outsiders, the writer believes that local people carry most of the costs yet enjoy few of the benefits. The proposed solution is to limit visitor numbers through daily caps, timed entry or a small charge, so that the community remains liveable.\n\nThe second writer, by contrast, regards tourism as a lifeline for rural areas that are losing their young people. In this view, visitors support family businesses and give graduates a reason to return home. The author warns that fees and quotas would exclude less wealthy travellers and hurt trade on quiet days, and recommends better transport, crowd information and targeted rules on rents and holiday lets instead.\n\nIn my opinion, both perspectives contain an important truth, but the second offers the more practical starting point. Tourism is often the only growing industry in an ageing township, so restricting it heavily would be self-defeating. However, good management alone may not be enough at the most crowded spots. I would therefore support a flexible approach: invest first in transport and in promoting nearby attractions, and introduce timed booking only on peak days where residents' safety is clearly at risk. Whatever policy is chosen, local people should have a genuine voice in shaping it, since they are the ones who live with the consequences.",
      modelZh: "這兩篇文章探討大眾觀光對小型社區的影響，但對於這些地方應如何因應，卻得出截然不同的結論。\n\n第一位作者主張，毫無限制的觀光會逐漸把居民趕出熱門村落。擁擠的道路和公車讓日常生活變得困難，而上漲的租金則迫使生活必需的店家讓位給以遊客為對象的商店。由於許多新店家屬於外地人，作者認為在地居民承擔了大部分成本，卻享受不到多少好處。他提出的解決方法是透過每日人數上限、分時段入場或小額收費來限制遊客數量，讓社區維持宜居。\n\n相較之下，第二位作者把觀光視為正在流失年輕人口的鄉村地區的生命線。依此觀點，遊客支撐了家庭經營的生意，也給了畢業生返鄉的理由。作者提醒，收費和配額會把經濟較不寬裕的旅客排除在外，並傷害平日的生意，因此建議改以更好的交通、人潮資訊，以及針對租金和度假出租的規範來因應。\n\n我認為兩種觀點都包含重要的真相，但第二種提供了更務實的起點。在高齡化的鄉鎮，觀光往往是唯一還在成長的產業，因此大幅限制它將適得其反。然而，在最擁擠的景點，光靠良好管理可能還不夠。因此我支持彈性的做法：先投資交通並推廣鄰近景點，只有在居民安全明顯受到威脅的地方，才於尖峰日實施分時預約。無論採取哪一種政策，在地居民都應該在制定過程中擁有真正的發言權，因為承受後果的正是他們。",
      phrases: [
        ["The two articles examine… but reach different conclusions", "開頭總述兩篇文章的共同議題與分歧，摘要題最穩的起手式。"],
        ["The first writer argues that…", "引述作者主張，用 argue / contend / maintain 取代單調的 say。"],
        ["By contrast, the second writer regards X as…", "轉入對立觀點，regard A as B 表示「把 A 視為 B」。"],
        ["In this view, …", "「依此觀點」，用來展開作者的理由，同時保持摘要的客觀語氣。"],
        ["carry most of the costs yet enjoy few of the benefits", "成本與利益對比的改寫句型，避免照抄原文。"],
        ["a lifeline for…", "「……的生命線」，比 very important 更精準。"],
        ["would be self-defeating", "「會適得其反」，表達反對理由的高級說法。"],
        ["I would therefore support a flexible approach:", "提出折衷立場，冒號後列出具體做法。"],
        ["where residents' safety is clearly at risk", "加上限定條件，讓論點更精確、更有說服力。"],
        ["have a genuine voice in shaping it", "「在制定過程中擁有真正的發言權」，結尾提升格局。"]
      ],
      check: [
        "兩篇文章的主張、主要理由和解決方案是否都有寫到？",
        "摘要段是否只陳述作者觀點，沒有混入自己的意見？",
        "是否有連續超過五個字照抄原文？（若有，改寫或加引號）",
        "個人觀點是否明確表態，並至少有兩個具體理由？",
        "段落之間是否使用 By contrast / However / Therefore 等連接詞？",
        "字數是否在 250 字左右（建議 250–290），沒有少於 80 字的風險？"
      ],
      tips: [
        "改寫三招：換同義詞（congestion → overcrowded roads）、換詞性（rising rents → rents rise）、換句型（主動改被動或改用名詞化）。",
        "摘要時用「作者」當主詞（The writer claims… / The author warns…），能自然區隔摘要與自己的意見，閱卷者一眼看出你理解兩篇文章。",
        "觀點段不必二選一，提出「有條件的折衷方案」（only on peak days, where…）最能展現 C1 等級的思辨與精確表達。",
        "時間分配建議：閱讀與畫重點 12 分鐘、列大綱 5 分鐘、寫作 35 分鐘、檢查 8 分鐘；寧可少寫一句，也不要留下文法錯誤。"
      ]
    },
    {
      id: "W2",
      name: "第二部分　圖表寫作",
      en: "Task 2  Chart Writing",
      minutes: 45,
      words: 250,
      how: "閱讀兩張相關的圖表，在 45 分鐘內寫出約 250 字的英文短文：說明並歸納圖表中的重要資訊，比較關鍵數據，分析可能原因，並提出解決方法或建議。依官方說明，少於 80 字、離題或背誦文章不予計分。本題圖表數據為練習用的虛構資料。",
      strategy: "不要逐一念出所有數字，先寫一句總覽（overview）點出最重要的趨勢，再挑 4–6 個最有代表性的數據做比較。後半段把「原因」和「建議」分開寫，建議用 First / Second / Finally 條列出 2–3 個具體、可執行的方案。",
      charts: [
        {
          title: "Adults Who Can Complete Online Tasks Independently, by Age Group",
          titleZh: "各年齡層能獨立完成線上事務的比例",
          type: "bar",
          unit: "% of respondents",
          labels: ["50–59", "60–69", "70–79", "80+"],
          series: [
            { name: "Make a video call", values: [88, 74, 52, 27] },
            { name: "Use online banking", values: [61, 43, 22, 8] },
            { name: "Book a medical appointment online", values: [70, 55, 34, 14] }
          ],
          source: "Fictional data for practice"
        },
        {
          title: "Adults Aged 65 and Over: Digital Training and Online Scam Exposure, 2020–2025",
          titleZh: "65 歲以上成人：數位課程參與與遭遇網路詐騙比例（2020–2025）",
          type: "line",
          unit: "% of adults aged 65+",
          labels: ["2020", "2021", "2022", "2023", "2024", "2025"],
          series: [
            { name: "Attended a digital-skills class in the past year", values: [6, 9, 13, 15, 18, 21] },
            { name: "Reported being targeted by an online scam", values: [11, 14, 19, 23, 26, 29] }
          ],
          source: "Fictional data for practice"
        }
      ],
      prompt: "The charts above show information about older adults' digital skills and their exposure to online scams in Taiwan. Write an essay of about 250 words in which you summarise the key information in the charts, make relevant comparisons, suggest possible reasons for the trends, and propose solutions to the problem.",
      promptZh: "上面的圖表呈現台灣年長者的數位能力及遭遇網路詐騙的情形。請寫一篇約 250 字的短文：歸納圖表的重要資訊、做適當比較、推測趨勢的可能原因，並針對問題提出解決方法。",
      plan: [
        "第一段（總覽）：一句話說明兩張圖的主題：older adults' digital skills and their exposure to online fraud。",
        "第二段（長條圖）：指出 ability falls sharply with age，比較 50–59 歲與 80 歲以上的 video call（88% vs 27%）與 online banking（61% vs 8%），再補一句 medical appointment（70% → 14%）。",
        "第三段（折線圖）：課程參與 rose steadily from 6% to 21%，但遭詐騙比例 climbed even faster from 11% to 29%；用 In other words 點出落差。",
        "第四段（原因）：服務大量線上化 pushed online before they feel confident；詐騙集團 deliberately target less experienced users。",
        "第五段（建議）：First 社區小班課程結合防詐；Second 保留 offline option；Finally 代間共學 intergenerational coaching；最後一句總結。"
      ],
      model: "The two charts present information about the digital skills of older adults in Taiwan and their growing exposure to online fraud.\n\nAccording to the bar chart, the ability to use online services falls sharply with age. Among people in their fifties, 88 percent can make a video call and 61 percent use online banking. For those aged 80 and above, however, these figures drop to just 27 percent and 8 percent respectively. Booking a medical appointment online follows the same pattern, declining from 70 percent to only 14 percent.\n\nThe line chart shows two trends among adults aged 65 and over between 2020 and 2025. The share who had attended a digital-skills class rose steadily from 6 percent to 21 percent. Over the same period, however, the proportion who reported being targeted by an online scam climbed even faster, from 11 percent to 29 percent. In other words, training is expanding, but not quickly enough to keep pace with the risks.\n\nSeveral factors may explain this gap. Many essential services, from banking to hospital registration, have moved online, so older people are pushed onto the internet before they feel confident there. Scammers, meanwhile, deliberately target users who are less familiar with security warnings.\n\nTo address the problem, I would recommend three measures. First, community centres and libraries should offer free, small-group classes that combine practical skills with scam awareness. Second, banks and hospitals should keep a simple offline option, such as a staffed counter or a telephone line, for those who need it. Finally, intergenerational programmes in which students coach older relatives could spread digital confidence at low cost. Together, these steps would help older citizens enjoy the benefits of technology without becoming its victims.",
      modelZh: "這兩張圖表呈現台灣年長者的數位能力，以及他們日益增加的網路詐騙風險。\n\n根據長條圖，使用線上服務的能力隨年齡急遽下降。在五十多歲的族群中，88% 能進行視訊通話，61% 會使用網路銀行。然而在 80 歲以上的族群，這兩項數字分別只剩 27% 和 8%。線上預約掛號也呈現相同模式，從 70% 降到僅 14%。\n\n折線圖顯示 2020 到 2025 年間 65 歲以上成人的兩項趨勢。參加過數位技能課程的比例從 6% 穩定上升到 21%。然而在同一期間，表示曾遭網路詐騙鎖定的比例攀升得更快，從 11% 增加到 29%。換句話說，培訓雖在擴大，速度卻不足以跟上風險的增加。\n\n有幾個因素可以解釋這個落差。從銀行業務到醫院掛號，許多必要服務都已移到線上，年長者在還沒有足夠信心之前就被迫上網。同時，詐騙集團刻意鎖定不熟悉安全警示的使用者。\n\n為了解決這個問題，我建議三項措施。第一，社區中心與圖書館應提供免費的小班課程，把實用技能和防詐意識結合在一起。第二，銀行和醫院應為有需要的人保留簡單的非線上管道，例如有專人服務的櫃台或電話專線。最後，讓學生指導家中長輩的代間學習計畫，可以用低成本擴散數位自信。綜合這些做法，就能幫助年長市民享受科技的好處，而不會淪為科技的受害者。",
      phrases: [
        ["The two charts present information about…", "圖表題開頭總述，點出兩張圖的共同主題。"],
        ["falls sharply with age", "「隨年齡急遽下降」，描述反向關係的精準說法。"],
        ["these figures drop to 27 percent and 8 percent respectively", "respectively「分別」，一次對應兩個數據，句子更精簡。"],
        ["follows the same pattern", "「呈現相同模式」，避免重複描述類似數據。"],
        ["rose steadily from 6 percent to 21 percent", "描述穩定上升，搭配 from… to… 精確標出起訖數字。"],
        ["climbed even faster", "比較兩條趨勢線的速度差異。"],
        ["not quickly enough to keep pace with…", "「速度不足以跟上……」，點出問題核心。"],
        ["Several factors may explain this gap.", "由數據轉入原因分析的過渡句，用 may 表示推測。"],
        ["To address the problem, I would recommend three measures.", "引出建議段，接著用 First / Second / Finally 條列。"],
        ["enjoy the benefits of… without becoming its victims", "結尾句型，兼顧正反兩面，收束有力。"]
      ],
      check: [
        "第一段是否有一句總覽，說明兩張圖的主題？",
        "引用的每一個數字是否都與圖表完全相符（年齡組別、年份、單位）？",
        "是否有比較（highest/lowest、faster than、respectively），而不是只列數字？",
        "原因分析是否使用推測語氣（may, might, is likely to）？",
        "是否提出 2–3 個具體、可執行的建議，並說明由誰執行？",
        "字數是否約 250 字（建議 250–290），段落是否分明？"
      ],
      tips: [
        "數字精準是圖表題的生命線：寫完逐一回頭對照圖表，年份、組別和百分比一個都不能錯。",
        "描述趨勢準備一組動詞與副詞：rise / climb / fall / drop / remain stable，搭配 sharply、steadily、slightly，避免整篇都用 increase。",
        "最有分量的是「連結兩張圖」的句子，例如指出培訓成長追不上詐騙風險，這能展現你真正理解資料，而不只是描述。",
        "建議要具體到「誰、做什麼、怎麼做」（community centres should offer free small-group classes），空泛的 The government should do more 很難拿高分。"
      ]
    }
  ]
};

window.GA_S = {
  /* 模擬評分說明（本站自編，非官方評分標準） */
  rubric: [
    [5, "完全切題，回答完整且有深度；表達流暢自然，幾乎不停頓；發音語調清晰；詞彙句型豐富精確，能靈活闡述、比較與舉例。"],
    [4, "切題且內容充實；表達大致流暢，偶有停頓；發音清楚；詞彙句型有變化，偶有小錯但不影響溝通。"],
    [3, "大致切題（及格）：能回答問題並提供部分說明或例子；有時停頓或重複；發音大致可懂；詞彙句型較有限，錯誤不至於嚴重影響溝通。"],
    [2, "回答簡短或部分離題；停頓頻繁；發音或文法錯誤常影響理解；只能使用簡單句。"],
    [1, "僅能說出零星字詞或片語，難以完成溝通。"],
    [0, "未作答或回答完全無法理解、與題目無關。"]
  ],
  parts: [
    {
      part: 1,
      name: "第一部分　暖身面談",
      en: "Part 1  Warm-up Interview",
      how: "口試全程約 25–35 分鐘，由一位口試委員與考生面談。本部分委員會詢問你的學業或工作、生活習慣、偏好與近期的改變等個人問題。官方未公布每題的準備與作答時間，本站自訂：不需準備時間，每題作答 45 秒。",
      strategy: "用「直接回答＋理由＋具體例子」的三步結構，每題說 4–6 句。即使是暖身題也要展現 C1 程度：加入一兩個精準詞彙或複句，但語氣保持自然、像聊天一樣。",
      items: [
        {
          id: "S1-01",
          q: "Could you tell me a little about what you do, and what you find most rewarding about it?",
          zh: "可以簡單談談你從事什麼工作或在學習什麼，以及其中你覺得最有成就感的是什麼嗎？",
          prep: 0,
          answer: 45,
          model: "Sure. I teach English at a primary school, and I also run a few evening classes for adults. What I find most rewarding is the moment a quiet student suddenly realises they can actually express an idea in another language. Last month, for example, a boy who had hardly spoken all term volunteered to present his project in front of the class. Moments like that remind me that teaching is less about covering the textbook and more about building confidence.",
          modelZh: "當然。我在國小教英文，晚上也開了幾堂成人班。我覺得最有成就感的，是一個安靜的學生突然發現自己真的能用另一種語言表達想法的那一刻。例如上個月，一個整學期幾乎沒開口的男孩主動要在全班面前報告他的作品。這樣的時刻提醒我，教學與其說是教完課本，不如說是建立信心。",
          tip: "先一句話說明身分，再用 What I find most rewarding is… 帶出重點，最後以一個真實小故事收尾，內容立刻具體生動。"
        },
        {
          id: "S1-02",
          q: "How do you usually spend your weekends, and has that changed in recent years?",
          zh: "你週末通常怎麼度過？這幾年有改變嗎？",
          prep: 0,
          answer: 45,
          model: "These days my weekends are fairly relaxed. On Saturday mornings I usually go hiking with a couple of friends, and in the afternoon I catch up on reading or household chores. A few years ago, though, it was completely different. I used to work on Saturdays and spend Sundays recovering in front of a screen. Since I changed jobs, I have made a point of spending more time outdoors, and I honestly feel much healthier and less stressed as a result.",
          modelZh: "最近我的週末相當輕鬆。星期六早上通常和幾個朋友去爬山，下午則看看書或做家事。不過幾年前完全不一樣。我以前星期六要上班，星期天就盯著螢幕休息恢復。換工作之後，我刻意多花時間到戶外，結果老實說覺得健康多了，壓力也小很多。",
          tip: "題目問「有沒有改變」，就要清楚對比現在與過去：These days… / A few years ago, though… / Since…，善用時態轉換展現文法掌握度。"
        },
        {
          id: "S1-03",
          q: "Do you prefer to get your news from social media or from more traditional sources? Why?",
          zh: "你比較喜歡從社群媒體還是傳統媒體獲得新聞？為什麼？",
          prep: 0,
          answer: 45,
          model: "To be honest, I use both, but for different purposes. Social media is convenient for finding out quickly what is happening, especially during something like a typhoon, when updates change by the hour. However, I do not really trust it for anything important, because so much of it is opinion or simply inaccurate. So when a story matters to me, I check a reliable newspaper website or listen to a radio news programme, where the information has at least been verified by editors.",
          modelZh: "老實說兩者我都用，但用途不同。社群媒體很方便，能快速知道發生了什麼事，尤其像颱風期間，消息每個小時都在更新。不過重要的事我不太信任它，因為上面很多內容只是意見，或根本不正確。所以當一則新聞對我很重要時，我會查看可靠的報紙網站，或聽廣播新聞節目，那裡的資訊至少經過編輯查證。",
          tip: "偏好題不一定要二選一，I use both, but for different purposes 這類有層次的回答更顯成熟，再用 However 和 So 串起理由。"
        },
        {
          id: "S1-04",
          q: "What is one habit you have changed recently, and what made you decide to change it?",
          zh: "你最近改變了哪一個習慣？是什麼讓你決定改變？",
          prep: 0,
          answer: 45,
          model: "One habit I have changed recently is checking my phone first thing in the morning. I used to scroll through messages before I had even got out of bed, and I noticed that it put me in a rushed, anxious mood for the rest of the day. What finally made me change was a week of very poor sleep. Now I leave my phone in the living room overnight and spend the first half hour making breakfast instead. It sounds small, but my mornings feel much calmer.",
          modelZh: "我最近改掉的一個習慣，是一早醒來就看手機。以前我還沒下床就開始滑訊息，後來發現這讓我整天都處於匆忙焦慮的狀態。最後促使我改變的是一整週睡得很差。現在我晚上把手機放在客廳，早上的前半小時改成做早餐。聽起來是小事，但我的早晨平靜多了。",
          tip: "依照「舊習慣→負面影響→轉捩點→新做法→結果」五步說，自然用到 used to、過去式、現在式的轉換，邏輯清楚又容易說滿時間。"
        }
      ]
    },
    {
      part: 2,
      name: "第二部分　訊息交換",
      en: "Part 2  Information Exchange",
      how: "你會拿到一張情境卡，扮演卡上的角色，口試委員會根據卡片內容提問，你需要運用、說明、比較卡上的資訊，有時也需要反過來向委員提問。在本網站上，委員的問題會以語音朗讀，請一邊看卡片一邊作答。官方未公布準備與作答時間，本站自訂：每題準備 30 秒、作答 60 秒。",
      strategy: "先快速掌握卡片上的數字、日期與條件，需要計算時把算式說出來（forty people times…），讓委員聽到你的推理。比較選項時用 whereas / while / on the other hand，並在最後給出明確建議或結論。",
      card: {
        title: "Planning a Staff Training Day",
        text: "You work in the human resources department of a company with 40 employees. Your manager has asked you to organise a one-day training workshop next month. You have found three options:\nOption A: City Conference Centre, Taipei. NT$1,200 per person, lunch included. Available on 14 or 21 March. A professional trainer teaches practical AI tools for office work.\nOption B: Mountain Retreat, Yangmingshan. NT$1,800 per person, lunch and shuttle bus included. Available on 21 March only. Outdoor team-building activities.\nOption C: In-house workshop, company meeting room. NT$600 per person, plus NT$150 per person for lunch boxes. Any date. An online trainer joins by video.",
        zh: "你在一家有 40 名員工的公司人資部門工作。主管請你籌劃下個月為期一天的培訓工作坊。你找到三個選項：\n選項 A：台北城市會議中心。每人新台幣 1,200 元，含午餐。可預約 3 月 14 日或 21 日。由專業講師教授辦公室實用的 AI 工具。\n選項 B：陽明山山中會館。每人新台幣 1,800 元，含午餐和接駁車。僅 3 月 21 日可預約。戶外團隊合作活動。\n選項 C：公司內部工作坊，地點在公司會議室。每人新台幣 600 元，另加每人 150 元的便當費。任何日期皆可。線上講師以視訊方式參與。"
      },
      items: [
        {
          id: "S2-01",
          q: "Which of the three options would be the cheapest overall, and what would the total cost be for all forty employees?",
          zh: "三個選項中，哪一個總花費最便宜？四十位員工的總費用是多少？",
          prep: 30,
          answer: 60,
          model: "The cheapest choice would be Option C, the in-house workshop. The fee is six hundred dollars per person, but we also need to add one hundred and fifty dollars for each lunch box, so that comes to seven hundred and fifty dollars per person. Multiplied by forty employees, the total would be thirty thousand New Taiwan dollars. By comparison, Option A would cost forty-eight thousand, and Option B would be the most expensive at seventy-two thousand, so Option C would save us a considerable amount.",
          modelZh: "最便宜的是選項 C，公司內部工作坊。費用是每人 600 元，但還要加上每人 150 元的便當費，所以每人是 750 元。乘以四十位員工，總費用是新台幣三萬元。相較之下，選項 A 要四萬八千元，選項 B 最貴，要七萬兩千元，所以選項 C 可以替我們省下可觀的金額。",
          tip: "注意卡片上的「附加費用」陷阱（lunch boxes 另計），把計算過程說出來，再主動比較其他選項的總價，答案會更完整。"
        },
        {
          id: "S2-02",
          q: "Some of your colleagues feel that the in-house option sounds rather dull. How would you respond to them?",
          zh: "有些同事覺得公司內部的選項聽起來有點無聊。你會如何回應他們？",
          prep: 30,
          answer: 60,
          model: "I would say that I understand their point, because staying in our own meeting room does not feel like a special day out. However, I would remind them that the main purpose of the workshop is training rather than entertainment. The in-house option is flexible, so we could choose a date that suits everyone, and the money we save could be used for something else, perhaps a team dinner afterwards. I would also suggest rearranging the room and adding some interactive activities so that it feels different from an ordinary working day.",
          modelZh: "我會說我理解他們的想法，因為待在自己的會議室，感覺不像是特別的一天。不過我會提醒他們，工作坊的主要目的是培訓而不是娛樂。內部方案很有彈性，我們可以挑大家都方便的日期，省下來的錢也可以用在其他地方，例如結束後辦一場團隊聚餐。我也會建議重新布置會議室、加入一些互動活動，讓那天感覺和平常上班不一樣。",
          tip: "回應反對意見用「同理→反駁→補救方案」：I understand their point… However… I would also suggest…，展現溝通協調能力。"
        },
        {
          id: "S2-03",
          q: "Compare Option A and Option B. Which one would you recommend to your manager, and why?",
          zh: "請比較選項 A 和選項 B。你會向主管推薦哪一個？為什麼？",
          prep: 30,
          answer: 60,
          model: "Option A focuses on practical skills, since a trainer teaches AI tools for office work, whereas Option B is more about team spirit, with outdoor activities in the mountains. Option B includes a shuttle bus, which is convenient, but it costs six hundred dollars more per person and is only available on one date. If the weather is bad, the outdoor programme could also be spoiled. On balance, I would recommend Option A. It is cheaper, it offers two possible dates, and the skills people learn will be useful long after the day itself.",
          modelZh: "選項 A 著重實用技能，由講師教授辦公室用的 AI 工具；而選項 B 比較偏向團隊精神，在山上進行戶外活動。選項 B 含接駁車，很方便，但每人貴了 600 元，而且只有一個日期可選。如果天氣不好，戶外活動也可能泡湯。綜合考量，我會推薦選項 A。它比較便宜、有兩個日期可選，而且大家學到的技能在活動結束後很久都還用得上。",
          tip: "比較題先「並列兩者特點」（whereas），再「分析優缺點」，最後用 On balance 給出明確結論並列出兩到三個理由。"
        },
        {
          id: "S2-04",
          q: "Before you make your final decision, what questions would you like to ask me, as your manager?",
          zh: "在做最後決定之前，你想問我（你的主管）哪些問題？",
          prep: 30,
          answer: 60,
          model: "I have a few questions, if that is all right. First, could you tell me what our budget is for this workshop, so I know whether Option B is realistic? Second, what is the main goal you have in mind? Is it mainly to improve people's skills, or to strengthen teamwork? Third, would it be acceptable to hold the training on a Saturday, or does it need to be on a normal working day? And finally, are there any colleagues with mobility needs that I should take into account when choosing the venue?",
          modelZh: "如果可以的話，我有幾個問題。第一，能告訴我這次工作坊的預算是多少嗎？這樣我才知道選項 B 是否可行。第二，您心目中的主要目標是什麼？主要是提升大家的技能，還是加強團隊合作？第三，培訓辦在星期六可以接受嗎？還是必須在平常的上班日？最後，有沒有行動不便的同事，是我在選擇場地時需要考慮的？",
          tip: "反問題要問「影響決策的關鍵問題」（預算、目標、日期、特殊需求），並用 First / Second / Finally 排序，同時練習禮貌的間接問句 Could you tell me…?"
        }
      ]
    },
    {
      part: 3,
      name: "第三部分　申述",
      en: "Part 3  Presentation",
      how: "你會拿到一張題目卡，先準備，再針對卡上的三個要點做一段完整的口頭申述，之後口試委員會再追問相關問題。官方未公布準備與作答時間，本站自訂：申述準備 2 分鐘、發表 3 分鐘；追問題不另給準備時間，每題作答 60 秒。",
      strategy: "準備時間只寫關鍵字，不寫完整句子：每個要點各寫一個論點和一個例子。發表時先用一句話預告結構（I'd like to talk about three things…），每個要點用 Firstly / Moving on to / Finally 清楚轉場，最後用一句總結回扣主題。",
      card: {
        title: "Living Longer: Opportunities and Challenges",
        text: "Give a short presentation on the topic of population ageing. You should talk about:\n• how the ageing of the population is changing daily life in Taiwan\n• one important challenge this creates for families or communities\n• what individuals, businesses or the government could do to respond",
        zh: "請就人口高齡化這個主題做簡短的申述。你應該談到：\n• 人口高齡化如何改變台灣的日常生活\n• 這對家庭或社區造成的一項重要挑戰\n• 個人、企業或政府可以如何因應"
      },
      items: [
        {
          id: "S3-01",
          q: "Give a three-minute presentation on how population ageing is affecting Taiwan, covering all three points on the card.",
          zh: "請針對卡片上的三個要點，做一段三分鐘的申述，說明人口高齡化如何影響台灣。",
          prep: 120,
          answer: 180,
          model: "Today I would like to talk about one of the biggest changes facing Taiwan, which is the rapid ageing of our population. I will look at how it is changing daily life, one major challenge it creates, and what we might do about it.\n\nFirst of all, the effects are already easy to see. In many neighbourhoods, the morning crowd in the park is made up almost entirely of retired people doing exercises together. Clinics and pharmacies seem to open on every corner, while some primary schools in rural areas are closing because there are simply not enough children. Even shops are adapting, with larger price labels and more seats for customers who need a rest.\n\nMoving on to the challenge, I think the most serious one is care. Many families now have one adult child looking after two or even four elderly relatives, often while working full time. In my own neighbourhood, I know a woman who leaves work early every day to take her father to rehabilitation. People like her are under enormous pressure, and some eventually give up their careers altogether, which is a loss for the whole economy.\n\nSo what can be done? I believe the response has to come from several directions at once. As individuals, we can plan earlier, by looking after our health and talking openly with our families about future care. Businesses can offer flexible hours and care leave, so that employees do not have to choose between their jobs and their parents. And the government can expand community care centres and day programmes, which allow older people to stay active and connected while giving their families a break. Community learning programmes are another good example, because they keep older adults mentally engaged and less isolated.\n\nTo sum up, an ageing society is not only a problem to be solved. Older people bring experience, time and skills that our communities badly need. If we prepare well and share the responsibility of care more fairly, living longer can become an opportunity rather than a burden. Thank you.",
          modelZh: "今天我想談台灣面臨的最大改變之一，也就是人口快速高齡化。我會探討它如何改變日常生活、它帶來的一項重大挑戰，以及我們可以怎麼因應。\n\n首先，影響其實已經顯而易見。在許多社區，早上公園裡的人潮幾乎都是一起做運動的退休人士。診所和藥局似乎每個街角都有，而一些鄉下的國小卻因為孩子實在不夠而關閉。連商店也在調整，價格標籤變大了，也多了座位給需要休息的顧客。\n\n接著談挑戰，我認為最嚴重的是照顧問題。現在許多家庭由一個成年子女照顧兩位、甚至四位長輩，而且往往同時還在全職工作。在我住的社區，我認識一位女士，她每天提早下班帶父親去做復健。像她這樣的人承受著巨大壓力，有些人最後乾脆放棄工作，這對整體經濟也是損失。\n\n那麼可以怎麼做呢？我相信因應之道必須同時從幾個方向著手。個人方面，我們可以及早規劃，照顧好自己的健康，並和家人坦誠討論未來的照顧安排。企業可以提供彈性工時和照顧假，讓員工不必在工作和父母之間二選一。政府則可以擴充社區照顧據點和日間照顧方案，讓長者保持活躍、與人連結，也讓家屬能喘口氣。社區學習課程是另一個好例子，因為它能讓長者保持頭腦活躍、減少孤立。\n\n總結來說，高齡社會不只是一個待解決的問題。長者擁有我們社區非常需要的經驗、時間和技能。如果我們做好準備，並更公平地分擔照顧責任，長壽就能成為機會，而不是負擔。謝謝。",
          tip: "開頭先預告三個重點，讓委員知道你的架構；每一段都要有「論點＋具體例子」，結尾把主題提升到「機會而非負擔」，給人深刻印象。"
        },
        {
          id: "S3-02",
          q: "Do you think older people should be encouraged to keep working after the official retirement age? Why or why not?",
          zh: "你認為應該鼓勵年長者在法定退休年齡後繼續工作嗎？為什麼？",
          prep: 0,
          answer: 60,
          model: "I think they should be encouraged, but not pressured. For many people, work provides much more than income. It gives them a routine, a sense of purpose and daily contact with others, all of which are good for both physical and mental health. Society also benefits from their experience, especially in fields that are short of staff. However, not everyone is in good health at sixty-five, and some jobs are physically demanding. So the ideal would be flexible options, such as part-time work or mentoring roles, that people can choose freely.",
          modelZh: "我認為應該鼓勵，但不應施壓。對許多人來說，工作提供的遠不只是收入。它給人規律的生活、目標感和每天與人接觸的機會，這些都對身心健康有益。社會也能從他們的經驗中受益，特別是在缺人的領域。不過，並不是每個人到六十五歲時都很健康，有些工作也很耗體力。所以最理想的是彈性的選擇，例如兼職或擔任導師的角色，讓人們自由選擇。",
          tip: "用「有條件的同意」（encouraged, but not pressured）開場，先講好處再用 However 談限制，最後提出折衷做法，答案立刻有深度。"
        },
        {
          id: "S3-03",
          q: "Some people say that technology will solve most of the problems of an ageing society. How far do you agree?",
          zh: "有人說科技能解決高齡社會的大部分問題。你同意到什麼程度？",
          prep: 0,
          answer: 60,
          model: "I agree only partly. Technology can certainly help. Devices that detect falls, video calls with doctors and apps that remind people to take their medicine can make it safer for older people to live independently. However, I do not think technology can replace human contact. Loneliness is one of the biggest problems older people face, and a robot or a screen cannot truly comfort someone. Besides, many elderly people still find new devices confusing. So technology is a useful tool, but it works best alongside caring families and well-trained care workers.",
          modelZh: "我只部分同意。科技當然能幫忙。偵測跌倒的裝置、和醫生視訊，以及提醒吃藥的應用程式，都能讓年長者更安全地獨立生活。然而，我不認為科技能取代人與人的接觸。孤獨是長者面臨的最大問題之一，機器人或螢幕無法真正安慰一個人。此外，許多長者仍然覺得新裝置很難懂。所以科技是有用的工具，但最好是搭配關心他們的家人和訓練有素的照顧人員一起發揮作用。",
          tip: "How far do you agree 類題目最適合回答 I agree only partly，先舉兩三個科技的實例，再說明它的限制，最後給出平衡的結論。"
        }
      ]
    }
  ]
};
