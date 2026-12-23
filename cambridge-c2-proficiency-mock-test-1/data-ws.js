/* Gary's Cambridge C2 Proficiency Mock Test 1 — Writing and Speaking. All texts and questions are original. */
window.CPE = window.CPE || {};

CPE.writing = { minutes: 90, tasks: [
  { id: "W1", title: "Part 1｜Essay（必寫，240–280 words）", type: "essay",
    prompt: "<p>Read the two texts below. Write an essay summarising and evaluating the key points from both texts. Use your own words throughout as far as possible, and include your own ideas in your answers.</p><div class='src'><b>1 Admitting what we do not know</b><p>When scientists present their findings to the public, the temptation is to strip away caveats in the name of clarity. Yet this is a false economy. Audiences are far more sophisticated than they are given credit for, and most can distinguish between a provisional conclusion and a settled fact. When experts conceal uncertainty and are later forced to revise their advice, the damage to their credibility is considerable and lasting. By contrast, those who explain openly why the evidence is incomplete, and what might change their minds, earn a durable form of trust that survives the inevitable corrections that science brings.</p></div><div class='src'><b>2 The comfort of clear answers</b><p>It is all very well to champion transparency, but in a crisis people do not want a seminar on probability; they want to know what to do. A message hedged with qualifications is easily misread as evasion, and the vacuum it leaves is swiftly filled by confident voices with no expertise whatsoever. Public health campaigns that succeed tend to issue simple, unambiguous instructions, even at the cost of some precision. Experts who insist on airing every doubt may feel they are being scrupulously honest, but they risk abandoning the very audience they set out to protect.</p></div>",
    promptZh: "閱讀以下兩篇短文，寫一篇論說文（essay），摘要並評論兩篇文章的重點。請盡量全程使用自己的話改寫，並在文中加入自己的看法。〔文章一〕〈承認我們所不知道的〉：科學家向大眾發表研究結果時，常想為了「清楚」而刪去各種但書，但這其實是因小失大。大眾遠比我們以為的更有判斷力，多數人分得清暫定結論與定論的差別。專家若隱瞞不確定性，日後又被迫修正建議，公信力將受到嚴重而長久的傷害；反之，坦白說明證據為何不完整、什麼情況會讓自己改變看法的專家，能贏得持久的信任，經得起科學必然帶來的修正。〔文章二〕〈明確答案帶來的安心〉：提倡透明固然很好，但在危機中，大家要的不是一堂機率課，而是知道該怎麼做。充滿保留語氣的訊息很容易被誤解為閃爍其詞，留下的空白很快就會被毫無專業卻語氣篤定的人填滿。成功的公共衛生宣導往往發布簡單明確的指示，即使犧牲一些精確度。堅持把每個疑慮都說出來的專家，或許自認極為誠實，卻可能拋棄了他們原本想保護的群眾。",
    checklist: [
      "是否在開頭點出兩篇文章共同的核心議題（專家該向大眾透露多少不確定性）？",
      "兩篇文章的主要論點是否都有摘要，而且用自己的話改寫、沒有整句照抄？",
      "是否「評論」而不只是「摘要」：說明你同意或質疑哪些論點、理由為何？",
      "是否加入了原文沒有的個人見解（例如：區分「指示清楚」與「理由誠實」）？",
      "是否有清楚的段落結構與結論，並使用多樣的承轉語？",
      "字數是否落在 240–280 字之間，語域維持正式、客觀？"
    ],
    strategy: {
      en: "Spend the first five minutes identifying the single issue that links both texts and the two or three key points in each. A strong essay weaves summary and evaluation together paragraph by paragraph rather than summarising everything first and adding an opinion at the end. Paraphrase rigorously: examiners notice lifted phrases immediately.",
      zh: "先花五分鐘找出兩篇文章共同的議題，以及每篇的兩到三個重點。高分作文會在每一段把「摘要」與「評論」交織在一起，而不是先全部摘要、最後才補一段意見。改寫要徹底，考官一眼就看得出照抄原文的片語。"
    },
    model: "How much uncertainty should experts reveal when they address the public? The two texts take markedly different positions on this question, although both are ultimately concerned with how scientific authority is won and lost.\n\nThe first text contends that simplifying findings by omitting caveats is short-sighted. Its author argues that ordinary people are perfectly capable of grasping that some conclusions are tentative, and that experts who hide their doubts pay a heavy price when they are eventually obliged to change course. Candour, on this view, produces a resilient kind of trust. I find this persuasive as far as it goes: credibility squandered through overconfidence is notoriously hard to recover.\n\nThe second text, however, raises a consideration that the first rather glosses over. In an emergency, it maintains, nuance can paralyse rather than inform, and an expert who equivocates simply cedes the floor to charlatans who do not. Effective campaigns, the writer observes, rely on plain directives. This is a fair point, yet it seems to conflate two quite separate things: the clarity of an instruction and the honesty of its justification. There is no reason why a clear recommendation cannot be accompanied by a frank acknowledgement that it may later be revised.\n\nIn my view, then, the dilemma the texts present is somewhat overstated. The most trustworthy communicators are those who tell people precisely what to do now while being equally precise about what remains unknown. Public confidence ultimately depends less on projecting certainty than on being seen to deal straight with people, especially when the evidence shifts.",
    modelZh: "專家在面對大眾時，應該透露多少不確定性？兩篇文章對此立場明顯不同，但兩者最終關心的都是：科學權威是如何建立、又如何失去的。\n\n第一篇文章主張，為了簡化研究結果而省略但書，是短視的做法。作者認為，一般人完全有能力理解某些結論只是暫定的；而隱藏疑慮的專家，一旦日後不得不改變立場，就會付出沉重代價。依此觀點，坦誠能帶來一種經得起考驗的信任。就其論點範圍而言，我認為頗具說服力：因過度自信而揮霍掉的公信力，向來極難挽回。\n\n然而，第二篇文章提出了第一篇有些輕描淡寫帶過的考量。作者主張，在緊急情況下，細膩的說明可能讓人無所適從，而非讓人更了解狀況；含糊其詞的專家，等於把發言權拱手讓給那些毫不含糊的江湖術士。作者也指出，有效的宣導仰賴的是直白的指令。這一點言之成理，但它似乎混淆了兩件截然不同的事：指令是否清楚，以及其理由是否誠實。一項清楚的建議，大可同時坦白承認它日後可能會修正。\n\n因此，我認為兩篇文章所呈現的兩難其實有些言過其實。最值得信賴的溝通者，是那些明確告訴大家「現在該做什麼」，同時也同樣明確說明「哪些事仍屬未知」的人。說到底，大眾的信心與其說取決於展現確定性，不如說取決於讓人看見專家是坦誠以對的，尤其是在證據改變的時候。",
    language: [
      ["take markedly different positions on", "對……立場明顯不同（取代平淡的 have different opinions）"],
      ["contend that / maintain that", "主張……（摘要作者論點時的正式動詞）"],
      ["I find this persuasive as far as it goes", "就其論點範圍而言我認為有說服力（有保留的認同）"],
      ["raise a consideration that the first glosses over", "提出另一篇輕描淡寫帶過的考量（銜接兩篇文章）"],
      ["conflate two quite separate things", "把兩件截然不同的事混為一談（精準的批判用語）"],
      ["cede the floor to", "把發言權讓給……"],
      ["the dilemma is somewhat overstated", "這個兩難有些言過其實（提出自己的折衷觀點）"],
      ["depend less on X than on Y", "與其說取決於 X，不如說取決於 Y"]
    ],
    examinerNote: {
      en: "All key points from both texts are summarised accurately in the candidate's own words, and evaluation is integrated throughout rather than tacked on at the end. The essay moves beyond the texts with an original distinction between the clarity of advice and the honesty of its justification. Language is precise and idiomatic (conflate, cede the floor, deal straight with), and cohesion is achieved naturally.",
      zh: "兩篇文章的重點都以自己的話準確摘要，評論貫穿全文而非最後才補上。作文更超越原文，提出「建議是否清楚」與「理由是否誠實」的原創區分。用語精準道地（conflate、cede the floor、deal straight with），段落銜接自然流暢。"
    }
  },
  { id: "W2", title: "Part 2｜Choose one（三選一，280–320 words）", options: [
    { id: "W2a", type: "article", label: "Question 2｜Article: Worth Saving?",
      prompt: "<p>A cultural magazine is running a series called <i>Worth Saving?</i> Readers are invited to submit articles about a traditional skill, craft or custom that is in decline. Your article should describe the tradition, explain why it has declined, and evaluate whether efforts to revive it are genuinely worthwhile or merely nostalgic.</p><p>Write your <b>article</b>.</p>",
      promptZh: "一本文化雜誌正在推出專欄《值得保存嗎？》，邀請讀者投稿，介紹一項正在沒落的傳統技藝、工藝或習俗。你的文章應描述這項傳統、說明它沒落的原因，並評估振興它的努力究竟真正有價值，還是只是懷舊。請寫一篇雜誌文章（article）。",
      checklist: [
        "是否有吸引人的標題與開頭，能抓住雜誌讀者的注意？",
        "三項任務是否都有完成：描述傳統、解釋沒落原因、評估振興是否值得？",
        "評估是否有正反兩面，而不是一味稱讚或一味否定？",
        "語氣是否生動、有個人色彩，又不失 C2 的精準度？",
        "結尾是否呼應標題或專欄名稱，留下深刻印象？",
        "字數是否落在 280–320 字之間？"
      ],
      strategy: {
        en: "An article needs a voice: open with a vivid image or a provocative question, then guide the reader through description, explanation and evaluation. Acknowledge the sceptics' view fairly before answering it, as this is what turns a pleasant description into a C2-level argument.",
        zh: "雜誌文章需要有「聲音」：用生動的畫面或引人深思的問題開場，再帶讀者依序走過描述、解釋與評估。先公平呈現懷疑者的看法再加以回應，這正是把一篇平順的描述文提升到 C2 論證層次的關鍵。"
      },
      model: "The Lost Art of the Painted Sign\n\nWalk down any high street and you will be greeted by a parade of vinyl lettering and backlit plastic, each shopfront as interchangeable as the last. Yet within living memory, many of those signs would have been painted by hand, letter by letter, by craftsmen whose names nobody recalls but whose work gave entire neighbourhoods their character.\n\nSignwriting was a demanding trade. Apprentices spent years learning to mix enamels, to judge the spacing of letters by eye and to execute a flawless curve with a single, unhesitating stroke of the brush. Ironically, it was precisely this investment of time that sealed its fate. When computer-cut vinyl arrived, it offered businesses a sign that was cheaper, quicker and, to the untrained eye, perfectly adequate. Within a generation, the profession had all but vanished.\n\nRecently, however, there has been a modest revival. Independent cafés and bookshops increasingly commission painted signs, and workshops in the craft are routinely oversubscribed. Sceptics dismiss this as nostalgia masquerading as authenticity, a fashionable aesthetic that will fade as quickly as it arrived. They have a point: a painted sign has become a marketing device, a way of telling customers that a business is artisanal and discerning.\n\nBut to leave it there would be to miss the point. A hand-painted sign bears the marks of the person who made it: the slight irregularities, the decisions about weight and flourish that no template could anticipate. In streetscapes dominated by uniformity, such signs remind us that public space can be shaped by individual skill rather than by whatever is cheapest to produce.\n\nReviving a craft will not halt the march of technology, nor should it. What it can do is ensure that a hard-won body of knowledge is not lost for want of anyone willing to learn it. That, surely, is worth saving.",
      modelZh: "手繪招牌：一門失落的藝術\n\n走在任何一條商店街上，迎面而來的都是一整排割字貼紙與背光壓克力招牌，每一家店面都和上一家一樣千篇一律。然而在不算久遠的記憶裡，這些招牌有許多是由工匠一筆一畫親手繪製的；沒有人記得這些工匠的名字，但正是他們的作品，賦予了整個街區獨特的性格。\n\n招牌繪製是一門要求嚴格的手藝。學徒得花上好幾年，學習調配琺瑯漆、用肉眼拿捏字距，以及用毫不遲疑的一筆畫出完美的弧線。諷刺的是，正是這樣的時間投資，注定了它的命運。電腦割字貼紙問世後，提供商家一種更便宜、更快速，而且在外行人眼中完全堪用的招牌。不到一個世代，這個行業幾乎消失殆盡。\n\n不過，近來出現了小規模的復興。獨立咖啡館和書店愈來愈常委託繪製手繪招牌，相關工作坊也經常額滿。懷疑者認為，這不過是披著「真實感」外衣的懷舊，是一種來得快、去得也快的流行美學。他們說得不無道理：手繪招牌已成為一種行銷手法，用來告訴顧客這家店走職人路線、品味獨到。\n\n但若只看到這一層，就錯失了重點。手繪招牌帶著創作者的痕跡：細微的不規則、對筆畫粗細與花飾的種種取捨，這些都是任何模板無法預先設想的。在被千篇一律主宰的街景中，這樣的招牌提醒我們：公共空間可以由個人技藝來形塑，而不只是取決於什麼最便宜。\n\n振興一門手藝無法阻擋科技前進的腳步，也不應該阻擋。它能做到的，是確保一套得來不易的知識，不會因為沒有人願意學而失傳。這，無疑值得保存。",
      language: [
        ["Walk down almost any high street and you will...", "祈使句開場，立刻把讀者帶進場景"],
        ["within living memory", "在仍有人記得的年代；不算久遠以前"],
        ["sealed its fate", "注定了它的命運"],
        ["had all but vanished", "幾乎完全消失（all but = almost）"],
        ["nostalgia masquerading as authenticity", "披著真實感外衣的懷舊（masquerade as 偽裝成）"],
        ["They have a point", "他們說得不無道理（先讓步再反駁）"],
        ["to leave it there would be to miss the point", "若只說到這裡就錯失重點了（轉折反駁）"],
        ["for want of", "因為缺乏……（正式用語）"]
      ],
      examinerNote: {
        en: "The article fulfils all three elements of the task and holds the reader's interest through a vivid opening, a clear narrative of decline and a balanced evaluation. Concession and rebuttal are handled with sophistication, and the ending neatly echoes the series title. Vocabulary is rich and precise (sealed its fate, masquerading, for want of) and the tone suits a cultural magazine.",
        zh: "文章完成題目的三項要求，以生動的開場、清楚的沒落脈絡與平衡的評估吸引讀者。讓步與反駁處理得相當成熟，結尾巧妙呼應專欄名稱。詞彙豐富精準（sealed its fate、masquerading、for want of），語氣也符合文化雜誌的風格。"
      }
    },
    { id: "W2b", type: "letter", label: "Question 3｜Letter: Remote working and young professionals",
      prompt: "<p>You recently read an article in a national newspaper claiming that the shift to remote and hybrid working has seriously damaged the professional development of young employees, who no longer learn by observing experienced colleagues. You decide to write a letter to the editor, responding to the points made in the article and putting forward your own views on how young professionals can best be supported.</p><p>Write your <b>letter</b>. You do not need to include postal addresses.</p>",
      promptZh: "你最近在一份全國性報紙上讀到一篇文章，主張轉向遠距與混合辦公，嚴重損害了年輕員工的職涯發展，因為他們再也無法藉由觀察資深同事來學習。你決定寫一封投書給編輯，回應該文的論點，並提出你對如何最有效支持年輕專業人士的看法。請寫一封信（letter），不需寫郵寄地址。",
      checklist: [
        "開頭是否點明你回應的是哪一篇文章，並清楚表明立場？",
        "是否具體回應原文論點（先承認合理之處，再指出盲點）？",
        "是否提出具體、可行的建議來支持年輕專業人士？",
        "語域是否為正式投書：Dear Editor / Yours faithfully，避免口語縮寫？",
        "是否結合個人經驗或觀察來增加說服力？",
        "字數是否落在 280–320 字之間？"
      ],
      strategy: {
        en: "A letter to the editor is a persuasive piece with a real addressee: state early which article you are answering and where you stand. Concede what is valid in the original argument, then reframe the issue in your own terms and finish with concrete, constructive proposals.",
        zh: "給編輯的投書是一篇有明確對象的說服性文章：開頭就要說明回應哪篇文章、立場為何。先承認原文合理之處，再用自己的角度重新框定問題，最後以具體、建設性的建議收尾。"
      },
      model: "Dear Editor,\n\nI read with considerable interest last week's article 'The Lost Apprentices', which argued that remote working has deprived a generation of young employees of the informal learning that once took place in the office. While I share the writer's concern, I believe the article mistakes a symptom for its cause.\n\nIt is undeniably true that a great deal of valuable knowledge used to be absorbed almost by osmosis: overhearing how a senior colleague defused a difficult client, or being invited along to a meeting simply to observe. Having begun my own career in an open-plan office, I can vouch for how formative such moments were. Nevertheless, it would be naïve to assume that physical proximity ever guaranteed this kind of learning. Plenty of young people in traditional offices were left to sink or swim, their questions unasked because no one seemed to have time to answer them.\n\nThe real issue, in my view, is not where people work but whether organisations treat mentoring as a genuine responsibility rather than a happy accident. When learning was left to chance, the office at least improved the odds of a fortunate encounter. Remote working has merely exposed how little deliberate thought many employers ever gave to the matter.\n\nThe remedy, therefore, lies not in herding everyone back to their desks but in making mentoring explicit. Firms could pair each new recruit with an experienced colleague, set aside time for them to shadow meetings virtually, and recognise senior staff for the time they invest in others. Several organisations I am familiar with have adopted precisely this approach, with notably positive results.\n\nYoung professionals deserve better than nostalgia for an office culture that served some of them well and failed many others. What they need is a structured commitment to their development, wherever their desk happens to be.\n\nYours faithfully,\nAlex Lin",
      modelZh: "編輯您好：\n\n我饒富興味地拜讀了上週〈失落的學徒〉一文。該文主張，遠距工作使整整一代年輕員工失去了過去在辦公室中自然發生的非正式學習。雖然我認同作者的憂慮，但我認為該文把症狀誤當成了病因。\n\n不可否認，過去確實有大量寶貴知識是在耳濡目染中吸收的：例如聽見資深同事如何化解難纏客戶的情緒，或是受邀列席會議單純觀摩。我自己的職涯正是從開放式辦公室起步，可以證明這些時刻多麼具有啟發性。然而，若以為實體上的近距離就保證能有這種學習，未免太過天真。在傳統辦公室裡，也有許多年輕人被放任自生自滅，問題始終沒有問出口，因為似乎沒有人有空回答。\n\n在我看來，真正的問題不在於人們在哪裡工作，而在於組織是否把指導後進視為真正的責任，而不是可遇不可求的巧合。當學習全憑運氣時，辦公室至少提高了幸運相遇的機率；遠距工作只不過揭露了許多雇主從未認真思考過這件事。\n\n因此，解方不在於把所有人趕回座位上，而在於讓指導制度明確化。企業可以為每位新進員工配對一位資深同事、撥出時間讓他們以線上方式旁聽會議，並肯定資深員工投注在他人身上的時間。我所熟悉的幾個機構正是採取這種做法，成效相當顯著。\n\n年輕專業人士值得擁有的，不只是對一種辦公室文化的懷舊；那種文化成就了其中一些人，卻也辜負了更多人。他們需要的是對其發展有系統的承諾，不論他們的辦公桌在哪裡。\n\n林艾力 敬上",
      language: [
        ["I read with considerable interest...", "正式投書的經典開頭"],
        ["mistakes a symptom for its cause", "把症狀誤當成病因（點出原文盲點）"],
        ["absorbed almost by osmosis", "在耳濡目染中吸收"],
        ["I can vouch for", "我可以擔保／證明……（引入個人經驗）"],
        ["left to sink or swim", "被放任自生自滅"],
        ["a happy accident", "可遇不可求的巧合"],
        ["The remedy lies not in X but in Y", "解方不在 X 而在 Y（提出建議的強力句型）"],
        ["deserve better than", "值得更好的對待，而不只是……"]
      ],
      examinerNote: {
        en: "The letter engages directly with the newspaper article, conceding its valid points before reframing the debate around deliberate mentoring. Proposals are concrete and the closing paragraph is memorable. The register is consistently appropriate for a letter to the editor, and complex ideas are expressed with precision and flair (by osmosis, sink or swim, a happy accident).",
        zh: "這封信直接回應報紙文章，先承認其合理之處，再把討論重新聚焦在「有意識的指導制度」上。建議具體，結尾段令人印象深刻。語域始終符合投書規範，複雜概念的表達精準又有文采（by osmosis、sink or swim、a happy accident）。"
      }
    },
    { id: "W2c", type: "report", label: "Question 4｜Report: Public art in neighbourhoods",
      prompt: "<p>Your city council funded a two-year programme that placed works of public art, including murals, sculptures and temporary installations, in several residential neighbourhoods. As a member of the residents' advisory panel, you have been asked to write a report for the council's arts committee. Your report should assess how successful the programme has been, identify any problems that arose, and recommend whether and how it should be continued.</p><p>Write your <b>report</b>.</p>",
      promptZh: "你所在城市的市議會資助了一項為期兩年的計畫，在數個住宅社區設置公共藝術作品，包括壁畫、雕塑與臨時裝置。身為居民諮詢小組的成員，你被要求為議會的藝術委員會撰寫一份報告。報告應評估此計畫的成效、指出過程中出現的問題，並建議是否以及如何延續此計畫。請寫一份報告（report）。",
      checklist: [
        "是否使用清楚的小標題（Introduction / Achievements / Shortcomings / Recommendations / Conclusion）？",
        "開頭是否說明報告目的與資料來源（問卷、會議、觀察）？",
        "評估成效時是否有具體證據或例子支持？",
        "是否明確指出問題，並說明其造成的影響？",
        "建議是否具體可行，且與前面指出的問題相對應？",
        "語氣是否客觀正式，字數落在 280–320 字之間？"
      ],
      strategy: {
        en: "A report is judged on clarity and usefulness to its reader: use informative headings, state your sources, and support each judgement with evidence. Make sure every recommendation answers a problem you have identified, and keep the tone impersonal and measured.",
        zh: "報告的評分重點是清楚與對讀者有用：使用資訊明確的小標題、說明資料來源，每個判斷都要有證據支持。確保每項建議都對應到你指出的問題，語氣保持客觀、穩重。"
      },
      model: "Introduction\nThis report evaluates the council's two-year Public Art in Neighbourhoods programme. It draws on a residents' survey, discussions at three community meetings and the panel's own observations, and concludes with recommendations for the scheme's future.\n\nAchievements\nBy most measures, the programme has exceeded expectations. Over two-thirds of survey respondents said that the new works had made their area feel more cared for, and several local businesses reported increased footfall near the larger murals. Particularly well received were projects in which residents collaborated with artists from the outset. The mosaic beneath the Riverside railway bridge, created with pupils from two nearby schools, has become a genuine local landmark and has so far escaped any vandalism.\n\nShortcomings\nThe scheme has not, however, been without its problems. Consultation was uneven: in two neighbourhoods, works were installed with minimal notice, and a vocal minority felt that art had been imposed on them by outsiders. Maintenance has also proved a stumbling block. Because no budget was allocated for upkeep, some temporary installations were left to deteriorate long after their intended lifespan, which undermined the very impression of civic care that the programme was designed to create.\n\nRecommendations\nOn balance, the panel strongly recommends that the programme be continued, subject to the following changes:\n• Consultation should begin at least three months before any work is commissioned, and every project should involve local residents in its design.\n• A fixed proportion of each project's budget should be ring-fenced for maintenance and, where appropriate, eventual removal.\n• Future funding should be prioritised for neighbourhoods that have so far benefited least.\n\nConclusion\nProvided these adjustments are made, the panel is confident that the scheme can build on its early success and become a lasting asset to the city as a whole.",
      modelZh: "前言\n本報告評估市議會為期兩年的「社區公共藝術計畫」。內容依據居民問卷調查、三場社區會議的討論，以及本小組的實地觀察，並在最後針對計畫的未來提出建議。\n\n成果\n從大多數指標來看，本計畫的表現都超出預期。超過三分之二的受訪居民表示，新作品讓他們的社區感覺更受到照顧；數家在地商家也反映，大型壁畫附近的人潮有所增加。特別受到好評的，是居民從一開始就與藝術家共同合作的作品。河濱鐵道橋下的馬賽克壁畫由附近兩所學校的學生共同創作，已成為名副其實的地方地標，至今也未曾遭到任何破壞。\n\n不足之處\n然而，本計畫並非毫無問題。諮詢程序參差不齊：在兩個社區中，作品幾乎未經事先通知就設置完成，一群意見強烈的少數居民認為，藝術是外人強加在他們身上的。維護工作也成為一大障礙。由於沒有編列維護預算，部分臨時裝置在預定展期結束後仍長期任其毀損，反而破壞了本計畫原本想營造的「公共關懷」形象。\n\n建議\n整體而言，本小組強烈建議延續本計畫，但須做出以下調整：\n• 任何作品委託前，至少應提前三個月展開諮詢，且每項計畫都應讓在地居民參與設計。\n• 每項計畫預算中應保留固定比例，專款用於維護，必要時也用於日後的拆除。\n• 未來經費應優先分配給至今受惠最少的社區。\n\n結論\n只要做出上述調整，本小組有信心本計畫能在初期成功的基礎上更上一層樓，成為全市的長久資產。",
      language: [
        ["This report evaluates... It draws on...", "報告開頭：說明目的與資料來源"],
        ["By most measures", "從大多數指標來看"],
        ["Particularly well received were...", "倒裝句強調：特別受好評的是……"],
        ["has not been without its problems", "並非毫無問題（委婉帶出缺點）"],
        ["proved a stumbling block", "成為一大障礙"],
        ["the panel recommends that the programme be continued", "建議句型＋假設語氣（be 原形）"],
        ["ring-fenced for", "專款專用於……"],
        ["Provided these adjustments are made", "只要做出這些調整（條件連接詞）"]
      ],
      examinerNote: {
        en: "The report is clearly organised under informative headings and fully addresses success, problems and recommendations, each supported by evidence. Recommendations map directly onto the shortcomings identified, which makes the report genuinely useful to its target reader. The impersonal register is sustained throughout, with sophisticated structures such as inversion and the subjunctive used accurately.",
        zh: "報告以資訊明確的小標題清楚組織，完整涵蓋成效、問題與建議，且各有證據支持。建議與所指出的問題一一對應，對目標讀者確實有用。全文維持客觀正式的語域，並準確運用倒裝、假設語氣等高階句構。"
      }
    }
  ] }
] };

CPE.writingCriteria = [
  ["content", "Content 內容",
    "Is everything in the answer relevant, and does it give the target reader all the information the task requires? At C2, every element of the task is covered fully and nothing irrelevant distracts.",
    "內容是否全部切題，並提供目標讀者題目要求的所有資訊？C2 程度要求完整回應每一項任務要求，且沒有任何離題內容。"],
  ["comm", "Communicative Achievement 溝通效果",
    "How skilfully the writer uses the conventions of the genre (essay, article, letter, report) to engage the reader and get both simple and complex ideas across, with a tone and register that suit the purpose throughout.",
    "作者能否純熟運用文體（論說文、文章、書信、報告）的慣例來吸引讀者，傳達簡單與複雜的想法，並全程保持符合目的的語氣與語域。"],
  ["org", "Organisation 組織",
    "How the text hangs together as a whole: ideas develop logically, paragraphs have a clear function, and a wide variety of linking and referencing devices is used so naturally that the reader barely notices them.",
    "全文是否連貫一體：想法依邏輯推進、每段功能明確，並自然運用多樣的承轉與指涉手法，讓讀者幾乎察覺不到銜接的痕跡。"],
  ["lang", "Language 語言",
    "The range, accuracy and appropriacy of vocabulary and grammar. At C2, less common lexis, idiom and complex structures are handled with ease and precision; any errors are mere slips.",
    "詞彙與文法的廣度、準確度與恰當性。C2 程度能輕鬆精準地運用較少見的詞彙、慣用語與複雜句構；即使有錯，也只是偶發的筆誤。"]
];

CPE.writingBands = [
  [5, "內容完整切題、讀者獲得充分資訊；純熟運用文體慣例吸引讀者；組織嚴謹、銜接渾然天成；詞彙與句構豐富精準、近乎零錯誤。",
    "Fully relevant and informative; genre conventions exploited with flair to hold the reader; impressively organised with seamless cohesion; wide, precise language with only occasional slips."],
  [4, "內容切題完整；有效運用文體慣例，語氣恰當；結構清楚、銜接自然；詞彙句構多樣且大致精準，錯誤極少。",
    "Relevant and complete; conventions used effectively with a consistently appropriate tone; clearly structured and well linked; varied, largely precise language with very few errors."],
  [3, "內容切題，讀者獲得所需資訊；文體與語氣大致合宜；組織良好、銜接手法多樣；能運用部分較少見詞彙與複雜句構，偶有錯誤但不影響理解。",
    "Relevant, with the reader well informed; genre and tone generally appropriate; well organised with a range of linking devices; some less common lexis and complex grammar, with errors that do not impede."],
  [2, "內容大致切題，但部分要點發展不足；文體慣例運用尚可；組織大致清楚但銜接略顯機械；語言能力達到但偶有誤用。",
    "Mostly relevant but some points underdeveloped; conventions used reasonably; generally organised though linking can be mechanical; adequate language with some inaccuracy."],
  [1, "內容有遺漏或離題，讀者僅獲得部分資訊；文體與語氣不太恰當；組織鬆散；詞彙句構有限，錯誤時而影響理解。",
    "Omissions or irrelevance leave the reader only partly informed; genre and tone often inappropriate; loosely organised; limited range with errors that sometimes obscure meaning."],
  [0, "內容完全離題或無法理解，未達 C2 任務的基本要求。",
    "Content totally irrelevant or incomprehensible; performance below the level required for the task."]
];

CPE.speakingCriteria = [
  ["gr", "Grammatical Resource 文法資源",
    "Uses a wide range of simple and complex structures flexibly, with consistent control even when speaking spontaneously about abstract topics.",
    "能靈活運用多樣的簡單與複雜句構，即使即興談論抽象話題，也能始終保持文法掌控。"],
  ["lr", "Lexical Resource 詞彙資源",
    "Draws on a broad vocabulary, including idiom and less common expressions, to convey precise shades of meaning and to discuss unfamiliar topics without hesitation.",
    "能運用廣泛的詞彙，包括慣用語與較少見的說法，傳達細微的意義差別，並能毫不遲疑地談論不熟悉的話題。"],
  ["dm", "Discourse Management 言談組織",
    "Produces extended, coherent stretches of speech that are relevant and well developed, linking ideas smoothly with a full range of cohesive devices and discourse markers.",
    "能說出切題、發展完整且連貫的長篇論述，運用各種銜接手法與言談標記，讓想法順暢串連。"],
  ["pr", "Pronunciation 發音",
    "Is easy to understand throughout; stress, rhythm and intonation are used naturally to highlight meaning and attitude, and individual sounds are articulated clearly.",
    "全程清晰易懂；能自然運用重音、節奏與語調來凸顯意義與態度，個別音素發音清楚。"],
  ["ic", "Interactive Communication 互動溝通",
    "Takes part fully and sensitively in discussion: initiates and responds, builds on what the partner says, invites their views and steers the conversation towards an outcome.",
    "能全面且細膩地參與討論：主動發起、適當回應、延伸夥伴的說法、邀請對方表達看法，並引導對話達成結論。"],
  ["ga", "Global Achievement 整體表現",
    "The examiner's overall impression of how effectively the candidate handles communication on challenging, abstract topics with flexibility, coherence and ease.",
    "考官對考生整體表現的印象：能否靈活、連貫、從容地處理具挑戰性的抽象話題溝通。"]
];

CPE.speaking = { minutes: 16, parts: [
  { id: "S1", title: "Part 1｜Interview（約 2 分鐘）", seconds: 120,
    instrZh: "主考官會先請你簡單自我介紹，再針對你的生活、經驗與看法提出幾個問題。這部分考的是你能否用自然、流暢的英語談論自己，並對假設性或意見性問題做出有深度的回應。",
    strategy: {
      en: "Answer in two to four sentences: give a direct answer, then extend it with a reason, an example or a contrast. Even simple personal questions are a chance to show natural idiom and a range of structures, so avoid one-word replies but do not deliver a rehearsed speech.",
      zh: "每題用二到四句回答：先直接回答，再以理由、例子或對比加以延伸。即使是簡單的個人問題，也是展現道地慣用語與多樣句構的機會；不要只回一個字，但也別背誦預先準備好的講稿。"
    },
    questions: [
      "Where are you from, and what do you think gives that place its particular character?",
      "How do you usually spend your time when you want to switch off completely?",
      "Is there a skill you have always wanted to master but never quite found the time for?",
      "How has the way you keep up with the news changed over the years?",
      "Do you think people today are more or less curious than previous generations? Why?",
      "If you could spend a year living in another country, where would you choose, and why?",
      "How important is it to you to have a clear plan for the next five years?",
      "What do you think will be the most significant change to everyday life in the next decade?"
    ],
    model: [
      ["Is there a skill you have always wanted to master but never quite found the time for?",
        "Calligraphy, without a doubt. I've dabbled in it on and off for years, but I've never had the patience to stick at it long enough to get beyond the basics. I suspect that's precisely why it appeals to me: it's the antithesis of the instant results we've all grown so used to.",
        "毫無疑問是書法。這些年我斷斷續續地涉獵過，卻始終沒有足夠的耐心堅持下去，一直停留在入門程度。我想這正是它吸引我的原因：它和我們早已習以為常的「立即見效」恰恰相反。"],
      ["How has the way you keep up with the news changed over the years?",
        "Quite dramatically, actually. I used to read a newspaper from cover to cover at the weekend, whereas now I tend to get my news in fragments from my phone throughout the day. I'm better informed about breaking stories, but I'm not convinced I understand them any more deeply.",
        "其實變化相當大。我以前週末會把報紙從頭讀到尾，現在則傾向整天用手機零碎地接收新聞。我對突發新聞掌握得更即時，但我不確定自己對它們的理解有沒有更深入。"],
      ["Do you think people today are more or less curious than previous generations? Why?",
        "I'd say we're just as curious, but our curiosity is more easily satisfied, which isn't necessarily a good thing. With an answer only a search away, we rarely have to sit with a question for long, and I think some of the most productive thinking happens in that state of not knowing.",
        "我認為我們一樣好奇，只是好奇心更容易被滿足，而這未必是好事。答案只要搜尋一下就有，我們很少需要和一個問題相處太久；而我認為，最有收穫的思考往往就發生在那種「還不知道」的狀態裡。"]
    ],
    language: [
      ["I've dabbled in it on and off", "我斷斷續續地涉獵過"],
      ["stick at it", "堅持下去"],
      ["the antithesis of", "……的對立面；恰恰相反"],
      ["from cover to cover", "從頭讀到尾"],
      ["I'm not convinced that...", "我不確定……（委婉表達保留）"]
    ]
  },
  { id: "S2", title: "Part 2｜Collaborative task（約 4 分鐘）", seconds: 240,
    instrZh: "主考官會給你和夥伴一組圖片。第一個問題約 1 分鐘，請針對其中兩張圖片討論；接著約 3 分鐘，兩人一起討論所有圖片並做出決定。重點在於互動：回應夥伴、提出看法、協商並達成（或同意保留）結論。",
    strategy: {
      en: "This is a conversation, not two monologues: react to your partner's ideas, build on them and ask for their opinion. Speculate rather than describe the pictures, and in the last minute steer the discussion towards a decision, even if you agree to differ.",
      zh: "這是對話，不是兩段獨白：要回應夥伴的想法、加以延伸，並詢問對方意見。重點在推測與評論，而不是描述圖片；最後一分鐘要主動把討論導向結論，即使最後是同意彼此看法不同也可以。"
    },
    pictures: [
      ["🏛️", "A museum exhibition", "博物館展覽"],
      ["📱", "Digitising old family photographs", "將老照片數位化"],
      ["🎻", "Learning a traditional instrument", "學習傳統樂器"],
      ["🏚️", "Restoring a historic building", "修復歷史建築"],
      ["👵", "Recording older people's memories", "記錄長者的口述回憶"]
    ],
    q1: "First, look at the museum exhibition and the digitised photographs. How effectively do you think each of these connects people with the past?",
    q1Zh: "首先，請看博物館展覽與老照片數位化這兩張圖。你們認為這兩種方式各自在連結人們與過去方面成效如何？",
    q2: "Now look at all the pictures. They show different ways of keeping the past alive. Talk together about how each of these approaches might engage young people with their local heritage. Then decide which approach would have the most lasting impact.",
    q2Zh: "現在請看所有圖片。這些圖片呈現了讓過去延續下去的不同方式。請一起討論每種方式可能如何讓年輕人投入在地文化遺產，然後決定哪一種方式的影響最為深遠。",
    model: [
      ["A", "Let's start with restoring a historic building. I think it has real potential, because young people can see the tangible results of their work. Would you agree?", "我們先從修復歷史建築開始吧。我認為它很有潛力，因為年輕人能看到自己努力的具體成果。你同意嗎？"],
      ["B", "Up to a point, yes. But restoration is highly specialised, so I wonder whether teenagers would be doing anything more than holding a paintbrush while experts do the real work.", "某種程度上同意。但修復工作非常專業，我懷疑青少年除了拿著刷子之外還能做什麼，真正的工作還是由專家來做。"],
      ["A", "That's a fair point. Recording older people's memories, on the other hand, is something anyone can do with a phone, and it puts young people in direct contact with living history.", "這點說得有道理。相較之下，記錄長者的回憶是任何人用手機就能做的事，而且能讓年輕人直接接觸活生生的歷史。"],
      ["B", "Absolutely, and there's an intergenerational benefit too. Older people often feel their experiences go unheard, so it cuts both ways.", "完全同意，而且還有跨世代的好處。長者常覺得自己的經歷沒人聽，所以這對雙方都有益。"],
      ["A", "What about learning a traditional instrument? It's arguably the most demanding of all of them.", "那學習傳統樂器呢？可以說這是所有方式中最需要投入的。"],
      ["B", "It is, and that's both its strength and its weakness. For the small number who stick with it, it could become a lifelong passion, but I suspect most would give up within a few weeks.", "確實如此，這既是它的優點也是缺點。少數堅持下來的人可能會發展成終身的熱情，但我猜大多數人幾週內就會放棄。"],
      ["A", "So if we're thinking about lasting impact, perhaps we should weigh depth against reach.", "所以如果我們考量的是長遠影響，或許應該在「深度」和「廣度」之間權衡。"],
      ["B", "Exactly. On that basis, I'd be inclined to go for the oral history project. It reaches the most people and the recordings themselves will outlive everyone involved.", "沒錯。依照這個標準，我傾向選擇口述歷史計畫。它能觸及最多人，而且錄音本身會比所有參與者存在得更久。"],
      ["A", "I'm with you there. It leaves a permanent record and builds relationships, which is more than an exhibition could ever achieve on its own.", "我同意你的看法。它既留下永久的紀錄，又能建立人際關係，這是單靠一場展覽永遠做不到的。"],
      ["B", "Then we're agreed: recording older people's memories.", "那我們就達成共識了：記錄長者的回憶。"]
    ],
    language: [
      ["Up to a point, yes. But...", "某種程度上同意，但……（有保留的認同）"],
      ["That's a fair point.", "這點說得有道理。"],
      ["it cuts both ways", "對雙方都有影響／有好處"],
      ["weigh depth against reach", "在深度與廣度之間權衡"],
      ["I'd be inclined to go for...", "我傾向選擇……"],
      ["I'm with you there.", "這點我同意你。"]
    ]
  },
  { id: "S3", title: "Part 3｜Long turn and discussion（約 10 分鐘）", seconds: 120,
    instrZh: "每位考生會拿到一張題卡，需獨自發言約 2 分鐘；題卡上的提示可以參考，也可以加入自己的想法。另一位考生聽完後要簡短回應主考官的追問。兩人輪流完成後，主考官會就共同主題（知識與判斷）提出較廣泛的問題進行討論。",
    strategy: {
      en: "Use the first few seconds to choose an angle and a rough structure: an opening position, two or three developed points and a conclusion. You do not have to use every prompt, but you must keep talking coherently for two minutes, so develop each idea with examples and qualifications rather than listing points.",
      zh: "利用最初幾秒決定切入角度與大致架構：開場立場、兩到三個發展完整的論點，以及結論。題卡上的提示不必全部用到，但必須連貫地說滿兩分鐘，所以每個想法都要用例子與但書加以延伸，而不是條列重點。"
    },
    cards: [
      { who: "Candidate A", q: "How important is specialist knowledge in today's world?",
        prompts: ["career prospects", "the pace of technological change", "the value of broad general knowledge"],
        followUp: "Do you think young people should be encouraged to specialise early in their education?",
        model: "Well, I'd argue that specialist knowledge has never been more valuable, but its nature is changing. In terms of career prospects, employers are clearly prepared to pay a premium for people with genuinely deep expertise, a data scientist, say, or a surgeon who has spent a decade refining one particular technique. That kind of mastery can't be acquired overnight, and it isn't easily replicated.\n\nThat said, the sheer pace of technological change complicates the picture. A specialism that's highly prized today may well be rendered obsolete within a few years, which means that narrow expertise on its own is a rather precarious foundation for a career. The specialists who thrive, as far as I can see, are the ones who keep reinventing themselves and who treat their expertise as something to be constantly updated rather than a qualification earned once and for all.\n\nAnd this is where broad general knowledge comes in. It's often dismissed as superficial, but I think it's what allows people to spot connections between fields and to communicate with colleagues outside their own discipline. Many of the most interesting breakthroughs happen precisely at those boundaries.\n\nSo, on balance, I'd say the ideal is a kind of T-shaped profile: depth in one area, combined with enough breadth to adapt and collaborate. Specialist knowledge matters enormously, but it's no longer sufficient by itself.",
        modelZh: "嗯，我認為專業知識從來沒有像現在這樣有價值，但它的本質正在改變。就職涯前景而言，雇主顯然願意為真正具備深厚專業的人付出更高的薪資，例如資料科學家，或是花了十年精進某項特定技術的外科醫師。這種精通無法一蹴可幾，也不容易被複製。\n\n話雖如此，科技變化的速度之快讓情況變得更複雜。今天備受重視的專長，很可能在幾年內就被淘汰，這意味著單憑狹隘的專業作為職涯基礎，其實相當不穩固。依我所見，能夠成功的專業人士，是那些不斷自我革新的人；他們把自己的專業視為需要持續更新的東西，而不是一次取得就一勞永逸的資格。\n\n而這正是廣博通識發揮作用的地方。通識常被貶為膚淺，但我認為正是它讓人能看出不同領域之間的關聯，並與自身專業以外的同事溝通。許多最有意思的突破，恰恰就發生在這些領域交界處。\n\n所以，整體而言，我認為理想的狀態是一種「T 型」能力組合：在一個領域有深度，同時具備足夠的廣度來適應與合作。專業知識極為重要，但光靠它已經不夠了。" },
      { who: "Candidate B", q: "To what extent should we trust our instincts when making decisions?",
        prompts: ["experience", "evidence and data", "the consequences of being wrong"],
        followUp: "Can you think of a situation in which instinct would be particularly unreliable?",
        model: "That's a fascinating question, because I think we tend to underestimate how much of what we call instinct is actually experience in disguise. An experienced firefighter, for instance, may sense that a building is about to collapse without being able to articulate why. What looks like a hunch is really the brain recognising patterns it has encountered countless times before. In situations like that, I'd say instinct deserves a great deal of trust.\n\nThe difficulty arises when we rely on instinct in areas where we have little genuine experience. Then our gut feelings are far more likely to reflect prejudice or wishful thinking. This is where evidence and data become indispensable, because they act as a check on the stories we tell ourselves. Investors, for example, often feel utterly certain about a decision, only for the figures to prove them spectacularly wrong.\n\nI suppose the other factor to weigh up is the consequences of being wrong. If I'm choosing a restaurant, it hardly matters whether I follow my instincts or not. But if a doctor is making a diagnosis, or a government is deciding on policy, the stakes are so high that intuition really ought to be tested against hard evidence before anyone acts on it.\n\nSo, to my mind, instinct is a valuable starting point, but rarely a sufficient basis for important decisions. The wisest approach is to listen to it, and then interrogate it.",
        modelZh: "這個問題很有意思，因為我認為我們往往低估了所謂的「直覺」其實有多少是經驗的偽裝。舉例來說，一位經驗豐富的消防員可能察覺到一棟建築即將倒塌，卻說不出原因。看似靈光一閃的預感，其實是大腦辨認出它曾遇過無數次的模式。在這類情境中，我認為直覺非常值得信任。\n\n問題出在我們在缺乏真正經驗的領域依賴直覺。那時候，我們的直覺反應更可能反映的是偏見或一廂情願。這正是證據和數據不可或缺的地方，因為它們能檢驗我們說給自己聽的故事。例如，投資人常對某個決定深信不疑，結果數字卻證明他們錯得離譜。\n\n我想另一個需要權衡的因素，是判斷錯誤的後果。如果我只是在選餐廳，跟不跟著直覺走幾乎無關緊要。但如果是醫師在做診斷，或政府在決定政策，牽涉的利害如此之大，在任何人據此行動之前，直覺都應該先用確切的證據加以檢驗。\n\n所以，在我看來，直覺是很有價值的起點，但很少足以作為重大決定的唯一依據。最明智的做法是：先傾聽它，再質疑它。" }
    ],
    discussion: [
      "Some people say that we live in an age in which expertise is no longer respected. Why might this be?",
      "How has easy access to information online changed what it means to be knowledgeable?",
      "Should schools focus more on teaching students how to think than on what to know?",
      "To what extent could artificial intelligence replace human judgement in professions such as medicine or law?",
      "Is it ever acceptable for experts to simplify the truth when speaking to the public?"
    ],
    discussionModel: [
      ["How has easy access to information online changed what it means to be knowledgeable?",
        "I think it's shifted the emphasis from knowing facts to knowing how to evaluate them. Being able to recall a date or a statistic is far less impressive when anyone can look it up in seconds. What really distinguishes a knowledgeable person now is the ability to judge which sources are reliable and to place information in a wider context, and that, if anything, is harder to acquire than a good memory.",
        "我認為重點已經從「知道事實」轉移到「懂得評估事實」。當任何人幾秒內就能查到，記得一個日期或統計數字就沒那麼了不起了。如今真正讓一個人顯得學識淵博的，是判斷哪些資訊來源可靠、並把資訊放進更大脈絡中理解的能力；而這種能力，說起來比好記性更難培養。"],
      ["To what extent could artificial intelligence replace human judgement in professions such as medicine or law?",
        "In narrowly defined tasks, such as spotting anomalies in a scan or sifting through thousands of legal documents, AI is already outperforming people, and I see no reason to resist that. But judgement involves more than processing information: it means weighing competing values and taking responsibility for the outcome. Until a machine can be held accountable in any meaningful sense, I think the final call should remain a human one.",
        "在定義明確的任務上，例如找出影像中的異常、或篩選數千份法律文件，人工智慧已經表現得比人更好，我認為沒有理由抗拒這一點。但判斷不只是處理資訊，還包括權衡相互衝突的價值，並為結果負責。在機器能以任何有意義的方式被究責之前，我認為最終決定權仍應掌握在人類手中。"]
    ],
    language: [
      ["That said, ...", "話雖如此……（帶出轉折）"],
      ["be rendered obsolete", "被淘汰；變得過時"],
      ["once and for all", "一勞永逸地"],
      ["experience in disguise", "偽裝起來的經驗"],
      ["act as a check on", "對……起檢驗或制衡作用"],
      ["the final call should remain a human one", "最終決定權應掌握在人類手中"]
    ]
  }
] };
