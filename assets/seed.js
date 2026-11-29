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
      { k: "v", o: ["Running every morning", "Learning English", "Making a watch face"] },
      { k: "v", o: ["is good for your health", "takes time", "is fun"] }
    ]
  },
  {
    id: "p10",
    pattern: "動詞＋【人】＋【doing】",
    meaning: "人 が doing するのを…（doing する人を前に置く）",
    slots: [
      { k: "v", o: ["Do you mind", "I appreciate", "I can't imagine"] },
      { k: "v", o: ["me", "you", "my dad"] },
      { k: "v", o: ["sitting here?", "helping me", "dancing"] }
    ]
  },
  {
    id: "p11",
    pattern: "having ＋【過去分詞】",
    meaning: "「過去分詞 したこと」（主節より前のこと）。be proud of / admit / be ashamed of / deny / regret などの後ろで使う",
    slots: [
      { k: "v", o: ["I'm proud of", "He admitted", "I'm ashamed of"] },
      { k: "f", t: "having" },
      { k: "v", o: ["finished the marathon", "lied to me", "been late for work"] }
    ]
  }
];
