/* 全民英檢優級原創模擬考 Test 1｜寫作與口說。Gary Learning Hub 原創編寫，與 LTTC 官方試題無關。 */
window.GS_W = {
  prompt: `You are taking a university course called "Memory, Place and Public Life". Your instructor has asked everyone to write a short academic paper that will be read by the instructor and the other students.

Using the radio programme and the article, write a paper of about 750 words in which you

1. summarise the main reasons the programme gives for rebuilding a lost place, and the main reasons the article gives for hesitating;
2. explain how the two sources relate to each other: where they really disagree, and where they agree more than they first seem to;
3. state your own position on when, if ever, a community should rebuild a landmark it has lost, and support it with reasons and at least one example that does not come from either source.

Use your own words. If you copy more than three words in a row from the programme or the article, put them in quotation marks.`,
  promptZh: `你正在修一門大學課程「記憶、地方與公共生活」。老師請每位同學寫一篇簡短的學術報告，讀者是老師和其他同學。

請根據廣播節目和文章，寫一篇約 750 字的報告，內容要：

1. 摘要節目支持重建失去之地的主要理由，以及文章主張遲疑的主要理由；
2. 說明兩份資料的關係：真正的分歧在哪裡，又有哪些地方其實比乍看之下更一致；
3. 說明你自己的立場：社群在什麼情況下（如果有的話）應該重建失去的地標，並提出理由，以及至少一個不是來自這兩份資料的例子。

請用自己的話寫。若連續照抄節目或文章超過三個字，請加上引號。`,
  plan: [
    ["0:00–0:15", "聽節目（正式考試只播一次）。筆記分三欄：理由、限制條件、金句。不要抄句子，只記關鍵字。"],
    ["0:15–0:50", "讀文章。每一節用一句話寫下「作者在做什麼」：提出論點、舉例、讓步，還是反駁。"],
    ["0:50–1:05", "畫對照表：兩邊都同意什麼、真正不同意什麼。最後寫下你自己的一句話立場。"],
    ["1:05–2:20", "寫初稿，建議分配：開頭 80 字、兩份資料摘要 220 字、比較 170 字、自己的立場和例子 230 字、結尾 50 字。"],
    ["2:20–2:50", "修改：檢查每段的主題句、銜接、用詞精準度，把照抄的字串改寫掉。"],
    ["2:50–3:00", "最後校對文法、拼字和字數。"]
  ],
  model: {
    title: "Rebuilding for the Living",
    titleZh: "為活著的人重建",
    paras: [
      [`When a familiar building disappears, two questions are usually asked as though they were one: can we put it back, and should we? Engineers have made the first much easier to answer, which makes the second harder to avoid. The radio programme on the reconstructed market at Marrowby and the essay "The Comfort of Copies" approach that second question from opposite directions. In this paper I argue that they nevertheless share a good deal of ground, and that rebuilding is defensible when it restores an interrupted way of life rather than an admired appearance.`,
       `熟悉的建築消失時，人們常把兩個問題當成一個來問：我們能不能把它放回去？又該不該？工程師已經讓第一個問題容易回答得多，第二個問題也就更難迴避。介紹 Marrowby 重建市場的廣播節目，和〈複製品帶來的安慰〉這篇文章，從相反的方向走向第二個問題。我在本文主張，兩者其實有不少共同立場；而重建若是為了恢復被打斷的生活方式，而不是為了恢復令人欣賞的外觀，就站得住腳。`,
       `開頭段：點出議題、介紹兩份資料、最後一句給出清楚的立場。讀者讀完第一段就知道你要證明什麼（作者角色、組織）。`],
      [`The programme's case rests on use, skill and candour. Its traders had not lost a monument so much as a weekly rhythm, and temporary tents could not replace it. Its architect holds that a timber structure resembles a composition which can be performed again, provided that reliable records survive; he adds that the project trained a new generation of carpenters. Crucially, the builders advertised what they had done. New beams carry dates, an undocumented balustrade was designed in openly modern steel, and a scorched column was left standing to remind visitors of the fire.`,
       `節目的論點建立在三件事上：使用、技藝與坦白。攤商失去的與其說是紀念建築，不如說是每週的生活節奏，臨時帳篷無法取代。建築師認為，只要留有可靠的紀錄，木造結構就像一首可以再次演出的樂曲；他還補充，這項工程訓練了新一代木匠。關鍵在於，建造者公開說明自己做了什麼：新樑上有年份，沒有紀錄的欄杆以明白可見的現代鋼材設計，一根燒焦的柱子留在原地，提醒訪客那場火災。`,
       `摘要節目：用三個名詞當骨架（use, skill and candour），再各給一個具體細節。只挑重點，不照順序重播（內容適切性）。`],
      [`The essay replies that old material is evidence, and that a replica can teach us nothing its makers did not already know. It finds the musical analogy misleading, because the drawings we inherit are generally later descriptions rather than original instructions, and because choosing which version to restore is itself a political act. Its Berlin example shows one generation's memories being cleared away to accommodate an older and prettier one. The author also fears that easy digital replication will weaken our determination to protect what still stands, and that money will follow fame instead of need.`,
       `文章則回應：舊材料就是證據，而複製品教不了我們任何製作者原本不知道的事。作者認為音樂的比喻會誤導人，因為我們繼承的圖面通常是事後的描述，而不是最初的施工指示；而且選擇要恢復哪個版本，本身就是政治行為。文中柏林的例子顯示，一代人的記憶被清走，好容納一段更古老、更漂亮的記憶。作者也擔心，輕易的數位複製會削弱我們保護現存事物的決心，而錢會跟著名氣走，而不是跟著需求走。`,
       `摘要文章：動詞有變化（replies, finds, shows, fears），清楚標示這是作者的看法，不是你的。`],
      [`The deepest disagreement, then, concerns what a building is. For the architect it is a pattern that outlives its timber; for the essayist it is a unique object to which things have happened. Yet in practice the two camps converge to a surprising degree. Both refuse to fill gaps in the record with guesswork. Both distrust pledges announced while a town is still in shock. Both think a rebuilt place must confess its age, and both ask who will actually use it. Indeed, Marrowby would probably pass the first three of the essayist's four tests. Only the last, the price of what was not done instead, remains genuinely open, and one trader admits as much.`,
       `因此，最深的分歧在於「建築是什麼」。對建築師來說，它是比木料活得更久的「型」；對文章作者來說，它是一個有過經歷的獨一無二的物件。但在實務上，兩個陣營的接近程度令人意外：都拒絕用猜測填補紀錄的空白；都不信任全鎮還在震驚時就宣布的承諾；都認為重建之地必須坦承自己的年齡；也都追問誰會真的使用它。事實上，Marrowby 大概能通過作者四道檢驗中的前三道，只有最後一道，也就是「因此沒做的事」所付出的代價，仍然沒有定論，而一位攤商自己也承認這一點。`,
       `比較段是拉開差距的地方：先說「表面與深層的分歧」，再列出共同點，最後用文章的標準去檢驗節目的案例。這就是「整合」，不是把兩份摘要並排。`],
      [`My own position begins from that convergence. A community should rebuild when a living practice has been cut off, when the evidence is sound, and when the result will not pretend that nothing happened. Where these conditions are missing, it should find another way to remember. Wufeng, in central Taiwan, illustrates both halves of this rule. The earthquake of September 1999 brought down most of the Lin family mansion there. Because it was closely documented, and because craftsmen could still be found who understood its joinery, it was patiently put back together, and visitors walk through its courtyards today.`,
       `我自己的立場就從這個交會點出發。當一種活著的實踐被切斷、證據可靠，而且成果不會假裝什麼都沒發生過，社群就應該重建；缺少這些條件時，就該找別的方式來記得。台灣中部的霧峰正好說明這條原則的兩面。1999 年 9 月的地震震倒了那裡大半的林家宅第。由於留有詳細紀錄，也還找得到懂得榫卯的匠師，宅第被耐心地重新拼合起來，如今訪客可以走過它的院落。`,
       `立場段：先用一句話講出條件（三個 when 平行結構），再舉來源之外的例子。例子要具體：地點、時間、結果。`],
      [`A short drive away, at a junior high school wrecked on the same night, the opposite choice was made. The collapsed classrooms and the buckled running track were stabilised, roofed over and turned into a museum. Pupils needed a school, but they did not need that one, and a new campus could be built elsewhere. What the country needed was a place where the force of the event could still be seen. Neither decision would have made sense at the other address. The contrast suggests that the right question is not whether reconstruction is honest in general, but what each particular place is for.`,
       `開車不遠處，有一所同一夜被震毀的國中，那裡做了相反的選擇。倒塌的教室和扭曲隆起的跑道被加固、蓋上屋頂，變成博物館。學生需要學校，但不需要「那一所」，新校園可以蓋在別處。國家需要的，是一個仍能看見那場地震威力的地方。這兩個決定要是對調地址，就都說不通了。這個對比顯示，該問的不是重建整體而言誠不誠實，而是每一個特定的地方是為了什麼而存在。`,
       `第二個例子和第一個形成對比，讓論點從「可不可以」提升到「這個地方的用途是什麼」。這種推進會讓讀者覺得有收穫（寫作效果）。`],
      [`It may be objected that such conditions are elastic, and that any determined mayor could claim to satisfy them. That is a fair warning, and it is why the essay's insistence on delay seems to me its most practical contribution. Conditions only bite if there is time to test them, in public, before contracts are signed. Any town which has gathered its photographs, priced its alternatives and heard its dissenters will find it much harder to deceive itself. A year of consultation costs little beside a century of regret.`,
       `也許有人會反對：這些條件很有彈性，任何有決心的市長都能宣稱自己符合。這個提醒很合理，也正因如此，我認為文章堅持「慢下來」，是它最實際的貢獻。唯有在簽約之前，有時間公開檢驗，這些條件才真正有約束力。一座城鎮如果蒐集過照片、估算過其他方案的價格、聽過反對者的意見，就很難再騙自己。跟一百年的懊悔相比，花一年諮詢的代價很小。`,
       `讓步與回應：主動提出最強的反對意見，再用來源中的觀點回答。這是優級文章和高級文章常見的差別。`],
      [`Rebuilding, in short, is neither a forgery nor a cure. It is a promise that a place still has work to do. Where that is true, we should build, and sign our names. Where it is not, we should leave the gap, and explain it.`,
       `總之，重建既不是偽造，也不是解藥，而是一個承諾：這個地方還有工作要做。如果真是這樣，我們就該動手蓋，並簽上自己的名字；如果不是，就該留下空缺，並說明原因。`,
       `結尾：不重複前文，用一個新的說法收束立場。短句製造力道。`]
    ]
  },
  phrases: [
    ["The programme's case rests on X, Y and Z.", "節目的論點建立在 X、Y、Z 上。（摘要時先給骨架）"],
    ["The deepest disagreement concerns what … is.", "最深的分歧在於……是什麼。（從表面差異進到根本差異）"],
    ["Yet in practice the two camps converge to a surprising degree.", "但在實務上，兩個陣營的接近程度令人意外。"],
    ["… is defensible when it … rather than …", "當它是……而不是……時，就站得住腳。（有條件的立場）"],
    ["It may be objected that … That is a fair warning, and it is why …", "也許有人會反對……這個提醒很合理，也正因如此……（讓步後推進）"],
    ["The right question is not whether … but what …", "該問的不是……，而是……。（重新定義問題）"],
    ["X would probably pass the first three of the author's four tests.", "X 大概能通過作者四道檢驗中的前三道。（用一份資料檢驗另一份）"],
    ["Neither decision would have made sense at the other address.", "這兩個決定要是對調，就都說不通了。"]
  ],
  tips: [
    "先整合、再評論。官方首次優級測驗的研究報告指出，常見失分原因是摘要太長、自己的論述太短。摘要兩份資料合計控制在 250 字以內。",
    "每次提到來源都要標明是誰說的，例如 the architect holds…、the essayist replies…，讀者才分得清哪些是你的意見。",
    "立場要有條件，不要只說贊成或反對。用 when、provided that、only if 寫出你的界線。",
    "自備的例子要有地點、時間和結果。一個講透的例子，勝過三個只提到名字的例子。",
    "連續超過三個字和原文一樣就要加引號。改寫時先換句子結構，再換單字。",
    "全篇維持同一種正式程度：學術報告避免 kids、a lot of、gonna 這類口語，也不必堆砌艱澀字。",
    "六項標準要全部通過才算過，所以檢查時不要只看文法，最弱的那一項才是關鍵。"
  ],
  rubric: [
    ["內容適切性", "Relevance and adequacy", "完全切題，三項任務都做到；重點取材正確，個人意見有足夠的論據，篇幅足夠。", "三個要點都回答了，兩份資料的重點沒有誤解，並有來源以外的例子。"],
    ["組織與連貫性", "Coherence and organization", "全文邏輯清楚，分段適當，銜接手法多樣且正確。", "每段有主題句；段落順序不能隨意對調；沒有連續用同一個連接詞。"],
    ["遣詞用字", "Lexical use", "詞彙範圍廣，精準而且得體，極少錯誤。", "抽象概念說得清楚；同一個字沒有不必要地一再重複；搭配詞自然。"],
    ["文法結構", "Grammatical use", "句型多樣，運用正確得體，極少錯誤。", "長短句交錯；時態一致；沒有影響理解的句構錯誤。"],
    ["寫作效果", "Effect on the target reader", "從頭到尾抓住讀者興趣，達到預期效果。", "老師和同學讀完會記得你的論點，而且學到新東西。"],
    ["作者角色", "Writer's role", "語體符合任務，寫作目的清楚。", "全篇像一位修課學生寫給課堂的報告，正式程度一致。"]
  ]
};

window.GS_S = {
  prompt: `Your university is holding a public forum called "After the Loss". You have been invited to give a 10-minute presentation on the question

"Who should decide what happens to a place that has been lost, and how should they decide?"

Draw on the radio programme, the article and the ideas in your own paper. In your presentation you should

• explain briefly why such decisions so often go wrong;
• say which groups should have a voice, and whether some voices should count for more than others;
• recommend a clear procedure that a town or city could follow, and illustrate it with an example;
• deal with at least one serious objection to your recommendation.

You have 30 minutes to prepare. You may make brief notes. In the real test you return all the test materials before you begin to speak.`,
  promptZh: `你就讀的大學要舉辦一場公開論壇「失去之後」，邀請你做 10 分鐘的報告，題目是：

「一個失去的地方，接下來該怎麼辦，應該由誰決定？又該怎麼決定？」

請運用廣播節目、文章，以及你自己報告中的想法。報告內容要：

• 簡要說明這類決定為什麼常常出錯；
• 說明哪些群體應該有發言權，以及某些人的意見是否該更有分量；
• 建議一套城鎮可以照著做的明確程序，並舉例說明；
• 回應至少一個對你的建議的重要反對意見。

你有 30 分鐘準備，可以做簡短筆記。正式考試在開始報告前，要先繳回所有試卷資料。`,
  plan: [
    ["0:00–5:00", "重看題目四個要點，各寫一個關鍵詞。決定你最後要聽眾記住的一句話。"],
    ["5:00–15:00", "列大綱：開場 1 分鐘、問題 2 分鐘、誰決定 2 分鐘、程序與例子 3 分鐘、反對意見 1 分鐘、結尾 1 分鐘。"],
    ["15:00–25:00", "小聲試講一遍，抓時間。只寫關鍵字和轉折句，不寫逐字稿。"],
    ["25:00–30:00", "準備問答：猜三個可能被追問的問題，各想一個例子。"]
  ],
  prepSec: 1800, talkSec: 600,
  model: [
    ["開場（約 1 分鐘）", `Good afternoon, and thank you for having me. I'd like to begin with a column. It stands just inside the entrance of a covered market, it is burnt black from top to bottom, and it supports nothing at all. The engineers wanted it gone. A handful of elderly customers wanted it kept, and they won. I think that small victory tells us most of what we need to know about this afternoon's question, which is who should decide the future of a place that has been lost, and how. My answer, in one sentence, is this: those who used the place should decide, slowly, and with the bill in front of them.`,
      `各位午安，謝謝邀請我來。我想從一根柱子講起。它就立在一座室內市場的入口內，從頭到腳燒得漆黑，什麼也不支撐。工程師想把它移走，幾位年長的顧客想把它留下，結果他們贏了。我認為，今天下午的問題，也就是失去的地方未來該由誰決定、怎麼決定，答案大半就在這個小小的勝利裡。我的答案用一句話說就是：應該由使用過那個地方的人，慢慢地，並且看著帳單做決定。`],
    ["為什麼常出錯（約 2 分鐘）", `So why do these decisions go wrong? I'd point to three reasons. The first is speed. In the days after a disaster everybody is grieving, and a leader who says "we will put it back exactly as it was" sounds strong. But that is consolation dressed up as policy, and once it has been said on television it is very hard to unsay.

The second reason is distance. The people with the loudest voices are often the people with the least at stake: investors, distant admirers, politicians who will have left office before the roof goes on. They tend to remember how a place looked. Local people remember what it did.

And the third reason is what I'd call the missing column in the accounts. We ask what a project will cost. We rarely ask what else the money could have done. In the market I mentioned, a town with hundreds of families waiting for a home spent eight million pounds of its own and other people's money on a roof. That may well have been right. What impressed me is that they wrote the figure on a board beside the door, for everybody to see.`,
      `那麼，這些決定為什麼會出錯？我想指出三個原因。第一是速度。災難過後的那幾天，每個人都在悲傷，領導人說一句「我們會把它恢復得一模一樣」，聽起來很有魄力。但那是披著政策外衣的安慰，一旦在電視上說出口，就很難收回。

第二個原因是距離。聲音最大的，往往是最沒有切身利害的人：投資人、遠方的仰慕者、屋頂蓋好前就會卸任的政治人物。他們記得的多半是那個地方的樣子；在地人記得的，是它的用處。

第三個原因，我稱之為帳目裡缺少的那一欄。我們會問一個計畫要花多少錢，卻很少問這筆錢本來還能做什麼。在我剛提到的市場，一個有幾百戶家庭在等房子的小鎮，把自己和別人的八百萬英鎊花在一片屋頂上。那很可能是對的。讓我佩服的是，他們把數字寫在門邊的牌子上，讓每個人都看得到。`],
    ["誰該有發言權（約 2 分鐘）", `That brings me to the question of voices. I'd like you to imagine three circles. In the inner circle are the people whose daily lives ran through the place: those who worked, traded, worshipped or simply met there. In the middle circle are the experts, by which I mean historians, engineers and craftspeople, who can tell us what is known, what is safe and what is possible. And in the outer circle is everyone else who cares, including visitors, donors and the wider nation.

All three deserve to be heard, but not in the same way. The outer circle may contribute, and it may plead, but it should not command. The experts should have a veto over facts, though not over values: they can tell us that nobody knows what the east wall looked like, but not whether we ought to miss it. The final word belongs to the inner circle, because they are the ones who will have to live with the result on a wet Tuesday in February.

I would make one exception. Where a place has meaning far beyond its neighbourhood, as with a site of mass suffering, the inner circle is larger than the map suggests. Survivors and their families belong to it, wherever they now live.`,
      `這就要談到發言權的問題。請各位想像三個圓圈。最內圈，是日常生活與那個地方交織在一起的人：在那裡工作、做買賣、做禮拜，或只是在那裡碰面的人。中間那圈是專家，我指的是歷史學者、工程師和工匠，他們能告訴我們什麼是已知的、什麼是安全的、什麼是做得到的。最外圈是其他所有在乎的人，包括訪客、捐款人和全國民眾。

三圈的人都值得傾聽，但方式不同。外圈可以出力，也可以懇求，但不該發號施令。專家對事實應該有否決權，對價值則沒有：他們可以告訴我們，沒有人知道東牆原來長什麼樣，但不能告訴我們該不該懷念它。最後決定權屬於內圈，因為在二月下雨的星期二，要跟這個結果一起生活的是他們。

我會保留一個例外。如果一個地方的意義遠遠超出它的街坊，例如曾有大量人受難的場址，那麼內圈就比地圖上看起來更大。倖存者和他們的家屬都屬於這個圈子，不管現在住在哪裡。`],
    ["程序與例子（約 3 分鐘）", `How, then, should they decide? I'd recommend four steps, and I've tried to make them simple enough to fit on a postcard.

Step one: wait. For a year, make the site safe, give people whatever temporary space they need, and announce nothing.

Step two: gather. Collect the photographs, the plans and above all the stories. This has a practical purpose, because it shows whether there is enough evidence to rebuild honestly. But it also does something quieter. It lets people grieve in company, and it shows a town what it actually valued. You may discover that nobody mentions the famous facade, and everybody mentions the bench.

Step three: compare. Put at least three real options side by side, with their prices: rebuild, replace, or remember in some other way. And next to each one, write down what will not be done if it is chosen.

Step four: sign. Whatever is built, or left unbuilt, should tell the truth about itself. Date the beams. Mark the outline. Keep the burnt column.

Let me show you what this might look like. In Wufeng, on the southern edge of Taichung, the great earthquake of nineteen ninety-nine destroyed two very different places on the same night. One was a historic family mansion; the other was a junior high school. The mansion was painstakingly restored, because the knowledge existed, and because without it a whole chapter of local history would have had nowhere to live. The school was not rebuilt on that spot. Its broken classrooms were preserved under a new roof as a museum, and pupils now come from all over the island to see what an earthquake can do. One town, one night, two opposite decisions, and I believe both were right. What made them right was not a theory about authenticity. It was that somebody had asked what each place was for.`,
      `那麼，他們該怎麼決定？我建議四個步驟，而且盡量簡單到可以寫在一張明信片上。

第一步：等。用一年時間確保現場安全，提供大家需要的臨時空間，什麼都不宣布。

第二步：蒐集。蒐集照片、圖面，最重要的是故事。這有實際的用途，因為可以看出證據夠不夠讓我們誠實地重建。但它還有一種比較安靜的作用：讓人們一起悲傷，也讓一座城鎮看見自己真正珍惜什麼。你可能會發現，沒有人提到那面有名的立面，而每個人都提到那張長椅。

第三步：比較。把至少三個真正可行的方案並排，附上價錢：重建、改建新的，或用別的方式記得。並且在每一個方案旁邊寫下，選了它，就有哪些事不會做。

第四步：署名。不管蓋了什麼，或決定不蓋，都要對自己的來歷說實話。在樑上標年份，把輪廓標出來，留下那根燒焦的柱子。

我來說明實際上可能是什麼樣子。在台中南端的霧峰，1999 年的大地震在同一夜摧毀了兩個很不一樣的地方。一個是歷史悠久的家族宅第，另一個是一所國中。宅第被費心修復，因為相關的知識還在，也因為沒有它，一整章地方史就無處安身。學校則沒有在原地重建，破碎的教室在新屋頂下保存成博物館，現在全島各地的學生都來這裡看地震有多大的威力。一個鎮、一個夜晚、兩個相反的決定，而我相信兩個都是對的。讓它們正確的，不是某種關於真實性的理論，而是有人問了：每個地方是為了什麼而存在。`],
    ["回應反對意見（約 1 分鐘）", `Now, there is a serious objection to all this, and it goes as follows. Waiting is a luxury. If you have lost your home, your shop or your place of worship, a stranger who advises patience sounds heartless. I take that seriously, and I'd answer it by separating need from form. Need is urgent. People should have a roof, a market and a place to pray within weeks. But the permanent form of that roof is not urgent, and if we rush it, we may be stuck with somebody else's idea of our past for a hundred years.`,
      `對於這一切，有個重要的反對意見，它是這樣說的：等待是一種奢侈。如果你失去了家、店面或做禮拜的地方，一個陌生人勸你要有耐心，聽起來很冷血。我很認真看待這一點，而我的回答是把「需求」和「形式」分開。需求是急迫的，大家應該在幾星期內就有屋頂、有市場、有地方禱告。但那片屋頂的永久形式並不急，要是倉促決定，我們可能會被別人對我們過去的想像困住一百年。`],
    ["結尾（約 1 分鐘）", `Let me finish where I started. That black column holds nothing up. By any engineering standard it is useless. And yet parents stop beside it, put down their shopping, and explain to their children what happened. No committee of experts designed that moment, and no replica could have produced it. It exists because the people who knew the place were asked, were given time, and were trusted with the answer. If we can manage those three things, to ask, to wait and to trust, then I don't think we need to be afraid of rebuilding, and I don't think we need to be afraid of leaving a gap. Thank you very much. I'd be glad to take your questions.`,
      `最後，回到我開始的地方。那根黑色的柱子什麼也撐不住，用任何工程標準來看都沒有用。但父母會在它旁邊停下來，放下手上的東西，跟孩子解釋發生過什麼事。這樣的時刻不是哪個專家委員會設計出來的，也不是複製品能製造的。它之所以存在，是因為認識那個地方的人被詢問過、被給予時間，也被信任能給出答案。如果我們能做到這三件事：詢問、等待、信任，那麼我想，我們不必害怕重建，也不必害怕留下空缺。非常感謝大家，歡迎提問。`]
  ],
  qa: [
    { id: "Q1", file: "audio/q1.mp3", q: "You gave the final word to the people who used the place. But what if they want something that historians regard as dishonest, such as a perfect copy with no sign that it is new?", zh: "你把最後決定權交給使用過那個地方的人。但如果他們想要的是歷史學者認為不誠實的東西，例如一個完美的複製品，而且完全不標示它是新的，怎麼辦？",
      model: `That's the hardest case for my argument, so let me be careful. I said that experts should have a veto over facts, and I think the date of a building is a fact. So the community could choose the copy, but it couldn't choose to hide what it was. In practice I doubt the two sides would be far apart. Most people who ask for a perfect copy aren't trying to deceive anybody; they want the feeling of walking in and finding everything where it used to be. You can give them that and still stamp a date on the back of a beam, where a curious visitor will find it. If they refused even that, I'd want to know why. A town that insists on hiding the truth is usually hiding something else as well, and that would be a reason to slow down, not to overrule them on the spot.`,
      modelZh: `這是對我的論點最棘手的情況，所以我要謹慎回答。我說過專家對事實有否決權，而我認為一棟建築的年份就是事實。所以社群可以選擇複製，但不能選擇隱瞞它是什麼。實際上，我不覺得雙方會差很遠。要求完美複製的人，大多不是想騙誰；他們想要的是走進去、發現一切都在老位置的那種感覺。你可以給他們這種感覺，同時仍在樑的背面烙上年份，讓好奇的訪客找得到。如果連這樣都拒絕，我會想知道原因。堅持隱瞞真相的城鎮，通常還隱瞞了別的事，那就是該慢下來的理由，而不是當場否決他們。`,
      tip: "考官在測你能不能守住立場又承認難處。先承認這是難題，再回到自己說過的原則（專家對事實有否決權），用它推出答案。" },
    { id: "Q2", file: "audio/q2.mp3", q: "If a building can be scanned in detail and reproduced at low cost, is there still any point in spending public money on looking after the original?", zh: "如果一棟建築可以詳細掃描，並以低成本複製，那還有必要花公帑照顧原來的那一棟嗎？",
      model: `Yes, I think there's more point than ever. A scan records what we thought worth recording on the day we made it. It captures shape and colour very well. It doesn't capture the smell, or the way sound behaves, or the chemistry of the mortar, and it certainly can't answer a question that nobody has thought of yet. Think of old medical samples. Doctors kept them for reasons that seemed sensible at the time, and decades later other people extracted DNA from them, which the original collectors couldn't have imagined. Old buildings are like that. The original goes on containing information we don't know how to read. So I'd treat a scan as we treat a photograph of someone we love. It's wonderful to have, and I'd rescue it from a fire. But it isn't a reason to stop calling them.`,
      modelZh: `有，我認為比以前更有必要。掃描記錄的是我們製作當天覺得值得記錄的東西。它能很好地捕捉形狀和顏色，卻捕捉不到氣味、聲音在裡面的行為、灰泥的化學成分，更不可能回答還沒有人想到的問題。想想舊的醫學檢體。醫生當年因為看似合理的原因把它們留下來，幾十年後，別人從中萃取出 DNA，這是最初的收集者想像不到的。老建築也是這樣，原物一直含有我們還不會讀取的資訊。所以我會把掃描當成心愛的人的照片：有它很好，失火時我會把它搶救出來，但它不是不再打電話給對方的理由。`,
      tip: "用一個跨領域的類比（醫學檢體）加一個生活比喻（照片），抽象論點就變得好懂。比喻各用一次就好，不要堆疊。" },
    { id: "Q3", file: "audio/q3.mp3", q: "You recommend waiting a year before announcing anything. Isn't there a danger that, after a year, the public and the donors will simply have lost interest?", zh: "你建議等一年再宣布任何事。會不會一年之後，民眾和捐款人根本就失去興趣了？",
      model: `There is, and I'd be foolish to deny it. Attention fades quickly, and money tends to follow attention. But I'd make two points. First, saying nothing about the final form isn't the same as saying nothing at all. You can open a fund on the first day; you just tell donors that it's for the recovery of the place, and that the people who live there will decide what recovery means. I suspect many donors would find that more moving than an architect's drawing. And second, if support disappears within twelve months, that is useful information. It suggests that the enthusiasm belonged to the news story and not to the place. I'd rather learn that before the foundations are laid than after. A year is a test of commitment, and the places that really matter to people tend to pass it.`,
      modelZh: `有這個危險，否認它就太傻了。注意力消退得很快，而錢往往跟著注意力走。但我想說兩點。第一，不談最終形式，不等於什麼都不說。你可以在第一天就成立基金，只是告訴捐款人，這是為了讓這個地方復原，而「復原」是什麼意思，由住在那裡的人決定。我猜很多捐款人會覺得這比建築師的圖更動人。第二，如果支持在十二個月內就消失，那是有用的資訊，表示熱情屬於那則新聞，而不屬於那個地方。我寧可在打地基之前知道，而不是之後。一年是對投入程度的考驗，而對人們真正重要的地方，通常都通得過。`,
      tip: "問題裡藏著批評時，先說 There is, and I'd be foolish to deny it.，再把缺點轉成資訊。用 First、second 讓即席回答也有結構。" },
    { id: "Q4", file: "audio/q4.mp3", q: "Finally, let me ask you something more personal. Is there a place that you would want rebuilt if it disappeared tomorrow, and would it pass your own test?", zh: "最後問一個比較個人的問題。有沒有哪個地方，如果明天消失了，你會希望它被重建？它能通過你自己的檢驗嗎？",
      model: `There is, and I'm afraid it's nothing grand. It's a second-hand bookshop near the school I went to, about as wide as this room, with a staircase so steep that you had to climb it sideways. If it burned down tomorrow my first instinct would be to demand every stair back, exactly as it was. So let me put myself through my own procedure. Is there evidence? Hardly any; I doubt that anyone has ever photographed the staircase. Is there a living use? Yes, there's still a queue on Saturday mornings. So if I'm honest, my test would tell me to give the owner another shop, quickly, and let the staircase go. I don't enjoy that answer. But I think it's a good sign when a principle occasionally says no to the person who invented it. Otherwise it isn't a principle, it's a preference.`,
      modelZh: `有，而且恐怕不是什麼宏偉的地方。那是我以前學校附近的一家二手書店，大概跟這個房間一樣寬，樓梯陡到得側著身子爬。如果它明天燒掉，我的第一個反應會是要求每一級樓梯都原封不動地回來。那就讓我用自己的程序檢驗自己。有證據嗎？幾乎沒有，我懷疑有誰拍過那座樓梯。還有活著的用途嗎？有，星期六早上還是有人排隊。所以老實說，我的檢驗會告訴我：趕快給老闆另一間店面，然後讓那座樓梯走吧。我不喜歡這個答案。但我覺得，一條原則偶爾會對發明它的人說「不」，是個好兆頭。否則它就不是原則，而是偏好了。`,
      tip: "個人問題也要連回主題。講一個有細節的小地方（陡樓梯），再把自己的標準套上去。誠實得出「不能重建」，比勉強說「可以」更有說服力。" }
  ],
  qaSec: 150,
  phrases: [
    ["My answer, in one sentence, is this: …", "我的答案用一句話說就是……（開場就給主張）"],
    ["That brings me to the question of …", "這就要談到……的問題。（轉到下一部分）"],
    ["They should have a veto over facts, though not over values.", "他們對事實應該有否決權，對價值則沒有。（精準區分）"],
    ["I would make one exception.", "我會保留一個例外。"],
    ["There is a serious objection to all this, and it goes as follows.", "對於這一切，有個重要的反對意見，它是這樣說的。"],
    ["I'd answer it by separating X from Y.", "我的回答是把 X 和 Y 分開。"],
    ["Let me finish where I started.", "最後，回到我開始的地方。（首尾呼應）"]
  ],
  tips: [
    "10 分鐘很長。用一個具體物件（這裡是燒焦的柱子）開場、結尾再回來，聽眾容易記住，你也不會忘詞。",
    "每一段開頭先講一句路標句，例如 I'd point to three reasons.，再展開。",
    "不要背逐字稿。正式考試要先繳回所有資料，只靠簡短的關鍵字大綱說話。",
    "放慢速度。10 分鐘大約 1,000 到 1,200 字；講太快，發音語調和流利度反而失分。",
    "官方首次測驗的研究報告指出，口說最多人沒過的是「內容適切性」。題目四個要點都要講到，最好在開場就預告。",
    "問答時先直接回答，再給理由和例子。需要想一下時，說 That's the hardest case for my argument, so let me be careful. 比 uh… 好。"
  ],
  rubric: [
    ["發音語調", "Pronunciation and intonation", "發音幾乎完全正確，重音、節奏、語調自然。", "重音放在關鍵字上；句尾不含糊；停頓在意思的交界處。"],
    ["內容適切性", "Relevance and adequacy", "緊扣任務，內容足以完成任務。", "四個要點都講到，問答有正面回答問題。"],
    ["遣詞用字", "Lexical use", "詞彙範圍廣，有效而且得體，極少錯誤。", "能精準說出抽象概念，沒有一直用同樣幾個形容詞。"],
    ["文法結構", "Grammatical use", "句型多樣、正確得體，極少錯誤。", "假設語氣和關係子句用得自然，時態沒有亂跳。"],
    ["流利度", "Fluency", "表達順暢，很少遲疑。", "停頓是為了強調，不是在找字；沒有大量 um、you know。"],
    ["連貫性", "Coherence", "整段談話從頭到尾邏輯清楚。", "聽眾隨時知道你講到哪裡；結尾有回應開場。"]
  ]
};
