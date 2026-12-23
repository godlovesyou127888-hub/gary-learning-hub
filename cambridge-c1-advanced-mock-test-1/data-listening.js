/* Gary's Cambridge C1 Advanced Mock Test 1 — Listening. All texts and questions are original. */
var CAE = window.CAE = window.CAE || {};
CAE.listening = {
  minutes: 40,
  parts: [
    {
      id: "L1",
      title: "Part 1｜Multiple choice（三段短對話選擇）",
      instr: "You will hear three different extracts. For questions 1–6, choose the answer (A, B or C) which fits best according to what you hear. There are two questions for each extract.",
      instrZh: "你將聽到三段不同的對話。第 1–6 題，請根據所聽到的內容選出最適合的答案（A、B 或 C）。每段對話有兩題，每段播放兩次。",
      strategy: {
        en: "Read the question stems before each extract and underline whose opinion is being asked about, the man's, the woman's or both. Speakers often mention an idea only to reject it, so listen for contrast signals such as 'it's not that', 'but' and 'what really' before you choose. Questions about agreement need evidence from both speakers, for example 'That's exactly what bothered me'.",
        zh: "每段播放前先讀題幹，圈出問的是男生、女生還是兩人共同的看法。說話者常先提一個想法再否定它，所以要特別注意 'it's not that'、'but'、'what really' 這類轉折訊號再作答。問「兩人都同意什麼」的題目，必須聽到雙方的證據，例如 'That's exactly what bothered me'。"
      },
      gist: {
        en: "Extract 1: two friends compare their experiences of wearing a fitness tracker. Extract 2: a former accountant explains why she became a furniture restorer and what surprised her. Extract 3: two theatre critics discuss a stage adaptation of a much-loved novel.",
        zh: "第一段：兩位朋友比較配戴運動手環的經驗。第二段：一位前會計師說明自己為何轉行修復古董家具，以及出乎意料的挑戰。第三段：兩位劇評人討論一部改編自知名小說的舞台劇。"
      },
      extracts: [
        {
          key: "L1E1",
          intro: "You hear two friends talking about wearing a fitness tracker.",
          script: [
            ["F", "So, are you still wearing that fitness band you were so excited about?"],
            ["M", "Er, technically, yes. It's on my wrist, as you can see. But I've stopped looking at it, which I suppose rather defeats the purpose."],
            ["F", "Why? You were raving about it a couple of months ago."],
            ["M", "I know, I know. And it's not that the data's inaccurate. People kept warning me about that, but actually it seems pretty reliable. It's more that I started walking to please the thing, rather than because I wanted to. I'd be pacing round the kitchen at eleven at night just to hit ten thousand steps. And at some point I thought, hang on, this is a bit absurd."],
            ["F", "Mm, I had the opposite experience. I resisted for ages, because I assumed it would turn me into one of those people who talk about their resting heart rate at dinner parties."],
            ["M", "Which you now do."],
            ["F", "Only to you! No, but what won me over was the sleep tracking. I'd always told myself I was getting a solid seven hours, and it turned out to be closer to five and a half. That was a genuine wake-up call, if you'll forgive the pun. I've completely changed my evenings because of it."],
            ["M", "Well, that's fair enough. Maybe I just need to switch off the step counter and keep the rest."],
            ["F", "That's what I'd do. Use it for information, not instructions."]
          ],
          items: [
            {
              n: 1,
              q: "Why has the man stopped paying attention to his fitness tracker?",
              opts: [
                "He has doubts about the accuracy of its figures.",
                "He felt it was controlling his behaviour in a ridiculous way.",
                "He has lost interest now that it is no longer new."
              ],
              a: "B",
              en: "He says he 'started walking to please the thing, rather than because I wanted to' and calls pacing the kitchen at night 'a bit absurd', so the device was controlling him in a ridiculous way. A is rejected directly: 'it's not that the data's inaccurate'. C is suggested by 'raving about it a couple of months ago', but he never says the novelty wore off.",
              zh: "男生說自己「started walking to please the thing, rather than because I wanted to」（走路是為了討好那個手環，而不是自己想走），還說半夜在廚房踱步湊步數「a bit absurd」（有點荒謬），所以答案是 B：手環以可笑的方式控制了他的行為。A 被他直接否定：「it's not that the data's inaccurate」。C 只是從「兩個月前還很興奮」推測出來的，他從未說新鮮感消失了。",
              tip: {
                en: "'It's not that X, it's more that Y' is a classic C1 signal: X is the distractor, Y is the answer.",
                zh: "「It's not that X, it's more that Y」是 C1 經典句型：X 是陷阱，Y 才是答案。"
              }
            },
            {
              n: 2,
              q: "What does the woman say about using her tracker?",
              opts: [
                "It showed her she had been deceiving herself about a habit.",
                "It has made her more competitive with her friends.",
                "It has turned her into the kind of person she feared becoming."
              ],
              a: "A",
              en: "She 'always told myself I was getting a solid seven hours' but it 'turned out to be closer to five and a half', so the tracker revealed a self-deception. C is the fear she had before ('I assumed it would turn me into one of those people'), and her joke 'Only to you!' shows it has not really happened. Nothing is said about competing with friends.",
              zh: "她說「I'd always told myself I was getting a solid seven hours」，結果「closer to five and a half」，表示手環揭穿了她對自己睡眠習慣的自我欺騙，答案是 A。C 是她「使用前」的擔心（I assumed it would turn me into one of those people），而「Only to you!」的玩笑說明這並沒有真的發生。B「和朋友比較競爭」完全沒有提到。",
              tip: {
                en: "'I'd always told myself...' means the speaker now knows it was not true; it signals a corrected belief.",
                zh: "「I'd always told myself...」表示說話者現在知道那不是真的，是「原本的認知被糾正」的訊號。"
              }
            }
          ]
        },
        {
          key: "L1E2",
          intro: "You hear a woman telling a friend about changing career from accountancy to furniture restoration.",
          script: [
            ["M", "I still can't quite picture you in a workshop, Clare. Wasn't it spreadsheets and quarterly reports until last year?"],
            ["F", "It was. And people assume I was burnt out, or that I'd had some sort of crisis, but it really wasn't like that. I was good at the job, and I didn't hate it. What happened was that I restored an old writing desk for my sister, just as a favour, and halfway through I realised I hadn't checked the time for about six hours. I honestly couldn't remember the last time work had done that to me."],
            ["M", "So it was about being absorbed, rather than escaping something."],
            ["F", "Exactly. The money side I'd prepared for. I'd saved for two years before I handed in my notice, so that hasn't been the shock everyone predicted. And the craft itself I'm still learning, obviously, but that's the fun part. What I really underestimated is how much of the job is talking to clients. People bring in a chair that belonged to their grandmother, and they don't just want it fixed. They want to tell you its whole history, and they've often got quite fixed ideas about what it should look like at the end, which aren't always, shall we say, compatible with the wood."],
            ["M", "Diplomacy, then."],
            ["F", "Endless diplomacy. Funnily enough, it's the one skill from accountancy I actually use."]
          ],
          items: [
            {
              n: 3,
              q: "What led the woman to change career?",
              opts: [
                "She had become exhausted by the pressure of her old job.",
                "Her sister persuaded her to start her own business.",
                "She found an activity that absorbed her completely."
              ],
              a: "C",
              en: "While restoring a desk she 'hadn't checked the time for about six hours', and the man sums it up as 'being absorbed, rather than escaping something', which she confirms with 'Exactly'. A is rejected: 'people assume I was burnt out... but it really wasn't like that'. Her sister only received the desk 'as a favour'; she did not persuade her.",
              zh: "她修書桌時「hadn't checked the time for about six hours」（六小時都沒看時間），男生總結為「being absorbed, rather than escaping something」（是全心投入，而非逃避），她回答「Exactly」，所以答案是 C。A 被直接否定：「people assume I was burnt out... but it really wasn't like that」。姊妹只是請她幫忙（as a favour），並沒有勸她創業，B 錯。",
              tip: {
                en: "When one speaker summarises and the other says 'Exactly', the summary is usually the answer in different words.",
                zh: "當一方做總結、另一方回答「Exactly」時，那句總結通常就是換句話說的答案。"
              }
            },
            {
              n: 4,
              q: "What has she found most challenging about her new work?",
              opts: [
                "dealing with clients' expectations",
                "managing on a smaller income",
                "mastering the practical techniques"
              ],
              a: "A",
              en: "'What I really underestimated is how much of the job is talking to clients', who have 'quite fixed ideas about what it should look like', hence 'Endless diplomacy'. Money 'hasn't been the shock everyone predicted' because she saved, and the craft is described as 'the fun part', so B and C are wrong.",
              zh: "關鍵句是「What I really underestimated is how much of the job is talking to clients」，客戶對成品「quite fixed ideas」（有很固定的想法），所以需要「Endless diplomacy」，答案是 A。錢的部分她存了兩年，「hasn't been the shock everyone predicted」，B 錯；技術她說是「the fun part」，C 錯。",
              tip: {
                en: "'What I really underestimated / didn't expect is...' introduces the key point after the speaker has dismissed other options.",
                zh: "「What I really underestimated / didn't expect is...」通常出現在排除其他選項之後，後面就是重點。"
              }
            }
          ]
        },
        {
          key: "L1E3",
          intro: "You hear two theatre critics discussing a stage adaptation of a novel.",
          script: [
            ["F", "So, what did you make of The Lighthouse Keeper's Daughter? I know you love the novel."],
            ["M", "I do, which probably made me harder to please. I'll say this, the set was extraordinary. That revolving tower, the way the beam of light swept across the audience. I've rarely seen a design that clever."],
            ["F", "Oh, absolutely, no argument there. Though I did wonder whether it was doing too much of the work."],
            ["M", "Meaning?"],
            ["F", "Well, the book's power comes from the narrator's voice, doesn't it? All that dry, self-mocking commentary. And on stage they've cut almost all of it, so you get the events of the story but none of the attitude. The actors were perfectly capable, but they were given so little to say."],
            ["M", "That's exactly what bothered me. It felt like watching a very beautiful summary."],
            ["F", "I suppose the director would argue that you can't put a narrator's inner voice on stage without it turning into a lecture."],
            ["M", "Plenty of productions manage it, though. A voice-over, a character speaking directly to the audience. It's not as if there aren't options."],
            ["F", "True. I'd have liked her to take that risk. Playing safe with a book like that is a kind of risk in itself."]
          ],
          items: [
            {
              n: 5,
              q: "What do both critics feel about the production?",
              opts: [
                "The impressive set could not hide weak acting.",
                "It failed to capture what makes the novel distinctive.",
                "It would confuse people unfamiliar with the book."
              ],
              a: "B",
              en: "The woman says 'the book's power comes from the narrator's voice' but 'they've cut almost all of it', and the man agrees: 'That's exactly what bothered me... a very beautiful summary'. A is wrong because 'the actors were perfectly capable'. Nobody says the plot was hard to follow.",
              zh: "女生指出小說的魅力在於「the narrator's voice」，但舞台版「cut almost all of it」，男生附和「That's exactly what bothered me... a very beautiful summary」，兩人都認為沒抓住小說的獨特之處，答案是 B。A 錯，因為她說「the actors were perfectly capable」（演員表現稱職）。C 從未提到。",
              tip: {
                en: "For 'both speakers' questions, find a point stated by one and clearly agreed by the other ('That's exactly what...').",
                zh: "「兩人都認為」的題目，要找一方提出、另一方明確附和（That's exactly what...）的觀點。"
              }
            },
            {
              n: 6,
              q: "What does the woman say about the director?",
              opts: [
                "She was right not to use a narrator on stage.",
                "She seemed to misunderstand the novel's tone.",
                "She should have taken a bolder approach."
              ],
              a: "C",
              en: "'I'd have liked her to take that risk. Playing safe with a book like that is a kind of risk in itself' means the director should have been bolder. A is only what 'the director would argue', not the woman's view, and she ends up agreeing with the man ('True'). B is not stated: the tone was cut, not misunderstood.",
              zh: "「I'd have liked her to take that risk. Playing safe... is a kind of risk in itself」表示她認為導演應該更大膽，答案是 C。A 只是女生推測「the director would argue」的說法，並非她本人的立場，而且她最後說「True」同意男生。B 沒有根據：語氣是被刪掉，而不是被誤解。",
              tip: {
                en: "'I'd have liked him/her to...' expresses criticism of what someone did, a polite way of saying 'they should have'.",
                zh: "「I'd have liked him/her to...」是委婉批評，意思等於「他／她本來應該……」。"
              }
            }
          ]
        }
      ]
    },
    {
      id: "L2",
      key: "L2",
      title: "Part 2｜Sentence completion（句子填空）",
      instr: "You will hear a Foley artist called Rosa Hart talking about her work creating sound effects for films. For questions 7–14, complete the sentences with a word or short phrase.",
      instrZh: "你將聽到擬音師 Rosa Hart 談她為電影製作音效的工作。第 7–14 題，請用聽到的單字或短語（一至三個字）完成句子。",
      strategy: {
        en: "Use the time before listening to read every sentence and predict the type of word needed, for example a noun, an object or a job. The answers come in order and are the exact words you hear, but the sentence on the page will be paraphrased, so listen for meaning rather than matching words. Watch for distractors: the speaker often mentions something she does NOT use before giving the real answer.",
        zh: "播放前先讀完所有句子，預測空格需要的詞性（名詞、物品、職業等）。答案依序出現，且必須填「聽到的原字」，但題目句子會被改寫，所以要聽意思而非找相同字。注意陷阱：說話者常先提到「不用的東西」，才說出真正的答案。"
      },
      gist: {
        en: "Rosa explains that Foley artists recreate everyday sounds after filming, describes the surprising objects she uses, the importance of restraint and of recording clothing movement, a memorable project on a sailing ship, and why sound libraries will not replace her.",
        zh: "Rosa 說明擬音師如何在拍攝後重新製作日常聲音，介紹她使用的奇特道具、「克制」與衣物摩擦聲的重要性、一部帆船時代劇的難忘經驗，以及她為何認為音效資料庫無法取代擬音師。"
      },
      intro: "You will hear a Foley artist called Rosa Hart talking about her work creating sound effects for films.",
      script: [
        ["F", "Hello, everyone, and thanks for having me. I work as a Foley artist, which, if you've never heard the term, means I recreate everyday sounds for films and television in a studio, after the filming is finished. Most people assume that the footsteps and the rustle of a coat they hear on screen were recorded on set. But the microphones on set are pointed at the actors' mouths. Almost everything else is lost, or it's buried under traffic and generator noise, so we rebuild it from scratch."],
        ["F", "I actually trained as a percussionist, and people are often surprised by that, but I think it's the perfect background. Foley is really about rhythm. If a character walks across a room, you're not just making a footstep sound. You're matching the weight and the mood of that person, and the timing has to be exact, almost to a single frame."],
        ["F", "People always ask about the strange objects we use, and it's true, our studio looks a bit like a junk shop. For the sound of someone walking through snow, for instance, I don't use snow at all. It melts under the lights and starts to sound wet. Instead I squeeze a little pouch of cornflour, and it gives you that lovely, squeaky crunch. For a punch in a fight scene, a lot of people think we hit a piece of meat, and some studios still do, but I find a wet towel, twisted and slapped against a table, is far more controllable."],
        ["F", "The thing that took me longest to learn wasn't any of those tricks, though. It was restraint. When you're starting out, you want every sound to be heard, so you perform everything a little too loudly. A good Foley track is one the audience never notices. If someone comes out of the cinema and comments on the footsteps, I've probably failed."],
        ["F", "Clothing is the part nobody thinks about, and it's actually what we spend the most time on. We call it the cloth pass. I'll go through an entire film with a piece of fabric that matches what each actor is wearing, just moving it in time with their body. It's slow, and honestly it's a bit tedious, but without it a scene feels strangely empty, as if the characters were floating."],
        ["F", "Probably the most memorable project I've worked on was a historical drama set on a sailing ship. The director wanted the ship itself to feel like a character, so we spent three weeks on creaking timber alone. We tried old doors, wooden crates, even a rocking chair. In the end, though, the sound everyone praised came from an old leather saddle that I'd bought at a market. I stood on it and shifted my weight very, very slowly."],
        ["F", "As for where the industry is going, there's a lot of talk about sound libraries replacing us. You can download thousands of pre-recorded footsteps now, and for low-budget work, that's fine. But a library sound can't respond to a particular actor's performance, the way they hesitate, or change their mind halfway through a gesture. That's why I think directors will keep coming back to people like me."],
        ["F", "And if any of you are thinking of trying it yourselves, my advice is simple. Start listening. Spend a week really paying attention to the sounds in your own kitchen, and you'll be amazed how much you've been ignoring."]
      ],
      items: [
        {
          n: 7,
          label: "Rosa explains that microphones used during filming are mainly directed at the actors' ______ .",
          accept: ["mouths", "mouth"],
          en: "She says 'the microphones on set are pointed at the actors' mouths', so everything else, such as footsteps, is lost. 'Footsteps' and 'coat' are mentioned earlier but are the sounds that get lost, not where the microphones point.",
          zh: "原文「the microphones on set are pointed at the actors' mouths」，題目把 pointed at 改寫為 directed at，答案 mouths。前面提到的 footsteps、coat 是「錄不到的聲音」，不是麥克風對準的地方。",
          tip: {
            en: "Expect synonyms between the page and the recording: 'pointed at' becomes 'directed at'.",
            zh: "題目與錄音之間常有同義改寫：pointed at → directed at。"
          }
        },
        {
          n: 8,
          label: "Rosa believes her training as a ______ gave her the ideal background for Foley work.",
          accept: ["percussionist"],
          en: "'I actually trained as a percussionist... I think it's the perfect background', because Foley 'is really about rhythm'. Check the spelling of the job noun: percussion + -ist.",
          zh: "原文「I actually trained as a percussionist... it's the perfect background」，因為擬音「is really about rhythm」，答案 percussionist（打擊樂手）。注意拼字：percussion 加 -ist。",
          tip: {
            en: "After 'as a' the gap needs a person or job noun, so 'rhythm' cannot fit grammatically.",
            zh: "「as a」後面要接人或職業名詞，所以 rhythm 在文法上不可能是答案。"
          }
        },
        {
          n: 9,
          label: "To create the sound of footsteps in snow, Rosa squeezes a pouch of ______ .",
          accept: ["cornflour", "corn flour", "corn-flour"],
          en: "She says 'I don't use snow at all' because it 'melts under the lights', and 'Instead I squeeze a little pouch of cornflour'. 'Snow' is the distractor.",
          zh: "她先說「I don't use snow at all」（因為燈光下會融化），接著「Instead I squeeze a little pouch of cornflour」，答案 cornflour（玉米粉）。snow 是陷阱。",
          tip: {
            en: "'Instead' after a rejected option usually introduces the answer you need.",
            zh: "否定一個選項後出現的「Instead」，後面通常就是答案。"
          }
        },
        {
          n: 10,
          label: "For the sound of a punch, Rosa prefers to use a ______ .",
          accept: ["wet towel", "towel"],
          en: "'A lot of people think we hit a piece of meat, and some studios still do, but I find a wet towel... is far more controllable'. 'A piece of meat' is what other studios use, not her preference.",
          zh: "原文「a lot of people think we hit a piece of meat... but I find a wet towel... is far more controllable」，答案 wet towel（濕毛巾）。piece of meat 是別的錄音室用的，不是她偏好的方法。",
          tip: {
            en: "'Prefers' on the page matches a comparison such as 'far more controllable' in the recording.",
            zh: "題目的 prefers 對應到錄音中的比較句「far more controllable」。"
          }
        },
        {
          n: 11,
          label: "The quality Rosa found hardest to develop as a Foley artist was ______ .",
          accept: ["restraint"],
          en: "'The thing that took me longest to learn wasn't any of those tricks, though. It was restraint.' She explains that beginners 'perform everything a little too loudly'.",
          zh: "原文「The thing that took me longest to learn wasn't any of those tricks... It was restraint.」，答案 restraint（克制）。她說新手會「perform everything a little too loudly」。",
          tip: {
            en: "'Took me longest to learn' is paraphrased as 'hardest to develop'; listen for the noun that follows 'It was'.",
            zh: "「took me longest to learn」被改寫為「hardest to develop」，答案就在「It was」後面的名詞。"
          }
        },
        {
          n: 12,
          label: "The work Rosa does to record the movement of actors' clothing is known as the ______ .",
          accept: ["cloth pass"],
          en: "'Clothing is the part nobody thinks about... We call it the cloth pass.' Write the term exactly as she names it.",
          zh: "原文「Clothing is the part nobody thinks about... We call it the cloth pass.」，答案 cloth pass（衣物擬音）。專有名詞要照她說的原字寫。",
          tip: {
            en: "'We call it...' or 'It's known as...' signals a technical term, which is very often a Part 2 answer.",
            zh: "「We call it...」或「It's known as...」引出專有名詞，這類詞常常就是 Part 2 的答案。"
          }
        },
        {
          n: 13,
          label: "The creaking of the ship in the historical drama was finally recreated using an old ______ .",
          accept: ["saddle", "leather saddle"],
          en: "They 'tried old doors, wooden crates, even a rocking chair', but 'in the end... the sound everyone praised came from an old leather saddle'. 'Finally' on the page matches 'in the end'.",
          zh: "她們試過「old doors, wooden crates, even a rocking chair」，但「in the end... came from an old leather saddle」，答案 (leather) saddle（皮馬鞍）。題目的 finally 對應 in the end；前面的物品都是陷阱。",
          tip: {
            en: "A list of things that were tried is usually a set of distractors; wait for 'in the end' or 'finally'.",
            zh: "列舉「試過的東西」通常都是陷阱，要等到「in the end」或「finally」才作答。"
          }
        },
        {
          n: 14,
          label: "Rosa believes that library sounds cannot respond to an individual actor's ______ .",
          accept: ["performance", "performances"],
          en: "'A library sound can't respond to a particular actor's performance, the way they hesitate'. 'Particular' is paraphrased as 'individual'. 'Footsteps' refers to what can be downloaded, not the answer.",
          zh: "原文「a library sound can't respond to a particular actor's performance」，題目把 particular 改寫成 individual，答案 performance（表演）。footsteps 指的是可下載的音效，不是答案。",
          tip: {
            en: "Check that your answer fits the grammar after the possessive: 'an actor's' needs a noun.",
            zh: "檢查答案是否符合所有格後的文法：an actor's 後面要接名詞。"
          }
        }
      ]
    },
    {
      id: "L3",
      key: "L3",
      title: "Part 3｜Multiple choice（長篇訪談選擇）",
      instr: "You will hear an interview in which a literary translator called Lena Marsh talks about her work. For questions 15–20, choose the answer (A, B, C or D) which fits best according to what you hear.",
      instrZh: "你將聽到一段訪談，文學譯者 Lena Marsh 談她的翻譯工作。第 15–20 題，請根據所聽到的內容選出最適合的答案（A、B、C 或 D）。",
      strategy: {
        en: "The questions follow the order of the interview, and the interviewer's question usually tells you which item you have reached. All four options are often mentioned or hinted at, so focus on the speaker's actual opinion, which may only come after 'but', 'what concerns me more' or 'not so much X as Y'. Use the second listening to check why each wrong option is wrong.",
        zh: "題目依訪談順序出現，主持人的提問通常就是「換題」的訊號。四個選項常常都會被提到或暗示，要專注在受訪者真正的看法，它往往出現在「but」、「what concerns me more」或「not so much X as Y」之後。第二次播放時，逐一確認錯誤選項為何錯。"
      },
      gist: {
        en: "Lena explains how she became a translator, why she dislikes calling translation a 'loss', how one author cared mostly about his humour, how she handled a narrator's rural dialect, her real worry about machine translation, and her advice to young translators.",
        zh: "Lena 談她如何成為譯者、為何不喜歡把翻譯形容為「損失」、某位作者最在乎幽默感能否傳達、她如何處理敘事者的鄉村方言、她對機器翻譯真正的擔憂，以及給新手譯者的建議。"
      },
      intro: "You will hear an interview in which a literary translator called Lena Marsh talks about her work.",
      script: [
        ["M", "My guest today is Lena Marsh, who has translated more than twenty novels from Portuguese into English, most recently the prize-winning River of Salt. Lena, welcome."],
        ["F", "Thank you. It's lovely to be here."],
        ["M", "Let's start at the beginning. How did you become a translator? Was it always the plan?"],
        ["F", "Not remotely. I studied Portuguese because I'd spent a year in Lisbon as a teenager and fallen in love with the place, but I fully expected to end up teaching. What changed things was a short story I translated, just for myself, really, and I sent it off to a small magazine without telling anyone. They published it, and the editor wrote me a kind note. But I don't think it was the praise that mattered so much as the realisation that I'd spent three weeks on four pages and enjoyed every single minute. That told me something about the kind of work I could actually sustain."],
        ["M", "People often describe translation as a kind of loss. Is that how you see it?"],
        ["F", "I understand why people say it, and of course things get lost. A pun, a rhythm, a regional expression. But I find the word a bit defeatist. When I translate, I'm making choices, and some of those choices create effects in English that weren't in the original at all. I'd rather think of it as a conversion, like changing currency. You don't end up with the same coins, but if you've done it well, you've got the same value."],
        ["M", "Different coins, same value."],
        ["F", "Exactly. And readers sometimes forget that the original author couldn't have written the English version. Only a translator can do that."],
        ["M", "Do you work closely with the authors you translate?"],
        ["F", "It depends entirely on the author. Some want to see every chapter and argue about every comma, which, I'll admit, can be exhausting, though it's usually useful in the end. Others hand the book over and say, it's yours now. Joaquim Reis, who wrote River of Salt, was somewhere in between. He never commented on the style. He said his English wasn't good enough to judge that. But he was very anxious about whether the humour came across. He'd send me messages asking, did they laugh at the funeral scene? Did the joke about the priest work? That was the thing he really cared about."],
        ["M", "The narrator of River of Salt speaks in a very strong rural dialect. How did you deal with that?"],
        ["F", "That was the hardest decision of the whole book. The obvious solution is to pick an English dialect, to make him sound like a farmer from Yorkshire, say. I tried a few pages that way, and it was a disaster. Suddenly this old man from the north of Portugal was a character in a British television drama. It dragged the reader to the wrong country. So in the end I invented a kind of English that doesn't belong anywhere in particular. Slightly old-fashioned grammar, a few odd word orders, very short sentences. Some reviewers found it strange at first, and one called it artificial, which stung a bit. But I'd make exactly the same choice again."],
        ["M", "There's been a lot of discussion recently about machine translation. Are you worried about your job?"],
        ["F", "Worried isn't quite the word. Machine translation is astonishingly good at certain things now. If I want the gist of a newspaper article, I'll use it myself. And it rarely makes the kind of crude mistakes it used to. But a novel isn't a collection of sentences. It's a voice that has to hold together over three hundred pages. What concerns me more is that publishers, who are under real financial pressure, might decide that a machine draft tidied up by an editor is good enough. And readers won't necessarily know what they're missing. So for me it's a question of how much we value the work, not whether the technology can do it."],
        ["M", "Finally, what advice would you give to someone who wants to translate literature?"],
        ["F", "Read in your own language, constantly, far more than you read in the foreign one. People assume the hard part is understanding the original, but most of the problems I see in young translators' work are in the English. They understand the Portuguese perfectly, and then they write something stiff and unnatural, because they haven't got enough English voices in their heads to choose from. Your mother tongue is the instrument you play. So practise it."],
        ["M", "Lena Marsh, thank you very much."]
      ],
      items: [
        {
          n: 15,
          q: "What made Lena decide to become a translator?",
          opts: [
            "She received praise for a story she had translated.",
            "She realised she enjoyed painstaking work over long periods.",
            "She was disappointed by her experience of teaching.",
            "She wanted a career that would keep her connected with Lisbon."
          ],
          a: "B",
          en: "'I don't think it was the praise that mattered so much as the realisation that I'd spent three weeks on four pages and enjoyed every single minute', so the slow, detailed work was the deciding factor. A is explicitly downplayed, she never actually taught (C), and Lisbon explains why she studied Portuguese, not why she became a translator (D).",
          zh: "關鍵句「I don't think it was the praise that mattered so much as the realisation that I'd spent three weeks on four pages and enjoyed every single minute」，花三週譯四頁還樂在其中，表示她適合細膩費時的工作，答案 B。A 的「稱讚」被她明確淡化；她只是「預期」會去教書，從沒教過，C 錯；里斯本是她念葡文的原因，不是成為譯者的原因，D 錯。",
          tip: {
            en: "'It wasn't so much X as Y' / 'not X so much as Y': Y is what the speaker really means.",
            zh: "「not so much X as Y」句型中，Y 才是說話者真正的意思，X 是陷阱。"
          }
        },
        {
          n: 16,
          q: "What is Lena's view of describing translation as a kind of 'loss'?",
          opts: [
            "It ignores the creative contribution a translator makes.",
            "It is accurate as far as humour and wordplay are concerned.",
            "It reflects readers' lack of interest in translated fiction.",
            "It is an exaggeration that few translators would accept."
          ],
          a: "A",
          en: "She finds the word 'defeatist' because 'I'm making choices, and some of those choices create effects in English that weren't in the original', and adds that 'only a translator' can write the English version, which stresses the translator's creative role. She admits 'a pun' can be lost, but does not say the word is accurate (B), and she says nothing about other translators (D).",
          zh: "她覺得 loss 這個字「defeatist」（太消極），因為「I'm making choices, and some of those choices create effects in English that weren't in the original」，還強調英文版「only a translator」才寫得出來，重點是譯者的創造性貢獻被忽略，答案 A。她雖承認「a pun」會流失，但沒有說這個說法正確，B 錯；她沒談到其他譯者的看法，D 錯；C 未提。",
          tip: {
            en: "A concession ('of course things get lost') is often followed by 'But...' and the speaker's real position.",
            zh: "先讓步（of course things get lost）再接「But...」，後面才是說話者真正的立場。"
          }
        },
        {
          n: 17,
          q: "What did Joaquim Reis care most about in the translation of his novel?",
          opts: [
            "He wanted to check every chapter before it was published.",
            "He wanted the English style to reflect his own.",
            "He wanted the comic moments to work for English readers.",
            "He wanted the translation to be completed quickly."
          ],
          a: "C",
          en: "He 'was very anxious about whether the humour came across', asking 'did they laugh at the funeral scene?', and Lena says 'That was the thing he really cared about'. Checking every chapter describes other authors (A), and he 'never commented on the style' (B).",
          zh: "他「was very anxious about whether the humour came across」，還會問「did they laugh at the funeral scene?」，Lena 說「That was the thing he really cared about」，答案 C。「每章都要看」是其他作者的作風，A 錯；他「never commented on the style」，B 錯；D 未提。",
          tip: {
            en: "Be careful when a speaker describes several people: make sure the detail belongs to the person in the question.",
            zh: "說話者描述好幾種人時要小心，確認細節屬於題目問的那個人。"
          }
        },
        {
          n: 18,
          q: "Why did Lena decide against using a regional English dialect for the narrator?",
          opts: [
            "Reviewers had criticised it in an earlier translation.",
            "It would have made the character seem to belong somewhere else.",
            "She was unable to imitate the dialect convincingly.",
            "The author asked her to avoid any regional language."
          ],
          a: "B",
          en: "With a Yorkshire dialect 'this old man from the north of Portugal was a character in a British television drama. It dragged the reader to the wrong country.' The reviewers' criticism ('artificial') was of her invented English, not the dialect (A), and she never says she couldn't do the dialect well (C).",
          zh: "用約克郡方言的話，「this old man from the north of Portugal was a character in a British television drama. It dragged the reader to the wrong country.」，會讓角色彷彿屬於另一個國家，答案 B。書評批評「artificial」針對的是她自創的英文，而不是方言，A 錯；她沒說自己學不像方言，C 錯；D 未提。",
          tip: {
            en: "An image like 'dragged the reader to the wrong country' is often paraphrased in plain language in the key.",
            zh: "像「dragged the reader to the wrong country」這種比喻，正確選項常會用平實的語言改寫。"
          }
        },
        {
          n: 19,
          q: "What concerns Lena most about machine translation?",
          opts: [
            "Its tendency to produce inaccurate translations of fiction.",
            "The possibility that translators will need to retrain.",
            "Readers' growing preference for machine-translated news.",
            "The risk that publishers will settle for an inferior product."
          ],
          a: "D",
          en: "'What concerns me more is that publishers, who are under real financial pressure, might decide that a machine draft tidied up by an editor is good enough.' A is contradicted: it 'rarely makes the kind of crude mistakes it used to'. Using it for newspaper articles is her own habit, not a readers' trend (C).",
          zh: "關鍵句「What concerns me more is that publishers... might decide that a machine draft tidied up by an editor is good enough」，擔心出版社在財務壓力下接受較差的成品，答案 D。A 被反駁：機器翻譯「rarely makes the kind of crude mistakes it used to」；用它看新聞是她自己的習慣，不是讀者趨勢，C 錯；B 未提。",
          tip: {
            en: "'Worried isn't quite the word' warns you that the real concern is coming later; wait for 'What concerns me more'.",
            zh: "「Worried isn't quite the word」暗示真正的擔憂在後面，要等到「What concerns me more」再作答。"
          }
        },
        {
          n: 20,
          q: "What does Lena say about inexperienced translators?",
          opts: [
            "Their main problems usually lie in the language they translate into.",
            "They often misunderstand idioms in the original text.",
            "They tend to read too little in the foreign language.",
            "They lack the confidence to make bold choices."
          ],
          a: "A",
          en: "'Most of the problems I see in young translators' work are in the English. They understand the Portuguese perfectly', so the weakness is in the target language. This directly rules out B, and C reverses her advice to read 'far more than you read in the foreign one'.",
          zh: "她說「most of the problems I see in young translators' work are in the English. They understand the Portuguese perfectly」，問題在譯入語（母語），答案 A。這句直接排除 B；C 與她的建議相反，她要大家多讀母語「far more than you read in the foreign one」；D 未提。",
          tip: {
            en: "'The language they translate into' is a paraphrase of 'the English' here; learn to map specific words onto general descriptions.",
            zh: "選項的「the language they translate into」是在改寫原文的「the English」，要練習把具體字詞對應到概括說法。"
          }
        }
      ]
    },
    {
      id: "L4",
      title: "Part 4｜Multiple matching（五人短講雙重配對）",
      instr: "You will hear five short extracts in which people talk about learning a musical instrument as adults. While you listen, you must complete both tasks.",
      instrZh: "你將聽到五段短講，五個人分別談成年後學樂器的經驗。聆聽時須同時完成兩項配對任務（每項 A–H 八個選項，各有三個用不到）。",
      strategy: {
        en: "Read both option lists before you listen and keep them side by side. Each speaker usually gives the Task One answer and the Task Two answer in different parts of the extract, so do not wait for one before listening for the other; many candidates do Task One on the first listening and Task Two on the second. Speakers deliberately mention ideas from the unused options, such as a friend's bet or meeting people, and then dismiss them.",
        zh: "播放前先讀完兩組選項並並排對照。每位說話者通常在不同段落分別給出任務一與任務二的答案，不要等其中一題答完才聽另一題；許多考生第一次播放做任務一、第二次做任務二。說話者會刻意提到「用不到的選項」，例如朋友打賭、想認識新朋友，然後再否定它。"
      },
      gist: {
        en: "Five adults explain why they took up an instrument (to help a child, after an injury, after hearing a busker, to escape screens and work, to reconnect with a father) and what surprised them about it.",
        zh: "五位成年人說明學樂器的動機（陪孩子學琴、受傷後復健、聽到街頭藝人演奏、想遠離工作和螢幕、與父親重建關係），以及學習過程中最令他們意外的事。"
      },
      intro: "You will hear five short extracts in which people talk about learning a musical instrument as adults.",
      speakers: [
        {
          key: "L4S1",
          script: [
            ["F", "My daughter started violin lessons when she was seven, and she'd come home in tears because she couldn't practise properly on her own. I can't read music, so I was no help. In the end I signed up for adult lessons with the same teacher, just so I'd understand what she was going through and could sit with her while she practised. People assume I'd secretly wanted to play since I was a child, but honestly, it had never crossed my mind. What I didn't expect was to get hooked on the theory side. Scales, keys, why certain chords sound sad. I'd imagined that would be the dry bit. Now I'm the one reading about harmony at midnight, and she's the one telling me to go to bed."]
          ]
        },
        {
          key: "L4S2",
          script: [
            ["M", "I broke my wrist quite badly in a cycling accident, and when the cast came off, the physiotherapist said I needed something that would make my fingers work every day, something more interesting than squeezing a rubber ball. She was the one who suggested the piano. I was sceptical, and the first few months were painfully slow, nothing like the quick progress my friends had promised me. But the real shock came last spring, when my teacher persuaded me to play at a little student concert. It was a simple piece, and the audience was mostly parents. Halfway through, my throat tightened and I could barely see the keys. I hadn't realised how much it all meant to me until I was playing it to a room full of strangers."]
          ]
        },
        {
          key: "L4S3",
          script: [
            ["F", "I'd walked past the same busker outside the station for years without really noticing him. Then one evening it was pouring with rain, the station was almost empty, and he was playing something on the cello so beautiful that I missed two trains just standing there. The following week I'd rented an instrument. A friend bet me I'd give up within a month, which I suppose gave me a bit of extra motivation, but that's not why I started. What nobody warned me about is how much it takes out of you physically. After half an hour my back aches and my left hand starts to cramp. I do stretches before I practise now, like some kind of athlete. And there I was, thinking it would be a gentle, relaxing hobby."]
          ]
        },
        {
          key: "L4S4",
          script: [
            ["M", "I work in software, and I'd reached the point where even my hobbies were screens. Gaming, podcasts about technology, all of it. I wanted something that used a completely different part of my brain and had no connection whatsoever with the office. So I bought a second-hand saxophone. I did think I might meet a few people through a local band eventually, but that wasn't really the point. The ironic thing is that it's made me better at the job I was trying to get away from. Forty minutes of practice before breakfast, and I can focus for hours afterwards, in a way I hadn't managed for years. My manager keeps asking me what I've changed, and I haven't had the heart to tell him it's the saxophone."]
          ]
        },
        {
          key: "L4S5",
          script: [
            ["F", "My dad played the guitar all through my childhood, and we used to sing together. But after my parents divorced, we drifted apart and hardly spoke for years. When he was in hospital a while back, I took my old guitar along, not at all sure I could remember any chords. I couldn't, really, but he started showing me, and it became something we did on every visit. I've kept going since he came home, and now we play together most weekends. The odd thing is, I've always been a perfectionist, and I assumed I'd find getting things wrong unbearable. But I don't. When you're playing with someone you love, a wrong chord just makes you both laugh, and you carry on."]
          ]
        }
      ],
      tasks: [
        {
          title: "Task One",
          q: "For questions 21–25, choose from the list (A–H) why each speaker started learning an instrument.",
          opts: [
            "to reconnect with a family member",
            "on the advice of a health professional",
            "to have an activity unrelated to their job",
            "because a friend challenged them to",
            "to fulfil a childhood ambition",
            "after being moved by a performance",
            "to support their own child's learning",
            "to make new friends"
          ]
        },
        {
          title: "Task Two",
          q: "For questions 26–30, choose from the list (A–H) what each speaker found surprising.",
          opts: [
            "how quickly they made progress at first",
            "how physically demanding it was",
            "how supportive other learners were",
            "the effect it had on their concentration",
            "how emotional they felt playing to an audience",
            "how much they enjoyed studying the theory",
            "that mistakes no longer worried them",
            "how expensive it turned out to be"
          ]
        }
      ],
      items: [
        {
          n: 21,
          speaker: 1,
          task: 0,
          a: "G",
          en: "She took lessons with her daughter's teacher 'just so I'd understand what she was going through and could sit with her while she practised', so she wanted to support her child. E is rejected: 'it had never crossed my mind'.",
          zh: "她跟女兒的老師上課，「just so I'd understand what she was going through and could sit with her while she practised」，是為了陪伴、支持孩子學琴，答案 G。E「實現兒時夢想」被她否定：「it had never crossed my mind」。",
          tip: {
            en: "'Just so I could...' states purpose directly, which is exactly what a 'why' task needs.",
            zh: "「just so I could...」直接說明目的，正是「為什麼」題型要找的線索。"
          }
        },
        {
          n: 22,
          speaker: 2,
          task: 0,
          a: "B",
          en: "After his broken wrist, 'the physiotherapist said I needed something that would make my fingers work every day... She was the one who suggested the piano.' A physiotherapist is a health professional.",
          zh: "他手腕骨折後，「the physiotherapist said I needed something that would make my fingers work every day... She was the one who suggested the piano.」，物理治療師就是 health professional，答案 B。",
          tip: {
            en: "Options use general categories ('a health professional'); the recording names a specific example ('the physiotherapist').",
            zh: "選項用概括類別（a health professional），錄音則說具體例子（the physiotherapist），要能對應。"
          }
        },
        {
          n: 23,
          speaker: 3,
          task: 0,
          a: "F",
          en: "The busker was playing 'something on the cello so beautiful that I missed two trains', and 'the following week I'd rented an instrument'. D is a distractor: her friend's bet only 'gave me a bit of extra motivation, but that's not why I started'.",
          zh: "街頭藝人的大提琴「so beautiful that I missed two trains」，接著「the following week I'd rented an instrument」，她是被一場演奏打動，答案 F。D 是陷阱：朋友打賭只是「a bit of extra motivation, but that's not why I started」。",
          tip: {
            en: "'That's not why I started' cancels the option just mentioned; cross it out immediately.",
            zh: "聽到「that's not why I started」就表示剛提到的選項被否定，立刻劃掉。"
          }
        },
        {
          n: 24,
          speaker: 4,
          task: 0,
          a: "C",
          en: "He wanted 'something that used a completely different part of my brain and had no connection whatsoever with the office'. H is rejected: meeting people through a band 'wasn't really the point'.",
          zh: "他想要「something that... had no connection whatsoever with the office」（跟工作毫無關聯的活動），答案 C。H 被否定：透過樂團認識朋友「wasn't really the point」。",
          tip: {
            en: "'No connection whatsoever with the office' = 'unrelated to their job'; match meaning, not words.",
            zh: "「no connection whatsoever with the office」＝「unrelated to their job」，要對應意思而不是字面。"
          }
        },
        {
          n: 25,
          speaker: 5,
          task: 0,
          a: "A",
          en: "She and her father 'drifted apart and hardly spoke for years', and playing guitar at the hospital 'became something we did on every visit'; now 'we play together most weekends'. The hospital is a distractor for B: no one advised her to play for health reasons.",
          zh: "她和父親「drifted apart and hardly spoke for years」，在醫院一起彈吉他後「became something we did on every visit」，現在「we play together most weekends」，是為了與家人重建關係，答案 A。醫院是 B 的陷阱：沒有任何醫療人員建議她學琴。",
          tip: {
            en: "A setting word like 'hospital' can trigger a wrong option; ask what the speaker's actual reason was.",
            zh: "像「hospital」這樣的場景字容易誘導你選錯，要問自己：她真正的動機是什麼？"
          }
        },
        {
          n: 26,
          speaker: 1,
          task: 1,
          a: "F",
          en: "'What I didn't expect was to get hooked on the theory side', although she had imagined it 'would be the dry bit'. Now she reads 'about harmony at midnight'.",
          zh: "「What I didn't expect was to get hooked on the theory side」，她原以為樂理是「the dry bit」（枯燥的部分），現在卻半夜讀和聲學，答案 F。",
          tip: {
            en: "'What I didn't expect was...' is a direct signal for a 'surprising' task.",
            zh: "「What I didn't expect was...」是「令人意外」題型最直接的訊號。"
          }
        },
        {
          n: 27,
          speaker: 2,
          task: 1,
          a: "E",
          en: "'The real shock came' at a student concert: 'my throat tightened and I could barely see the keys... playing it to a room full of strangers'. A is a distractor: progress was 'painfully slow, nothing like the quick progress my friends had promised'.",
          zh: "「The real shock came」在學生音樂會上：「my throat tightened and I could barely see the keys」，面對滿屋陌生人演奏時情緒湧上，答案 E。A 是陷阱：他的進步「painfully slow, nothing like the quick progress my friends had promised」。",
          tip: {
            en: "Physical descriptions of emotion ('throat tightened', 'could barely see') let you infer feelings that are not named.",
            zh: "「throat tightened」、「could barely see」等身體描述，可以推論出沒有直接說出的情緒。"
          }
        },
        {
          n: 28,
          speaker: 3,
          task: 1,
          a: "B",
          en: "'What nobody warned me about is how much it takes out of you physically': her back aches, her hand cramps, and she does stretches 'like some kind of athlete'. She had expected 'a gentle, relaxing hobby'.",
          zh: "「What nobody warned me about is how much it takes out of you physically」，她背痛、手抽筋，還要像運動員一樣暖身，原本以為是「a gentle, relaxing hobby」，答案 B。",
          tip: {
            en: "'Nobody warned me about...' and 'there I was, thinking...' both mark something unexpected.",
            zh: "「Nobody warned me about...」和「there I was, thinking...」都標示出意料之外的事。"
          }
        },
        {
          n: 29,
          speaker: 4,
          task: 1,
          a: "D",
          en: "'The ironic thing is that it's made me better at the job... I can focus for hours afterwards, in a way I hadn't managed for years.' Focusing is concentration.",
          zh: "「The ironic thing is that it's made me better at the job... I can focus for hours afterwards」，練琴後能專注好幾個小時，對應「對專注力的影響」，答案 D。",
          tip: {
            en: "'The ironic thing is...' introduces an unexpected result, so it often carries the answer to a 'surprise' question.",
            zh: "「The ironic thing is...」引出出乎意料的結果，常是「意外」題的答案所在。"
          }
        },
        {
          n: 30,
          speaker: 5,
          task: 1,
          a: "G",
          en: "As a perfectionist she 'assumed I'd find getting things wrong unbearable. But I don't... a wrong chord just makes you both laugh'. Her father 'started showing me', but she never says the support surprised her, so C is wrong.",
          zh: "她是完美主義者，「assumed I'd find getting things wrong unbearable. But I don't」，彈錯和弦只會「makes you both laugh」，錯誤不再困擾她，答案 G。父親雖然「started showing me」，但她沒有說對這份支持感到意外，C 錯。",
          tip: {
            en: "'I assumed... But I don't' is a contrast between expectation and reality, the heart of a 'surprising' answer.",
            zh: "「I assumed... But I don't」是預期與現實的對比，正是「意外」題的核心。"
          }
        }
      ]
    }
  ]
};
