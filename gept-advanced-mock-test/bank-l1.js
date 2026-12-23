/* 全民英檢高級原創模擬考 Test 1｜題庫（l1）。全部由 Gary Learning Hub 原創編寫，與 LTTC 官方試題無關。 */
window.GA_L1 = {
  part: 1,
  name: "第一部分　短篇對話及談話",
  en: "Part 1  Short Conversations and Talks",
  count: 15,
  how: "本部分共15題，包含短篇對話（男女雙方）與短篇談話（單人，如語音留言、廣告、產品評論、公司公告、新聞與節目開場）。題目與四個選項印在試題本上，錄音只播放一次。請根據聽到的內容，選出最適合的答案。",
  strategy: "錄音開始前先快速瀏覽題目與選項，鎖定題型（推論、態度、細節或下一步），帶著問題去聽。高級聽力常用「錄音中的原字」做成錯誤選項，正確答案多半是同義改寫，因此要聽懂整體意思，而非比對單字。特別留意 but、that said、actually 等轉折語，說話者的真正立場通常出現在轉折之後。",
  sets: [
    {
      id: "L1-01",
      say: [
        { s: "M", t: "The supplier came back on our counteroffer. They'll drop the unit price by four percent, but only if we commit to an eighteen-month contract." },
        { s: "W", t: "Eighteen months? That's a long time to be locked in, especially with raw material costs this volatile." },
        { s: "M", t: "True, but four percent across our volume is roughly two hundred thousand dollars a year." },
        { s: "W", t: "I'm not saying walk away. I'm saying let's not sign the first thing they put on the table. See if they'll add a price review clause at the twelve-month mark." },
        { s: "M", t: "Fair enough. I'll float that on tomorrow's call." }
      ],
      tr: "M：供應商回覆我們的還價了。他們願意把單價降百分之四，但前提是我們要簽十八個月的合約。\nW：十八個月？被綁這麼久太長了，尤其現在原物料價格波動這麼大。\nM：沒錯，但以我們的採購量來說，百分之四一年大約是二十萬美元。\nW：我不是說要放棄這筆交易，我是說別對方一開價就簽。看看他們願不願意在第十二個月加一條價格檢討條款。\nM：有道理。我明天電話會議時提提看。",
      items: [
        {
          id: "L1-01",
          q: "What does the woman want to do?",
          opts: [
            "Reject the supplier's offer entirely",
            "Accept the eighteen-month contract as proposed",
            "Negotiate an additional term before agreeing",
            "Look for a supplier with lower raw material costs"
          ],
          a: 2,
          skill: "推論說話者意圖",
          en: "The woman says, 'let's not sign the first thing they put on the table. See if they'll add a price review clause,' so she wants to negotiate an extra term first (C). (A) is tempting because she mentions 'walk away,' but she explicitly says 'I'm not saying walk away.'",
          zh: "女子說「別對方一開價就簽，看看他們願不願意加一條價格檢討條款」，表示她想在同意前再爭取一項條件，故選 (C)。(A) 容易誤選，因為她提到 walk away，但她明確說「我不是說要放棄」，意思正好相反。",
          tip: "聽到 I'm not saying X. I'm saying Y. 這類句型時，答案永遠在 Y；X 只是被否定的誘答字。"
        }
      ]
    },
    {
      id: "L1-02",
      say: [
        { s: "W", t: "Have you had a chance to look at the survey data from the second wave?" },
        { s: "M", t: "I have, and frankly, the response rate is a bit of a letdown. Barely thirty percent." },
        { s: "W", t: "Thirty? The first wave was nearly double that." },
        { s: "M", t: "I know. My hunch is the questionnaire got too long. We added that whole section on household spending." },
        { s: "W", t: "So we're asking people for more and offering them nothing extra." },
        { s: "M", t: "Exactly. Before the third wave, I'd like to trim that section back and maybe offer a small gift card." }
      ],
      tr: "W：你看過第二波的問卷資料了嗎？\nM：看過了，老實說回覆率有點令人失望，勉強百分之三十。\nW：三十？第一波幾乎是它的兩倍。\nM：我知道。我猜是問卷變得太長了，我們加了一整個家庭支出的部分。\nW：所以我們要求受訪者付出更多，卻沒有給他們任何額外回饋。\nM：沒錯。第三波之前，我想把那部分刪減一些，也許再送一張小額禮券。",
      items: [
        {
          id: "L1-02",
          q: "According to the man, why did the response rate fall?",
          opts: [
            "The survey demanded more of participants' time.",
            "The gift cards offered were too small.",
            "The first wave had been conducted more carefully.",
            "Fewer households were invited to take part."
          ],
          a: 0,
          skill: "細節（原因）",
          en: "The man says, 'My hunch is the questionnaire got too long,' meaning it took more of participants' time (A). (B) is tempting because 'gift card' is mentioned, but it is only a future idea; no gift cards were offered in the second wave.",
          zh: "男子說「我猜是問卷變得太長了」，也就是佔用受訪者更多時間，故選 (A)。(B) 容易誤選，因為錄音提到 gift card，但那是第三波才打算採用的方案，第二波根本沒有提供禮券。",
          tip: "遇到原因題，注意時間線：錄音中「未來打算做的事」常被改寫成「過去發生的原因」來當誘答選項。"
        }
      ]
    },
    {
      id: "L1-03",
      say: [
        { s: "N", t: "Hi, this is Grace Lin calling from Doctor Huang's clinic for Mr. Chen. We received your blood test results this morning, and there's nothing that needs urgent attention. That said, your cholesterol is slightly higher than the doctor would like, so she'd prefer to discuss it with you in person rather than over the phone. There's no need to rush, but please call us back to book a follow-up appointment sometime in the next two weeks. Our number is two two three four, five six seven eight. Thank you, and have a good afternoon." }
      ],
      tr: "您好，我是黃醫師診所的林葛瑞絲，找陳先生。我們今天早上收到您的抽血報告，沒有需要緊急處理的地方。不過，您的膽固醇比醫師希望的稍微高一點，所以她希望當面跟您討論，而不是在電話裡說。不用急，但請在兩週內回電預約回診。我們的電話是2234-5678。謝謝，祝您下午愉快。",
      items: [
        {
          id: "L1-03",
          q: "What does the caller want Mr. Chen to do?",
          opts: [
            "Come to the clinic immediately for further tests",
            "Call the doctor directly to discuss his cholesterol",
            "Repeat his blood test within two weeks",
            "Arrange an appointment to talk with the doctor"
          ],
          a: 3,
          skill: "目的（留言要求）",
          en: "The caller asks him to 'call us back to book a follow-up appointment,' because the doctor wants to discuss the results 'in person,' so (D) is correct. (B) is tempting, but she says the doctor prefers to talk 'in person rather than over the phone,' and (A) contradicts 'There's no need to rush.'",
          zh: "來電者請他「回電預約回診」，因為醫師希望「當面」討論檢查結果，故選 (D)。(B) 容易誤選，但留言明確說醫師希望當面談「而不是在電話裡」；(A) 則與「不用急」矛盾。",
          tip: "語音留言題的答案通常在最後的請求句（please ...），先抓動詞 call back / book，再排除與 no need to rush 等限定語矛盾的選項。"
        }
      ]
    },
    {
      id: "L1-04",
      say: [
        { s: "M", t: "So, how's the new project management software going over with your team?" },
        { s: "W", t: "Let's just say the jury's still out. Half of them love the dashboards; the other half keep emailing me spreadsheets anyway." },
        { s: "M", t: "Old habits die hard. Did IT run any training sessions?" },
        { s: "W", t: "One, and it was during the Lunar New Year rush, so attendance was dismal." },
        { s: "M", t: "Maybe it's worth asking them for a second round now that things have calmed down." },
        { s: "W", t: "That's not a bad idea. I'll put in a request this week." }
      ],
      tr: "M：新的專案管理軟體在你們團隊用得怎麼樣？\nW：這麼說吧，還很難下定論。一半的人很愛它的儀表板，另一半還是照樣寄試算表給我。\nM：老習慣很難改。資訊部有辦過訓練課程嗎？\nW：辦過一次，但剛好在農曆年前最忙的時候，所以出席率慘不忍睹。\nM：現在比較不忙了，也許值得請他們再辦一次。\nW：這主意不錯，我這週就提出申請。",
      items: [
        {
          id: "L1-04",
          q: "What does the woman imply about the new software?",
          opts: [
            "It has been rejected by most of her team.",
            "It is too early to judge whether it has succeeded.",
            "It is less useful than the old spreadsheets.",
            "It was introduced without any training."
          ],
          a: 1,
          skill: "推論言外之意（慣用語）",
          en: "'The jury's still out' means a final judgment has not yet been reached, and her team is split half and half, so (B) is correct. (D) is tempting, but she says IT ran one session; it was simply poorly attended. (A) is wrong because half the team loves it.",
          zh: "the jury's still out 意思是「尚無定論」，加上團隊一半喜歡、一半不用，因此現在還難以判斷成敗，故選 (B)。(D) 容易誤選，但她說資訊部辦過一次訓練，只是出席率很低；(A) 錯在有一半的人很喜歡。",
          tip: "高級聽力常考慣用語，若一時想不起意思，就用說話者接下來的補充（half love it, half don't）反推出「意見分歧、尚無定論」。"
        }
      ]
    },
    {
      id: "L1-05",
      say: [
        { s: "W", t: "Did you see the city council finally approved the protected bike lanes on Zhongshan Road?" },
        { s: "M", t: "I did. I'm all for cycling, but I'm not sure removing a whole lane of parking was the smartest move." },
        { s: "W", t: "The shop owners were up in arms about that at the hearing." },
        { s: "M", t: "And you can't really blame them. Half their customers drive in from the suburbs." },
        { s: "W", t: "Well, studies from other cities suggest foot traffic actually goes up once streets become more pleasant." },
        { s: "M", t: "Maybe so, but I'll believe it when I see it." }
      ],
      tr: "W：你有看到市議會終於通過中山路的專用自行車道了嗎？\nM：看到了。我很支持騎自行車，但我不確定拿掉一整條停車道是不是明智之舉。\nW：店家們在公聽會上對這點非常憤怒。\nM：也不能怪他們，他們有一半的客人是從郊區開車來的。\nW：嗯，其他城市的研究顯示，街道變得更舒適之後，步行人潮其實會增加。\nM：也許吧，但我要親眼看到才會相信。",
      items: [
        {
          id: "L1-05",
          q: "What is the man's attitude toward the new policy?",
          opts: [
            "He is skeptical that it will benefit local businesses.",
            "He opposes cycling infrastructure in general.",
            "He is convinced by the evidence from other cities.",
            "He thinks the shop owners have overreacted."
          ],
          a: 0,
          skill: "說話者態度",
          en: "The man doubts the parking removal and answers the evidence about foot traffic with 'I'll believe it when I see it,' so he is skeptical it will help shops (A). (D) is tempting because the shop owners' anger is discussed, but he says 'you can't really blame them.' (B) contradicts 'I'm all for cycling.'",
          zh: "男子質疑拿掉停車道的做法，對於步行人潮會增加的研究，他回應「要親眼看到才會相信」，顯示他懷疑此政策對店家有利，故選 (A)。(D) 容易誤選，但他說「也不能怪他們」，表示同情店家；(B) 則與「我很支持騎自行車」矛盾。",
          tip: "態度題要同時抓「正面讓步」與「負面轉折」：I'm all for X, but... 和 Maybe so, but... 的重點都在 but 之後。"
        }
      ]
    },
    {
      id: "L1-06",
      say: [
        { s: "N", t: "Tired of juggling five different apps just to manage your money? Meet LedgerLeaf, the all-in-one budgeting tool built for busy professionals. LedgerLeaf links securely to your bank accounts, sorts every expense automatically, and sends you a gentle nudge before you overspend. And unlike other apps, we never sell your data to advertisers. Download LedgerLeaf before the end of the month and enjoy your first three months free. After that, it's just ninety-nine dollars a month. LedgerLeaf. Your money, finally in one place." }
      ],
      tr: "還在為了管理金錢而在五個不同的應用程式之間疲於奔命嗎？來認識 LedgerLeaf，專為忙碌上班族打造的一站式理財工具。LedgerLeaf 能安全連結您的銀行帳戶，自動分類每一筆支出，並在您超支前溫和提醒。而且與其他應用程式不同，我們絕不把您的資料賣給廣告商。月底前下載 LedgerLeaf，前三個月免費，之後每月只要九十九元。LedgerLeaf，讓您的錢終於集中在一個地方。",
      items: [
        {
          id: "L1-06",
          q: "What does the advertisement emphasize as a difference between LedgerLeaf and its competitors?",
          opts: [
            "It links to more bank accounts.",
            "It offers a longer free trial.",
            "It protects users' personal information.",
            "It sorts expenses automatically."
          ],
          a: 2,
          skill: "細節（比較）",
          en: "The only explicit comparison is 'unlike other apps, we never sell your data to advertisers,' which means it protects personal information (C). (D) is tempting because automatic sorting is a real feature, but the ad never says competitors lack it; likewise the free trial in (B) is not compared with anyone else's.",
          zh: "廣告中唯一明確的比較是「與其他應用程式不同，我們絕不把您的資料賣給廣告商」，也就是保護個人資料，故選 (C)。(D) 容易誤選，因為自動分類確實是產品功能，但廣告並未說競爭者沒有這項功能；(B) 的免費試用也沒有和其他產品比較。",
          tip: "題目問 difference 時，專心等 unlike、compared with、than 等比較訊號詞；其他功能介紹再多，都不是「差異」的答案。"
        }
      ]
    },
    {
      id: "L1-07",
      say: [
        { s: "M", t: "Are you still flying to the conference in Lisbon next month?" },
        { s: "W", t: "That was the plan, but the department just froze all overseas travel funding until the new fiscal year." },
        { s: "M", t: "Ouch. Couldn't you pay your own way and get reimbursed later?" },
        { s: "W", t: "I asked. Finance said there's no guarantee, so I'd essentially be gambling fifteen hundred euros." },
        { s: "M", t: "What about presenting remotely? A lot of conferences allow that now." },
        { s: "W", t: "They do, actually. It's not the same as being in the room, but I'd rather that than pull my paper." }
      ],
      tr: "M：你下個月還是要飛去里斯本開研討會嗎？\nW：原本是這樣計畫，但系上剛凍結所有出國差旅經費，直到新的會計年度。\nM：真慘。你不能先自費，之後再請款嗎？\nW：我問過了。會計室說不保證能核銷，所以我等於是拿一千五百歐元去賭。\nM：那線上發表呢？現在很多研討會都允許。\nW：這場其實可以。雖然跟親自在現場不一樣，但總比撤回論文好。",
      items: [
        {
          id: "L1-07",
          q: "What will the woman probably do?",
          opts: [
            "Pay for the trip herself and request reimbursement",
            "Give her presentation online",
            "Withdraw her paper from the conference",
            "Wait until the new fiscal year to travel"
          ],
          a: 1,
          skill: "下一步行動",
          en: "When the man suggests presenting remotely, she says, 'I'd rather that than pull my paper,' so she will most likely present online (B). (C) is tempting because 'pull my paper' is heard, but it is the option she rejects. (A) is unlikely because she would be 'gambling fifteen hundred euros.'",
          zh: "男子建議線上發表時，她說「總比撤回論文好」，表示她最可能選擇線上發表，故選 (B)。(C) 容易誤選，因為錄音出現 pull my paper（撤回論文），但那是她不想做的選項；(A) 自費有拿一千五百歐元去賭的風險，她並不打算這麼做。",
          tip: "I'd rather A than B 的句型中，A 是選擇、B 是放棄；下一步行動題常把 B 的字眼放進選項當陷阱。"
        }
      ]
    },
    {
      id: "L1-08",
      say: [
        { s: "N", t: "Welcome back to Gadget Check. This week I've been testing the Aura Pro noise-cancelling headphones. On paper, they're impressive: forty hours of battery life and a feather-light frame. And yes, the sound quality is superb. But here's my problem. The touch controls are so sensitive that every time I adjusted them on my head, I accidentally paused my music. At nearly four hundred dollars, that's not a minor annoyance. If the company fixes this in a software update, I'd happily recommend them. Until then, I'd hold off." }
      ],
      tr: "歡迎回到《科技開箱》。這週我在測試 Aura Pro 降噪耳機。從規格上看，它很亮眼：四十小時的電池續航力，加上輕如羽毛的機身。沒錯，音質也非常出色。但我的問題在這裡：觸控按鍵太敏感了，每次我在頭上調整耳機，都會不小心把音樂暫停。售價將近四百美元，這可不是小小的困擾。如果廠商透過軟體更新修正這個問題，我會很樂意推薦。在那之前，我會先觀望。",
      items: [
        {
          id: "L1-08",
          q: "What is the reviewer's overall recommendation?",
          opts: [
            "Buy them because the sound quality justifies the price",
            "Choose them over lighter models for long trips",
            "Avoid them because the battery life is disappointing",
            "Wait before buying them until a flaw is corrected"
          ],
          a: 3,
          skill: "說話者態度（結論）",
          en: "The reviewer concludes, 'If the company fixes this in a software update, I'd happily recommend them. Until then, I'd hold off,' which means wait until the touch-control flaw is fixed (D). (A) is tempting because the reviewer praises the 'superb' sound, but the problem outweighs it at this price; (C) is wrong because the battery life is praised.",
          zh: "評論者最後說「如果廠商透過軟體更新修正，我會樂意推薦；在那之前，我會先觀望」，意思是等觸控問題修好再買，故選 (D)。(A) 容易誤選，因為他稱讚音質出色，但以這個價格來說，缺點更重要；(C) 錯在電池續航力是被稱讚的優點。",
          tip: "評論類談話先褒後貶時，結論通常在最後一兩句；hold off（暫緩）、hold out for 等片語動詞要特別熟悉。"
        }
      ]
    },
    {
      id: "L1-09",
      say: [
        { s: "W", t: "You look exhausted. Are you still covering for Kevin while he's on leave?" },
        { s: "M", t: "For three weeks now. I'm basically doing two jobs, and my manager keeps saying it's only temporary." },
        { s: "W", t: "Temporary has a way of becoming permanent if nobody says anything." },
        { s: "M", t: "I know, I know. I just don't want to come across as someone who can't handle pressure." },
        { s: "W", t: "Asking for realistic priorities isn't weakness. It's exactly what a good manager would want to hear." }
      ],
      tr: "W：你看起來好累。你還在幫休假的凱文代班嗎？\nM：已經三個禮拜了。我基本上是一個人做兩份工作，而我的主管一直說這只是暫時的。\nW：如果沒人開口，「暫時」往往就會變成「永久」。\nM：我知道，我知道。我只是不想讓人覺得我承受不了壓力。\nW：要求訂出合理的優先順序不是軟弱，這正是好主管會想聽到的。",
      items: [
        {
          id: "L1-09",
          q: "Why does the woman say \"temporary has a way of becoming permanent\"?",
          opts: [
            "To encourage the man to raise his concerns",
            "To suggest that the man apply for Kevin's position",
            "To criticize the man for complaining too much",
            "To explain why the man's manager is under pressure"
          ],
          a: 0,
          skill: "說話目的",
          en: "She adds 'if nobody says anything' and later tells him asking for priorities 'isn't weakness,' so her point is to push him to speak up (A). (C) is tempting if you hear her line as a rebuke, but she is clearly on his side; (B) and (D) are never suggested.",
          zh: "她說「如果沒人開口」，之後又說要求排定優先順序「不是軟弱」，可見她是在鼓勵男子把問題說出來，故選 (A)。(C) 容易誤選，若把她的話聽成責備就會選錯，但她其實是站在男子這一邊；(B)、(D) 錄音中都沒有暗示。",
          tip: "「為什麼說這句話」的題目，要看這句話前後的條件（if nobody says anything）與後續發展，判斷是鼓勵、警告還是批評。"
        }
      ]
    },
    {
      id: "L1-10",
      say: [
        { s: "M", t: "The bank called. If we refinance now, our monthly mortgage payment drops by about six thousand New Taiwan dollars." },
        { s: "W", t: "That sounds great, but what about the fees? Last time we looked, the penalty for breaking the current loan wiped out most of the savings." },
        { s: "M", t: "That's the thing. The penalty period ended in October, so it's just the standard processing fee now." },
        { s: "W", t: "Oh, then that changes everything. How soon can we get the paperwork going?" },
        { s: "M", t: "I'll call them back this afternoon." }
      ],
      tr: "M：銀行打電話來了。如果我們現在轉貸，每個月的房貸會少繳大約新台幣六千元。\nW：聽起來很棒，但手續費呢？上次我們評估時，提前清償現有貸款的違約金幾乎吃掉了大部分省下的錢。\nM：重點就在這裡。違約金的期限十月就結束了，所以現在只剩一般的作業手續費。\nW：喔，那情況就完全不同了。我們最快什麼時候可以開始辦文件？\nM：我今天下午就回電給他們。",
      items: [
        {
          id: "L1-10",
          q: "Why does the woman change her mind?",
          opts: [
            "The bank has agreed to waive the processing fee.",
            "The monthly savings are larger than she expected.",
            "They no longer have to pay a penalty for refinancing.",
            "Interest rates are expected to rise after October."
          ],
          a: 2,
          skill: "細節（原因）",
          en: "Her worry was the early-repayment penalty, and the man explains, 'The penalty period ended in October,' to which she replies, 'then that changes everything,' so (C) is correct. (A) is tempting because 'processing fee' is mentioned, but that fee still applies; (D) misuses 'October.'",
          zh: "她原本擔心提前清償的違約金，男子說明「違約金期限十月就結束了」，她才說「那情況就完全不同了」，故選 (C)。(A) 容易誤選，因為錄音提到 processing fee，但作業手續費仍然要付，並沒有被免除；(D) 則是誤用 October 這個字。",
          tip: "「改變心意」題要找轉折點：說話者原本的顧慮是什麼、哪一句話消除了顧慮，答案就是那句話的同義改寫。"
        }
      ]
    },
    {
      id: "L1-11",
      say: [
        { s: "N", t: "Good morning, everyone. A quick update before we start. As many of you know, the fourth floor renovation was supposed to wrap up this Friday. Unfortunately, the contractor has run into problems with the wiring, so the work will now continue until at least the end of next month. In the meantime, the marketing and design teams will stay in the temporary space on the second floor. We've also booked the large meeting room on the sixth floor every Tuesday and Thursday for anyone who needs a quiet place to work. Thanks for bearing with us." }
      ],
      tr: "大家早安。開始之前先快速更新一件事。如各位所知，四樓的整修原本應該在這週五完工。很遺憾，承包商在配線上遇到問題，所以工程至少會延續到下個月底。在這段期間，行銷與設計團隊會繼續待在二樓的臨時辦公區。我們也預訂了六樓的大會議室，每週二、週四開放給需要安靜工作空間的同仁使用。感謝大家的耐心配合。",
      items: [
        {
          id: "L1-11",
          q: "What is the main purpose of the announcement?",
          opts: [
            "To introduce a new contractor for the renovation",
            "To inform staff that a project has been delayed",
            "To ask the marketing team to move to the sixth floor",
            "To explain the cost of fixing the wiring"
          ],
          a: 1,
          skill: "主旨目的",
          en: "The key line is that the renovation 'was supposed to wrap up this Friday' but 'will now continue until at least the end of next month,' so the main purpose is to announce a delay (B). (C) is tempting because the sixth-floor room is mentioned, but the marketing team 'will stay' on the second floor; the room is only an extra option.",
          zh: "關鍵句是整修「原本應該這週五完工」，但「至少會延續到下個月底」，因此公告主旨是通知工程延誤，故選 (B)。(C) 容易誤選，因為有提到六樓會議室，但行銷團隊是「繼續待在」二樓，六樓只是額外提供的空間。",
          tip: "公告主旨通常在 was supposed to... Unfortunately... 這類「原定計畫＋變化」的句子，後面的安排細節多半是誘答選項的來源。"
        }
      ]
    },
    {
      id: "L1-12",
      say: [
        { s: "W", t: "I finally went to the new contemporary art exhibition at the museum downtown." },
        { s: "M", t: "And? Everyone I know has been raving about it." },
        { s: "W", t: "Well, the installations were visually stunning, I'll give them that. But I came away feeling like style had won out over substance." },
        { s: "M", t: "Really? The reviews kept saying it was thought-provoking." },
        { s: "W", t: "Provoking, maybe. Thought, not so much. Most of the wall texts just repeated fashionable buzzwords." }
      ],
      tr: "W：我終於去看了市中心美術館那檔新的當代藝術展。\nM：結果呢？我認識的人都讚不絕口。\nW：嗯，那些裝置作品在視覺上很震撼，這點我承認。但我看完的感覺是形式壓過了內涵。\nM：真的嗎？評論一直說它很發人深省。\nW：「刺激」也許有，「深思」倒不太多。大部分的展牆說明只是在重複流行術語。",
      items: [
        {
          id: "L1-12",
          q: "What does the woman think of the exhibition?",
          opts: [
            "It was too difficult for ordinary visitors to understand.",
            "It deserved the positive reviews it received.",
            "It lacked visually interesting works.",
            "It looked impressive but lacked depth."
          ],
          a: 3,
          skill: "說話者態度",
          en: "She admits the works were 'visually stunning' but says 'style had won out over substance,' meaning it looked impressive but lacked depth (D). (C) is the reverse of what she says about the visuals, and (B) is wrong because she questions the reviews' claim that it was 'thought-provoking.'",
          zh: "她承認作品「視覺上很震撼」，但認為「形式壓過了內涵」，也就是外表亮眼卻缺乏深度，故選 (D)。(C) 與她對視覺效果的評價正好相反；(B) 錯在她質疑評論所說的「發人深省」。",
          tip: "I'll give them that 表示讓步承認優點，真正的批評在後面；style over substance 是高級常見的評論慣用語，務必熟記。"
        }
      ]
    },
    {
      id: "L1-13",
      say: [
        { s: "N", t: "In local news, Taichung's city government has announced a pilot program that will allow residents to report potholes and broken streetlights through a messaging app. Officials say the goal is to cut average repair times, which currently stand at around nine days, by half within the first year. The program will launch in three districts in March. However, some council members have questioned whether the city has enough maintenance crews to handle what they expect will be a sharp rise in reports. The mayor's office says it will review staffing after six months." }
      ],
      tr: "地方新聞。台中市政府宣布一項試辦計畫，讓市民可以透過通訊軟體通報路面坑洞與故障路燈。官員表示，目標是在第一年內把目前約九天的平均修復時間縮短一半。計畫將於三月在三個行政區上路。不過，部分議員質疑市府是否有足夠的養護人力，來因應他們預期會大幅增加的通報量。市長辦公室表示，將在六個月後檢討人力配置。",
      items: [
        {
          id: "L1-13",
          q: "What concern have some council members raised?",
          opts: [
            "The app may not be accessible to elderly residents.",
            "The program should include more than three districts.",
            "There may not be enough workers to respond to reports.",
            "Repair times are already shorter than officials claim."
          ],
          a: 2,
          skill: "細節（疑慮）",
          en: "The council members 'questioned whether the city has enough maintenance crews to handle' more reports, so (C) is correct; 'crews' is paraphrased as 'workers.' (B) is tempting because 'three districts' is heard, but no one says the program should be larger.",
          zh: "議員們「質疑市府是否有足夠的養護人力」來處理增加的通報，故選 (C)，maintenance crews 被改寫為 workers。(B) 容易誤選，因為錄音提到「三個行政區」，但沒有人主張應擴大試辦範圍。",
          tip: "新聞題中 However 之後常出現反對意見；先預讀題目中的 concern，聽到 However, some ... questioned 時立刻專注。"
        }
      ]
    },
    {
      id: "L1-14",
      say: [
        { s: "M", t: "Professor Lee, I've revised the literature review chapter based on your comments." },
        { s: "W", t: "Thanks, Daniel. I skimmed it last night. It's much tighter, but I'm still not hearing your own voice in it." },
        { s: "M", t: "My own voice? I thought I was supposed to stay objective." },
        { s: "W", t: "Objective doesn't mean passive. Right now you're summarizing one study after another. I want to know which arguments you find convincing, and why." },
        { s: "M", t: "So you'd like me to evaluate the sources, not just describe them." },
        { s: "W", t: "Exactly." }
      ],
      tr: "M：李教授，我已經依照您的意見修改了文獻探討這一章。\nW：謝謝你，丹尼爾。我昨晚大略看過了，精簡很多，但我還是看不到你自己的觀點。\nM：我自己的觀點？我以為我應該保持客觀。\nW：客觀不等於被動。你現在只是一篇接一篇地摘要研究。我想知道你覺得哪些論點有說服力，以及原因。\nM：所以您希望我評估這些文獻，而不只是描述它們。\nW：沒錯。",
      items: [
        {
          id: "L1-14",
          q: "What does the professor want Daniel to do?",
          opts: [
            "Take a critical position on the research he reviews",
            "Make the chapter shorter and more objective",
            "Include more studies in his literature review",
            "Write in a more personal and informal style"
          ],
          a: 0,
          skill: "推論說話者意圖",
          en: "She wants to know 'which arguments you find convincing, and why,' and agrees when he says 'evaluate the sources, not just describe them,' so (A) is correct. (D) is tempting because of 'your own voice,' but she means critical judgment, not an informal style; (B) is wrong because the chapter is already 'much tighter.'",
          zh: "教授想知道「你覺得哪些論點有說服力以及原因」，並同意他「評估文獻而不只是描述」的說法，故選 (A)。(D) 容易誤選，因為她說了 your own voice，但指的是批判性判斷，而非口語化的寫作風格；(B) 錯在這章已經「精簡很多」了。",
          tip: "學術情境的 voice、critical、evaluate 都指「提出自己的判斷」；最後男子的換句話說（So you'd like me to...）加上 Exactly，就是答案所在。"
        }
      ]
    },
    {
      id: "L1-15",
      say: [
        { s: "N", t: "Hello and welcome to Second Act, the podcast about people who change careers after forty. I'm your host, Mei. Today's guest spent twenty years as a corporate lawyer in Taipei before walking away to open a small tea farm in Nantou. Plenty of people dream about doing something like that. Very few actually do it, and even fewer will tell you honestly what it cost them. Our guest has promised to do just that. So if you've ever wondered whether the grass really is greener on the other side, stay with us." }
      ],
      tr: "大家好，歡迎收聽《人生下半場》，這是一個關於四十歲後轉換跑道者的 Podcast。我是主持人梅。今天的來賓在台北當了二十年的企業律師，之後毅然離開，到南投開了一座小茶園。很多人都夢想過做這樣的事，但真正去做的人很少，願意誠實告訴你付出多少代價的人更少。我們的來賓答應要做到這一點。所以，如果你曾經好奇「別人家的草地是不是真的比較綠」，請繼續收聽。",
      items: [
        {
          id: "L1-15",
          q: "What does the host suggest the episode will offer?",
          opts: [
            "Practical advice on starting a tea business",
            "A frank account of the difficulties of changing careers",
            "Legal tips for people leaving corporate jobs",
            "Proof that career changes usually lead to happiness"
          ],
          a: 1,
          skill: "推論（節目內容）",
          en: "The host says few people 'will tell you honestly what it cost them' and 'Our guest has promised to do just that,' so the episode offers a frank account of the difficulties (B). (A) and (C) misuse 'tea farm' and 'lawyer' from the guest's background, and (D) is wrong because questioning whether 'the grass really is greener' implies the answer may be no.",
          zh: "主持人說很少人「願意誠實告訴你付出多少代價」，而「來賓答應要做到這一點」，可見節目會坦白分享轉職的辛苦，故選 (B)。(A)、(C) 是誤用來賓背景中的「茶園」與「律師」；(D) 錯在主持人用「草地是否真的比較綠」提出疑問，暗示答案不一定是肯定的。",
          tip: "節目開場題要找 promised to / today we'll / stay with us 等預告句；來賓背景的名詞（律師、茶園）多半只是誘答材料。"
        }
      ]
    }
  ]
};
