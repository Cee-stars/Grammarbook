/* 初期データ。アプリ初回起動時だけ読み込まれ、以後は端末の保存データが使われます。
   メニューの「最初の5項目に戻す」でここに戻せます。 */
window.SEED_PATTERNS = [
  {
    id: "p1",
    pattern: "It's 【形容詞】 how 【主語＋動詞】",
    meaning: "〜なのが 形容詞 だ（驚き・感想）",
    slots: [
      { k: "f", t: "It's" },
      { k: "v", o: ["amazing", "crazy", "funny"] },
      { k: "f", t: "how" },
      { k: "v", o: ["you did that", "fast he talks", "much it costs"] }
    ]
  },
  {
    id: "p2",
    pattern: "be used to 【doing】",
    meaning: "doing することに慣れている",
    slots: [
      { k: "v", o: ["I'm", "She's", "We're"] },
      { k: "f", t: "used to" },
      { k: "v", o: ["doing this", "working alone", "speaking English"] }
    ]
  },
  {
    id: "p3",
    pattern: "be thinking of 【doing】",
    meaning: "doing しようかなと思っている",
    slots: [
      { k: "v", o: ["I'm", "He's", "They're"] },
      { k: "f", t: "thinking of" },
      { k: "v", o: ["moving to Tokyo", "changing jobs", "starting a business"] }
    ]
  },
  {
    id: "p4",
    pattern: "【主語】 makes me 【形容詞】",
    meaning: "主語 のせいで／おかげで 形容詞 な気持ちになる",
    slots: [
      { k: "v", o: ["It", "That song", "This place"] },
      { k: "f", t: "makes me" },
      { k: "v", o: ["nervous", "happy", "sleepy"] }
    ]
  },
  {
    id: "p5",
    pattern: "end up 【doing】",
    meaning: "結局 doing することになる",
    slots: [
      { k: "v", o: ["I", "We", "She"] },
      { k: "f", t: "ended up" },
      { k: "v", o: ["staying home", "paying for everything", "taking the train"] }
    ]
  },
  {
    id: "p6",
    pattern: "場所, where 【主語＋動詞】",
    meaning: "場所 に行ったら、そこで 主語＋動詞 だった",
    slots: [
      { k: "v", o: ["I went to the station", "I went to the convenience store near my house", "I went to a café downtown"] },
      { k: "f", t: ", where" },
      { k: "v", o: ["I met my friend", "the restroom was dirty", "the staff were really kind"] }
    ]
  },
  {
    id: "p7",
    pattern: "場所 where 【主語＋動詞】",
    meaning: "主語＋動詞 した 場所（どの場所かを決める。コンマなし）",
    slots: [
      { k: "v", o: ["I went to the station", "This is the caf\u00e9", "That's the park"] },
      { k: "f", t: "where" },
      { k: "v", o: ["I met my friend", "we first met", "I lost my wallet"] }
    ]
  },
  {
    id: "p8",
    pattern: "物, which 【動詞】",
    meaning: "その 物 が…だった（which が主語の代わり）",
    slots: [
      { k: "v", o: ["I drank some water", "I bought a new jacket", "I'm reading a grammar book"] },
      { k: "f", t: ", which" },
      { k: "v", o: ["was really good", "was a bit expensive", "is really difficult"] }
    ]
  },
  {
    id: "p9",
    pattern: "【Doing ...】＋【動詞】",
    meaning: "doing することは…だ（doing のかたまりが主語）",
    slots: [
      { k: "v", o: ["Learning English", "Running every morning", "Making a watch face"] },
      { k: "v", o: ["takes time", "is fun", "is harder than it looks"] }
    ]
  },
  {
    id: "p10",
    pattern: "動詞＋【人】＋【doing】",
    meaning: "人 が doing するのを…（doing する人を前に置く）",
    slots: [
      { k: "v", o: ["I appreciate", "I can't imagine", "I remember"] },
      { k: "v", o: ["you", "my dad", "Tom"] },
      { k: "v", o: ["helping me", "saying that", "coming along"] }
    ]
  },
  {
    id: "p11",
    pattern: "having ＋【過去分詞】",
    meaning: "人が doing したことを…",
    slots: [
      { k: "v", o: ["I'm proud of", "He admitted", "I'm ashamed of"] },
      { k: "f", t: "having" },
      { k: "v", o: ["said no", "kept it a secret", "done it alone"] }
    ]
  },
  {
    id: "p12",
    pattern: "being ＋【過去分詞】",
    meaning: "人が doing されることを…",
    slots: [
      { k: "v", o: ["I hate", "I'm afraid of", "I remember"] },
      { k: "f", t: "being" },
      { k: "v", o: ["told what to do", "laughed at", "left out"] }
    ]
  },
  {
    id: "p13",
    pattern: "having been ＋【過去分詞】",
    meaning: "人が doing されたことを…",
    slots: [
      { k: "v", o: ["I'm angry about", "He denied", "I remember"] },
      { k: "f", t: "having been" },
      { k: "v", o: ["left out", "lied to", "blamed for it"] }
    ]
  },
  {
    id: "p14",
    pattern: "seem to have ＋【過去分詞】",
    meaning: "人が doing したようだ",
    slots: [
      { k: "v", o: ["He seems", "She seems", "They seem"] },
      { k: "f", t: "to have" },
      { k: "v", o: ["forgotten about it", "moved out", "lost interest"] }
    ]
  },
  {
    id: "p15",
    pattern: "be said to have ＋【過去分詞】",
    meaning: "人が doing したと言われている",
    slots: [
      { k: "v", o: ["He is said", "She is said", "They are said"] },
      { k: "f", t: "to have" },
      { k: "v", o: ["written the book", "lived abroad", "built the temple"] }
    ]
  },
  {
    id: "p16",
    pattern: "be said to have been ＋【過去分詞】",
    meaning: "人が doing されたと言われている",
    slots: [
      { k: "v", o: ["He is said", "She is said", "They are said"] },
      { k: "f", t: "to have been" },
      { k: "v", o: ["born in Kyoto", "raised abroad", "trained by a master"] }
    ]
  },
  {
    id: "p17",
    pattern: "be made to ＋【動詞】 by 【人】",
    meaning: "人に 〜させられた",
    slots: [
      { k: "v", o: ["I was", "He was", "She was"] },
      { k: "f", t: "made to" },
      { k: "v", o: ["wait for an hour", "do it again", "apologize"] },
      { k: "v", o: ["by my mom", "by my boss", "by the teacher"] }
    ]
  },
  {
    id: "p18",
    pattern: "helped ＋【人】＋【動詞】",
    meaning: "人が 〜するのを手伝った",
    slots: [
      { k: "v", o: ["He", "My mom", "The teacher"] },
      { k: "f", t: "helped" },
      { k: "v", o: ["me", "my brother", "my friend"] },
      { k: "v", o: ["carry the box", "clean the room", "finish the work"] }
    ]
  },
  {
    id: "p19",
    pattern: "had better ＋【動詞】",
    meaning: "〜したほうがいい",
    slots: [
      { k: "v", o: ["You", "We", "He"] },
      { k: "f", t: "had better" },
      { k: "v", o: ["go to bed", "leave", "see a doctor"] },
      { k: "v", o: ["now", "soon", "right away"] }
    ]
  },
  {
    id: "p20",
    pattern: "would rather ＋【動詞】",
    meaning: "むしろ 〜したい",
    slots: [
      { k: "v", o: ["I", "We", "They"] },
      { k: "f", t: "would rather" },
      { k: "v", o: ["stay home", "walk", "eat alone"] },
      { k: "v", o: ["today", "tonight", "this weekend"] }
    ]
  },
  {
    id: "p21",
    pattern: "依頼 ＋【動詞】＋ me ＋【疑問詞 to 動詞】",
    meaning: "〜を教えて／見せてくれますか",
    end: "?",
    slots: [
      { k: "v", o: ["Can you", "Could you", "Will you"] },
      { k: "v", o: ["show", "tell", "remind"] },
      { k: "f", t: "me" },
      { k: "v", o: ["how to use this", "what to bring", "where to put it"] }
    ]
  },
  {
    id: "p22",
    pattern: "have enough ＋【名詞】＋ to ＋【動詞】",
    meaning: "〜するだけの … がある／ない",
    slots: [
      { k: "v", o: ["I don't have", "We don't have", "They have"] },
      { k: "f", t: "enough" },
      { k: "v", o: ["money", "time", "energy"] },
      { k: "f", t: "to" },
      { k: "v", o: ["go on a trip", "start a new hobby", "move to Tokyo"] }
    ]
  },
  {
    id: "p23",
    pattern: "To be honest, ＋【主語】＋【動詞句】＋【時】",
    meaning: "正直に言うと、〜",
    slots: [
      { k: "f", t: "To be honest," },
      { k: "v", o: ["I", "my boss", "he"] },
      { k: "v", o: ["didn't finish the report", "didn't read the email", "didn't eat the cake"] },
      { k: "v", o: ["last night", "yesterday", "this morning"] }
    ]
  },
  {
    id: "p24",
    pattern: "【名詞】＋【doing ...】＋ is my ＋【関係】",
    meaning: "〜している人は私の … です",
    slots: [
      { k: "v", o: ["The man", "The woman", "The person"] },
      { k: "v", o: ["talking with the teacher", "sitting by the window", "waiting at the station"] },
      { k: "f", t: "is my" },
      { k: "v", o: ["friend", "neighbor", "coworker"] }
    ]
  },
  {
    id: "p25",
    pattern: "I have a ＋【名詞】＋【過去分詞 ...】",
    meaning: "〜された … を持っている",
    slots: [
      { k: "f", t: "I have a" },
      { k: "v", o: ["bag", "watch", "jacket"] },
      { k: "v", o: ["made in Italy", "bought in Tokyo", "given by my father"] }
    ]
  },
  {
    id: "p26",
    pattern: "Having ＋【過去分詞】, ＋【主語】＋【動詞句】",
    meaning: "〜してから、S は … した",
    slots: [
      { k: "f", t: "Having" },
      { k: "v", o: ["finished work,", "eaten dinner,", "taken a shower,"] },
      { k: "v", o: ["I", "my brother", "she"] },
      { k: "v", o: ["went to the gym", "watched a movie", "went to bed"] }
    ]
  },
  {
    id: "p27",
    pattern: "Judging from ＋【名詞】, he must have ＋【過去分詞】",
    meaning: "〜から判断すると、…したに違いない",
    slots: [
      { k: "f", t: "Judging from" },
      { k: "v", o: ["his smile,", "his face,", "his voice,"] },
      { k: "f", t: "he must have" },
      { k: "v", o: ["won the game", "heard the news", "had a good day"] }
    ]
  },
  {
    id: "p28",
    pattern: "【主語】＋【動詞】＋ with his ＋【O ＋ 過去分詞】",
    meaning: "O を〜した状態で、S は … した",
    slots: [
      { k: "v", o: ["He", "My dad", "The man"] },
      { k: "v", o: ["sat", "listened", "waited"] },
      { k: "f", t: "with his" },
      { k: "v", o: ["eyes closed", "arms folded", "legs crossed"] }
    ]
  }
];
