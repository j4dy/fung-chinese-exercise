const IDIOMS = [
  {
    id: 1,
    icon: "🎆",
    idiom: "難以忘懷",
    blankIndex: 1,
    distractors: ["已", "己", "尾"],
    island: "情感與品格島",
    meaning: "不容易忘記。",
    example: "煙花雖然一瞬即逝，但其短暫美，總教人難以忘懷。",
    tip: "通常用來形容美好、感動或印象深刻的事情，例如旅行、表演或別人的幫忙。",
    starters: ["這次旅行的快樂回憶，令我", "媽媽為我準備的生日驚喜，真是"],
    quizPrompt: "去年在山頂看日出的美麗景色，至今仍令我（　　　　）。"
  },
  {
    id: 2,
    icon: "👀",
    idiom: "眾目睽睽",
    blankIndex: 2,
    distractors: ["規", "葵", "窺"],
    island: "態度與行為島",
    meaning: "大家的眼睛都睜得大大地注視着。（睽，粵音「規」）",
    example: "他竟在眾目睽睽之下犯下了盜竊罪。",
    tip: "常用「在眾目睽睽之下……」，形容在很多人看著的時候發生某件事。",
    starters: ["在眾目睽睽之下，", "大家都在看著他，他在眾目睽睽下"],
    quizPrompt: "小偷竟然敢在（　　　　）之下偷東西，真是太大膽了！"
  },
  {
    id: 3,
    icon: "🦆",
    idiom: "秩序井然",
    blankIndex: 2,
    distractors: ["進", "靜", "正"],
    island: "態度與行為島",
    meaning: "形容有次序，條理分明的樣子。",
    example: "警察正在巡邏，街道上秩序井然。",
    tip: "用來形容排隊、圖書館、課室或活動現場很有規矩、不混亂。",
    starters: ["同學們排隊上校車時，顯得", "經過班長整理後，課室裏"],
    quizPrompt: "火警演習時，全校同學聽從老師指示排隊下樓，現場（　　　　）。"
  },
  {
    id: 4,
    icon: "🌪️",
    idiom: "叱吒風雲",
    blankIndex: 1,
    distractors: ["炸", "詫", "沙"],
    island: "歷史與智慧島",
    meaning: "大聲怒喝，連風雲都為之變色。形容威風凜凜，足以左右世局。（叱吒，粵音「戚炸」）",
    example: "元朝的成吉思汗曾經在中國歷史上叱吒風雲，威震歐亞。",
    tip: "多用來形容歷史人物、大將軍或很有影響力的風雲人物。",
    starters: ["這位將軍在歷史上曾經", "他是一位在體壇上"],
    quizPrompt: "這名運動員曾經在國際賽場上（　　　　），贏得多面金牌。"
  },
  {
    id: 5,
    icon: "🍉",
    idiom: "知足常樂",
    blankIndex: 2,
    distractors: ["長", "場", "嘗"],
    island: "情感與品格島",
    meaning: "知道滿足，就總是快樂。",
    example: "一個快樂的人首先得有知足的修養，就是古訓所謂知足常樂。",
    tip: "用來表達不貪心、珍惜現在擁有的東西就能感到開心。",
    starters: ["爺爺常教導我們要懂得", "只要學會珍惜身邊的一切，就能"],
    quizPrompt: "雖然他的生活不富裕，但他懂得（　　　　），每天都過得很開心。"
  },
  {
    id: 6,
    icon: "🐟",
    idiom: "力爭上游",
    blankIndex: 1,
    distractors: ["增", "曾", "真"],
    island: "奮鬥與堅持島",
    meaning: "努力爭取領先的位置。",
    example: "那位單車選手不畏艱辛、力爭上游的精神，值得我們學習。",
    tip: "用來讚美人在學習、比賽或工作中不斷努力求進步。",
    starters: ["面對困難時，我們更應該", "他這種不服輸、"],
    quizPrompt: "為了在游泳比賽中取得好成績，他每天努力練習，（　　　　）。"
  },
  {
    id: 7,
    icon: "🐢",
    idiom: "持之以恆",
    blankIndex: 3,
    distractors: ["行", "宣", "衡"],
    island: "奮鬥與堅持島",
    meaning: "有恆心的堅持到底。",
    example: "他每天堅持閱讀一小時，持之以恆下來，寫作能力有了驚人的進步。",
    tip: "用來形容每天都做同一件好事（例如練琴、運動、閱讀）不放棄。",
    starters: ["只要每天練字並", "學英文最重要的是"],
    quizPrompt: "小華每天早上都練習跳繩，只要（　　　　），體能一定會變好。"
  },
  {
    id: 8,
    icon: "🤝",
    idiom: "手足之情",
    blankIndex: 1,
    distractors: ["捉", "族", "走"],
    island: "情感與品格島",
    meaning: "比喻兄弟的感情很好。",
    example: "為了手足之情，他不願意與哥哥發生爭執。",
    tip: "用來形容兄弟姊妹之間互相照顧、彼此疼愛的深厚感情。",
    starters: ["他們兩兄弟的", "為了珍惜這份"],
    quizPrompt: "哥哥把最後一塊蛋糕讓給弟弟吃，展現了深厚的（　　　　）。"
  },
  {
    id: 9,
    icon: "🫂",
    idiom: "久別重逢",
    blankIndex: 3,
    distractors: ["縫", "蜂", "風"],
    island: "情感與品格島",
    meaning: "指朋友或親人在長久分別之後再次見面。",
    example: "他是我的好朋友，我和他久別重逢，甚為高興。",
    tip: "形容很久沒有見面的好朋友或親人終於再見面時的心情。",
    starters: ["我和移民多年的表姐", "他們兩位老同學"],
    quizPrompt: "我和小學同學分開五年後再次在街上遇見，（　　　　），大家都非常開心。"
  },
  {
    id: 10,
    icon: "🍭",
    idiom: "同甘共苦",
    blankIndex: 1,
    distractors: ["金", "今", "甜"],
    island: "情感與品格島",
    meaning: "一同嘗甜的，也一同吃苦的。比喻有福一起享，有困難一起承擔。（甘：甜）",
    example: "回憶以前的學習日子，和同學們共度風雨，同甘共苦，是多麼的快樂。",
    tip: "用來形容好朋友、家人或隊友無論順境或逆境都一起面對。",
    starters: ["這對好朋友多年來", "無論遇到什麼困難，我們隊友都會"],
    quizPrompt: "他們是一起長大的好朋友，無論遇到順境還是逆境都（　　　　）。"
  },
  {
    id: 11,
    icon: "🦉",
    idiom: "語重心長",
    blankIndex: 2,
    distractors: ["深", "新", "身"],
    island: "態度與行為島",
    meaning: "言辭誠懇，情意深長。",
    example: "爺爺語重心長地勸勉我要珍惜時間，努力學習。",
    tip: "常用「語重心長地說 / 勸告」，形容長輩或老師真誠地教導晚輩。",
    starters: ["老師語重心長地對我說：", "媽媽語重心長地提醒我，"],
    quizPrompt: "班主任（　　　　）地教導我們，做人一定要誠實守信。"
  },
  {
    id: 12,
    icon: "💡",
    idiom: "茅塞頓開",
    blankIndex: 0,
    distractors: ["矛", "毛", "苗"],
    island: "奮鬥與堅持島",
    meaning: "被茅草阻塞的山路，豁然開通了。比喻閉塞的心思，頓時豁然了悟。",
    example: "經過老師的一番解說，我當場茅塞頓開。",
    tip: "用來形容本來想不通的數學題或道理，聽完解釋後突然完全明白！",
    starters: ["聽完哥哥的講解後，我頓時", "這句話令我"],
    quizPrompt: "這道數學題我想了半天也不會，經老師指點一下，我立刻（　　　　）。"
  },
  {
    id: 13,
    icon: "🛋️",
    idiom: "自暴自棄",
    blankIndex: 1,
    distractors: ["爆", "抱", "報"],
    island: "態度與行為島",
    meaning: "自己甘心落後，不求上進。",
    example: "你不能一遇到挫折就自暴自棄。",
    tip: "常用「千萬不要自暴自棄」，勸人遇到失敗時不要放棄自己。",
    starters: ["即使這次考試失利，我們也不可", "遇到挫折時應該振作，千萬不要"],
    quizPrompt: "一次比賽輸了並不可怕，最怕的是從此（　　　　），不再練習。"
  },
  {
    id: 14,
    icon: "🌞",
    idiom: "截然不同",
    blankIndex: 0,
    distractors: ["節", "接", "結"],
    island: "思考與差異島",
    meaning: "形容彼此差異非常顯著。",
    example: "她出國回來之後，整個人與以往截然不同，變得非常開朗。",
    tip: "用來比較兩件事物、兩個人的性格或前後的改變非常明顯不同。",
    starters: ["夏天的天氣和冬天", "他今年的表現與去年"],
    quizPrompt: "這家餐廳裝修後，給人的感覺跟以前（　　　　），變得十分明亮。"
  },
  {
    id: 15,
    icon: "🦒",
    idiom: "迥然不同",
    blankIndex: 0,
    distractors: ["迴", "洞", "向"],
    island: "思考與差異島",
    meaning: "完全不同，相差很遠。（迥：gwing2）",
    example: "那對孿生姊妹外形相似，但個性和興趣卻迥然不同。",
    tip: "和「截然不同」意思相近，常比較兩個人或兩個地方的風格完全不一樣。",
    starters: ["城市和鄉村的生活方式", "兩位畫家的畫風"],
    quizPrompt: "雖然他們是雙胞胎兄弟，但性格卻（　　　　），一個好動，一個文靜。"
  },
  {
    id: 16,
    icon: "🦕",
    idiom: "墨守成規",
    blankIndex: 0,
    distractors: ["默", "黑", "沒"],
    island: "思考與差異島",
    meaning: "比喻思想保守，固守舊有的規矩而不肯改變。",
    example: "從事藝術工作者，切忌墨守成規，要有自己的創意。",
    tip: "用來提醒人不要只按舊方法做事，要懂得創新和變通。",
    starters: ["時代不斷進步，我們不能總是", "寫作文要多發揮想像力，切忌"],
    quizPrompt: "科學家必須勇於嘗試新方法，如果只懂（　　　　），就難有新發明。"
  },
  {
    id: 17,
    icon: "📦",
    idiom: "故步自封",
    blankIndex: 3,
    distractors: ["風", "峰", "瘋"],
    island: "思考與差異島",
    meaning: "比喻安於現狀，不求進步。故步：走老步子；封：限制住。（「故」也作固）",
    example: "做學問不能故步自封，否則將難以有所精進。",
    tip: "形容滿足於現在的成績、不肯再學習新知識的態度（通常是勸戒）。",
    starters: ["取得一點成績後絕不能", "我們要虛心學習，不可"],
    quizPrompt: "雖然你這次考了第一名，但千萬不要（　　　　），仍要繼續努力。"
  },
  {
    id: 18,
    icon: "🍯",
    idiom: "苦盡甘來",
    blankIndex: 1,
    distractors: ["進", "近", "靜"],
    island: "奮鬥與堅持島",
    meaning: "艱難困苦的境遇已經結束，轉而逐步進入佳境。",
    example: "因為他不斷地努力，現在才能苦盡甘來，享受成功的果實。",
    tip: "形容經過長時間辛苦努力後，終於迎來成功或快樂的時刻。",
    starters: ["經過多個月的刻苦訓練，他終於", "這家小店熬過了困難時期，總算"],
    quizPrompt: "姐姐熬夜溫習了幾個月，終於考上心儀的中學，真是（　　　　）。"
  },
  {
    id: 19,
    icon: "🕳️",
    idiom: "得不償失",
    blankIndex: 2,
    distractors: ["常", "嘗", "賞"],
    island: "思考與差異島",
    meaning: "得到的東西都補償不了失去的東西。",
    example: "不少人為了減肥而服藥，結果卻令健康受損，真是得不償失。",
    tip: "用來形容為了小好處而付出太大的代價，結果反而吃虧。",
    starters: ["為了玩遊戲而熬夜，影響了上課精神，真是", "如果為了省一點小錢而買了壞東西，反而"],
    quizPrompt: "為了趕時間而亂過馬路，一旦發生意外就（　　　　）了。"
  },
  {
    id: 20,
    icon: "🥹",
    idiom: "感人肺腑",
    blankIndex: 3,
    distractors: ["府", "腐", "付"],
    island: "情感與品格島",
    meaning: "形容人的內心被深深地感動。",
    example: "這部感人肺腑的電影令不少觀眾感動落淚。",
    tip: "多用來形容故事、電影、演講或真實事蹟非常令人感動。",
    starters: ["這本故事書的情節十分", "他在台上的分享"],
    quizPrompt: "這個關於導盲犬忠心護主的故事十分（　　　　），令大家紅了眼眶。"
  },
  {
    id: 21,
    icon: "🐑",
    idiom: "亡羊補牢",
    blankIndex: 3,
    distractors: ["勞", "老", "籠"],
    island: "奮鬥與堅持島",
    meaning: "丟失了羊，就趕快修補羊圈，還不算晚。比喻犯錯後及時更正，還能補救。",
    example: "以前努力不夠，現在亡羊補牢還來得及，千萬不可自暴自棄。",
    tip: "用來鼓勵做錯事或遲了開始的人：只要現在立刻改正或補救，就還來得及！",
    starters: ["發現寫錯字後立刻改正，現在", "雖然上次測驗不理想，但只要馬上複習，"],
    quizPrompt: "雖然之前落後了不少功課，但現在開始加緊追趕，（　　　　）還未晚。"
  },
  {
    id: 22,
    icon: "🐴",
    idiom: "老馬識途",
    blankIndex: 3,
    distractors: ["圖", "徒", "土"],
    island: "歷史與智慧島",
    meaning: "比喻富有經驗、熟悉情況，能起引導作用的人。",
    example: "想要攀登這座山峰，少了老馬識途的人帶路，是很容易迷路的。",
    tip: "形容很有經驗、熟悉路況或做法，能帶領大家的人。",
    starters: ["這次去郊外遠足，幸好有", "李伯伯在這行工作多年，可說是"],
    quizPrompt: "這次去舊區尋訪美食，幸好有（　　　　）的叔叔帶路，才不會迷路。"
  },
  {
    id: 23,
    icon: "💯",
    idiom: "可圈可點",
    blankIndex: 1,
    distractors: ["圓", "園", "全"],
    island: "奮鬥與堅持島",
    meaning: "形容表現突出，值得嘉許、肯定。",
    example: "他在田徑場上不斷刷新自己的紀錄，表現得可圈可點。",
    tip: "用來讚賞某人在比賽、演出、功課或文章上的表現非常出色。",
    starters: ["我們學校合唱團在比賽中的表現", "這篇文章的用詞生動，寫得"],
    quizPrompt: "小美在鋼琴比賽中彈得流暢又動聽，表現十分（　　　　）。"
  },
  {
    id: 24,
    icon: "🐸",
    idiom: "井底之蛙",
    blankIndex: 3,
    distractors: ["娃", "哇", "蝸"],
    island: "思考與差異島",
    meaning: "比喻見識淺薄的人。",
    example: "像他這種井底之蛙，還自以為是，真是可悲！",
    tip: "用來提醒自己要多看書、多看世界，不要像青蛙一樣只看見井口那麼小的天空。",
    starters: ["我們要多閱讀、多觀察世界，才不會成為", "他沒見過外面的世界，就像一隻"],
    quizPrompt: "我們應該多出外見識和閱讀，否則就會變成見識淺薄的（　　　　）。"
  },
  {
    id: 25,
    icon: "🦊",
    idiom: "狐假虎威",
    blankIndex: 1,
    distractors: ["價", "加", "家"],
    island: "歷史與智慧島",
    meaning: "比喻藉著有權者的威勢欺壓他人、作威作福。（假：借的意思）",
    example: "他仗着自己的大哥是經理，在公司裏狐假虎威，欺壓同事。",
    tip: "用來形容自己沒有真本事，卻靠著別人的權勢來欺負他人。",
    starters: ["他總是靠著爸爸的關係在同學面前", "做人要靠真本事，不可以"],
    quizPrompt: "那隻小狗每次有大狗在身邊就對別的動物大叫，真是（　　　　）。"
  },
  {
    id: 26,
    icon: "🪜",
    idiom: "按部就班",
    blankIndex: 1,
    distractors: ["步", "布", "不"],
    island: "態度與行為島",
    meaning: "按照一定的步驟、順序進行。也指按老規矩辦事，缺乏創新精神。",
    example: "其實學非所用又何況，只要按部就班打好根基，即使起步晚，依舊能走出一片天。",
    tip: "常用來形容做事或學習一步一步、有條理地進行，不急躁。",
    starters: ["溫習功課要", "做實驗時必須"],
    quizPrompt: "學習彈鋼琴不能心急，只要（　　　　）地練習，自然會愈彈愈好。"
  },
  {
    id: 27,
    icon: "🤡",
    idiom: "不識時務",
    blankIndex: 3,
    distractors: ["物", "誤", "霧"],
    island: "歷史與智慧島",
    meaning: "不認識當前的形勢和時代的潮流。有時也指不知趣。",
    example: "大家正在開會討論重要事情，他卻還在開玩笑，真是太不識時務了。",
    tip: "形容看不清現場氣氛或時代趨勢，在不合適的時候做出不恰當的舉動。",
    starters: ["大家都趕着完成報告，他卻在這時候吵鬧，真是", "如果不了解時代的變化而"],
    quizPrompt: "爸爸工作正忙得焦頭爛額，他卻偏偏這時吵著要買玩具，真是（　　　　）。"
  },
  {
    id: 28,
    icon: "😈",
    idiom: "助紂為虐",
    blankIndex: 1,
    distractors: ["討", "耐", "時"],
    island: "歷史與智慧島",
    meaning: "比喻幫助壞人幹壞事。（紂：紂王，商朝末年的暴君；虐：暴行）",
    example: "明知道同學在欺負弱小，你還替他把風，這豈不是助紂為虐嗎？",
    tip: "用來批評幫忙壞人做壞事或欺負別人的行為。",
    starters: ["我們應該伸張正義，絕不能", "明知對方在做壞事還幫忙，就是"],
    quizPrompt: "看到有人作弊還幫他隱瞞，這簡直是（　　　　），非常不對！"
  },
  {
    id: 29,
    icon: "😤",
    idiom: "咄咄逼人",
    blankIndex: 0,
    distractors: ["拙", "出", "屈"],
    island: "態度與行為島",
    meaning: "形容盛氣凌人，使人難堪。（咄：deot1）",
    example: "他說話的語氣總是咄咄逼人，令身邊的朋友感到很壓力。",
    tip: "形容說話或態度很兇、不講理，逼得別人很難受。",
    starters: ["與人溝通要和氣，不要總是", "面對他那種"],
    quizPrompt: "他問問題的態度非常（　　　　），讓回答的同學感到十分緊張。"
  },
  {
    id: 30,
    icon: "🦌",
    idiom: "鹿死誰手",
    blankIndex: 0,
    distractors: ["路", "綠", "錄"],
    island: "歷史與智慧島",
    meaning: "本意是以追逐野鹿比喻誰能奪得天下。後多用於競爭比賽，誰能獲勝。",
    example: "兩隊籃球隊實力相當，不到最後一秒，還不知道鹿死誰手。",
    tip: "形容比賽或競爭非常激烈，還不確定最後誰會贏。",
    starters: ["這場足球決賽勢均力敵，究竟", "比賽還沒結束，最後"],
    quizPrompt: "甲乙兩隊的分數只差一分，這場決賽究竟（　　　　），還很難說！"
  }
];

const STORAGE_KEY = "idiom_adventure_progress_v1";

const state = {
  currentIndex: 0,
  selectedIsland: "all",
  soundEnabled: true,
  progress: loadProgress(),
  encFilter: "all",
  encQuery: "",
  quiz: {
    order: [],
    pos: 0,
    score: 0,
    streak: 0,
    answered: false
  },
  dialogIdiomId: null
};

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
  } catch {
    // Ignore storage quota errors
  }
}

function getMasteredCount() {
  return IDIOMS.filter((item) => Boolean(state.progress[item.id]?.sentence)).length;
}

// Gentle Web Audio sound effects
let audioCtx = null;
function playTone(type) {
  if (!state.soundEnabled) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    const now = audioCtx.currentTime;
    const notes = type === "success" ? [523.25, 659.25, 783.99] : [330, 261.63];
    notes.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type === "success" ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.08, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.22);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.24);
    });
  } catch {
    // Audio optional
  }
}

function speakText(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "zh-HK";
  utter.rate = 0.92;
  window.speechSynthesis.speak(utter);
}

function launchConfetti() {
  const layer = document.getElementById("confetti-layer");
  if (!layer) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const icons = ["⭐", "🌟", "🎉", "✨", "🏆"];
  for (let i = 0; i < 16; i++) {
    const span = document.createElement("span");
    span.className = "confetti-piece";
    span.textContent = icons[i % icons.length];
    span.style.left = `${Math.random() * 94 + 3}%`;
    span.style.animationDelay = `${Math.random() * 0.25}s`;
    layer.appendChild(span);
    setTimeout(() => span.remove(), 1700);
  }
}

function highlightIdiom(text, idiom) {
  const escaped = idiom.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return text.replace(new RegExp(escaped, "g"), `<span class="hl-idiom">${idiom}</span>`);
}

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// Smart Sentence Checker for 造句
function evaluateSentence(rawInput, item) {
  const text = rawInput.trim();
  const issues = [];

  if (!text) {
    return {
      ok: false,
      level: "error",
      title: "還沒寫句子喔！",
      messages: [`請試著用「${item.idiom}」寫一句話，不知道怎麼開頭可以點上面的藍色靈感按鈕。`]
    };
  }

  // Variant check (e.g. 恆/恒, 固/故)
  const variants = {
    "持之以恆": ["持之以恒"],
    "故步自封": ["固步自封"]
  };
  const altList = variants[item.idiom] || [];
  const hasExact = text.includes(item.idiom);
  const matchedAlt = altList.find((v) => text.includes(v));

  if (!hasExact && !matchedAlt) {
    issues.push(`句子裡必須包含成語「${item.idiom}」四個字。`);
  } else if (!hasExact && matchedAlt) {
    issues.push(`你寫了「${matchedAlt}」，課本寫法是「${item.idiom}」，請改成「${item.idiom}」喔！`);
  }

  // Strip punctuation and spaces to count meaningful characters
  const stripped = text.replace(/[\s，。！？、；：「」『』（）,.!?;:"'()]/g, "");
  const withoutIdiom = stripped.replace(item.idiom, "");

  if (stripped === item.idiom || withoutIdiom.length < 4) {
    issues.push("不能只寫成語本身喔！請加上人物、事情或原因，讓句子完整（至少 8 個字）。");
  } else if (stripped.length < 8) {
    issues.push(`目前只有 ${stripped.length} 個字，再多寫幾個字說明情境會更棒（建議至少 8 個字）！`);
  }

  // Check if copied verbatim from worksheet example
  const normInput = stripped;
  const normExample = item.example.replace(/[\s，。！？、；：「」『』（）,.!?;:"'()]/g, "");
  if (normInput === normExample) {
    issues.push("這是課本的例子喔！請試著換個主角或事情，用自己的話造一句新的句子。");
  }

  // Check for repeated gibberish characters (4+ same char in a row)
  if (/(.)\1{3,}/.test(withoutIdiom)) {
    issues.push("句子裡好像有重複太多次的字，請寫出有意思的句子喔！");
  }

  // Check ending punctuation
  const hasEndingPunct = /[。！？!?]$/.test(text);
  if (!hasEndingPunct) {
    issues.push("記得在句子最後加上標點符號（例如：。或 ！ 或 ？）喔！");
  }

  if (issues.length > 0) {
    return {
      ok: false,
      level: issues.length === 1 && !hasEndingPunct && hasExact && stripped.length >= 8 ? "warn" : "error",
      title: "差一點就過關囉！檢查一下：",
      messages: issues
    };
  }

  return {
    ok: true,
    level: "success",
    title: `太棒了！「${item.idiom}」造句過關！⭐`,
    messages: [
      "你的句子有清楚的情境、字數充足，標點符號也正確！",
      `對照課本例子：「${item.example}」—— 你的句子也很棒！`
    ]
  };
}

// UI Elements
const masteredCountEl = document.getElementById("mastered-count");
const masteredBarEl = document.getElementById("mastered-bar");
const islandSelectEl = document.getElementById("island-select");
const pillStripEl = document.getElementById("sentence-pill-strip");
const sentenceInputEl = document.getElementById("sentence-input");
const charCounterEl = document.getElementById("char-counter");
const feedbackEl = document.getElementById("sentence-feedback");
const exampleDrawerEl = document.getElementById("example-drawer");
const toggleExampleBtn = document.getElementById("toggle-example-btn");

function updateHeaderProgress() {
  const count = getMasteredCount();
  masteredCountEl.textContent = String(count);
  masteredBarEl.style.width = `${Math.round((count / IDIOMS.length) * 100)}%`;
}

function getFilteredIdiomsForSentence() {
  if (state.selectedIsland === "all") return IDIOMS;
  return IDIOMS.filter((item) => item.island === state.selectedIsland);
}

function renderIslandOptions() {
  const islands = [...new Set(IDIOMS.map((i) => i.island))];
  islands.forEach((isl) => {
    const opt = document.createElement("option");
    opt.value = isl;
    opt.textContent = isl;
    islandSelectEl.appendChild(opt);
  });
}

function renderPillStrip() {
  const list = getFilteredIdiomsForSentence();
  pillStripEl.innerHTML = "";
  list.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    const isMastered = Boolean(state.progress[item.id]?.sentence);
    const isCurrent = IDIOMS[state.currentIndex].id === item.id;
    btn.className = `idiom-pill${isMastered ? " mastered" : ""}${isCurrent ? " current" : ""}`;
    btn.textContent = `${isMastered ? "⭐ " : ""}${item.id}. ${item.icon} ${item.idiom}`;
    btn.addEventListener("click", () => {
      state.currentIndex = IDIOMS.findIndex((x) => x.id === item.id);
      renderCurrentChallenge();
    });
    pillStripEl.appendChild(btn);
  });
}

function renderStep1(item, alreadyMastered) {
  const slotsEl = document.getElementById("char-slots");
  const step1Box = document.getElementById("step1-fill");
  const step2Form = document.getElementById("sentence-form");
  const choicesEl = document.getElementById("letter-choices");
  const step1Feedback = document.getElementById("step1-feedback");
  const pill1 = document.getElementById("step-pill-1");
  const pill2 = document.getElementById("step-pill-2");

  const chars = [...item.idiom];
  const targetChar = chars[item.blankIndex];

  const renderSlots = (filled) => {
    slotsEl.innerHTML = "";
    chars.forEach((ch, idx) => {
      const slot = document.createElement("span");
      if (idx === item.blankIndex && !filled) {
        slot.className = "char-slot blank";
        slot.textContent = "？";
        slot.setAttribute("aria-label", "缺少的字");
      } else if (idx === item.blankIndex && filled) {
        slot.className = "char-slot filled";
        slot.textContent = ch;
      } else {
        slot.className = "char-slot";
        slot.textContent = ch;
      }
      slotsEl.appendChild(slot);
    });
  };

  const unlockStep2 = (focusInput) => {
    renderSlots(true);
    pill1.className = "step-pill done";
    pill2.className = "step-pill active";
    step1Box.hidden = true;
    step2Form.hidden = false;
    if (focusInput) sentenceInputEl.focus();
  };

  if (alreadyMastered) {
    unlockStep2(false);
    return;
  }

  renderSlots(false);
  pill1.className = "step-pill active";
  pill2.className = "step-pill";
  step1Box.hidden = false;
  step2Form.hidden = true;
  step1Feedback.hidden = true;

  const options = shuffle([targetChar, ...item.distractors]);
  choicesEl.innerHTML = "";
  options.forEach((ch) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "letter-btn";
    btn.textContent = ch;
    btn.addEventListener("click", () => {
      if (ch === targetChar) {
        btn.classList.add("correct");
        playTone("success");
        renderSlots(true);
        step1Feedback.hidden = false;
        step1Feedback.className = "feedback-box success";
        step1Feedback.innerHTML = `<p class="feedback-title">🎉 答對了！「${escapeHtml(item.idiom)}」——現在進入第二關造句吧！</p>`;
        setTimeout(() => unlockStep2(true), 650);
      } else {
        btn.classList.add("wrong");
        btn.disabled = true;
        playTone("error");
        step1Feedback.hidden = false;
        step1Feedback.className = "feedback-box error";
        step1Feedback.innerHTML = `<p class="feedback-title">不是「${escapeHtml(ch)}」喔，再試試看！</p><p>提示：${escapeHtml(item.meaning)}</p>`;
      }
    });
    choicesEl.appendChild(btn);
  });
}

document.getElementById("skip-step1-btn").addEventListener("click", () => {
  const item = IDIOMS[state.currentIndex];
  const slotsEl = document.getElementById("char-slots");
  slotsEl.innerHTML = [...item.idiom].map((ch) => `<span class="char-slot">${escapeHtml(ch)}</span>`).join("");
  document.getElementById("step-pill-1").className = "step-pill done";
  document.getElementById("step-pill-2").className = "step-pill active";
  document.getElementById("step1-fill").hidden = true;
  document.getElementById("sentence-form").hidden = false;
  sentenceInputEl.focus();
});

function renderCurrentChallenge() {
  const item = IDIOMS[state.currentIndex];
  const saved = state.progress[item.id];

  document.getElementById("current-island-tag").textContent = item.island;
  document.getElementById("current-number-tag").textContent = `#${item.id} / ${IDIOMS.length}`;
  const badge = document.getElementById("current-status-badge");
  if (saved?.sentence) {
    badge.textContent = "⭐ 已過關";
    badge.classList.add("done");
  } else {
    badge.textContent = "待挑戰";
    badge.classList.remove("done");
  }

  document.getElementById("current-idiom-icon").textContent = item.icon;
  document.getElementById("current-idiom").textContent = item.idiom;
  document.getElementById("current-meaning").textContent = item.meaning;
  document.getElementById("current-example").innerHTML = highlightIdiom(escapeHtml(item.example), item.idiom);
  document.getElementById("current-tip").textContent = item.tip;
  document.getElementById("label-idiom").textContent = item.idiom;
  document.getElementById("help-idiom").textContent = item.idiom;

  // Starter chips
  const chipsEl = document.getElementById("starter-chips");
  chipsEl.innerHTML = "";
  item.starters.forEach((starter) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "starter-chip";
    chip.textContent = `💡 ${starter}……`;
    chip.addEventListener("click", () => {
      sentenceInputEl.value = `${starter}${item.idiom}`;
      sentenceInputEl.focus();
      updateCharCounter();
      clearValidationError();
    });
    chipsEl.appendChild(chip);
  });

  sentenceInputEl.value = saved?.sentence || "";
  sentenceInputEl.placeholder = `例如：${item.example}`;
  updateCharCounter();
  clearValidationError();
  feedbackEl.hidden = true;
  exampleDrawerEl.hidden = true;
  toggleExampleBtn.setAttribute("aria-expanded", "false");

  renderStep1(item, Boolean(saved?.sentence));
  renderPillStrip();
}

function updateCharCounter() {
  const len = sentenceInputEl.value.trim().length;
  charCounterEl.textContent = `${len} 字`;
}

function clearValidationError() {
  sentenceInputEl.removeAttribute("aria-invalid");
}

function showFeedback(result) {
  feedbackEl.hidden = false;
  feedbackEl.className = `feedback-box ${result.level}`;
  const listHtml = result.messages.map((m) => `<li>${escapeHtml(m)}</li>`).join("");
  feedbackEl.innerHTML = `
    <p class="feedback-title">${escapeHtml(result.title)}</p>
    <ul class="feedback-list">${listHtml}</ul>
  `;
}

// Form submission
document.getElementById("sentence-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const item = IDIOMS[state.currentIndex];
  const result = evaluateSentence(sentenceInputEl.value, item);

  if (!result.ok) {
    sentenceInputEl.setAttribute("aria-invalid", "true");
    sentenceInputEl.focus();
    playTone("error");
    showFeedback(result);
    return;
  }

  clearValidationError();
  state.progress[item.id] = {
    sentence: sentenceInputEl.value.trim(),
    updatedAt: Date.now()
  };
  saveProgress();
  updateHeaderProgress();
  renderCurrentChallenge();
  showFeedback(result);
  playTone("success");
  launchConfetti();
});

sentenceInputEl.addEventListener("input", () => {
  updateCharCounter();
  clearValidationError();
});

sentenceInputEl.addEventListener("keydown", (e) => {
  if (e.isComposing) return; // IME-safe for Chinese input!
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    document.getElementById("sentence-form").requestSubmit();
  }
});

toggleExampleBtn.addEventListener("click", () => {
  const isHidden = exampleDrawerEl.hidden;
  exampleDrawerEl.hidden = !isHidden;
  toggleExampleBtn.setAttribute("aria-expanded", String(isHidden));
});

document.getElementById("speak-idiom-btn").addEventListener("click", () => {
  const item = IDIOMS[state.currentIndex];
  speakText(`${item.idiom}。${item.meaning}`);
});

document.getElementById("prev-idiom-btn").addEventListener("click", () => {
  const list = getFilteredIdiomsForSentence();
  const pos = list.findIndex((x) => x.id === IDIOMS[state.currentIndex].id);
  const prev = list[(pos - 1 + list.length) % list.length];
  state.currentIndex = IDIOMS.findIndex((x) => x.id === prev.id);
  renderCurrentChallenge();
});

document.getElementById("next-idiom-btn").addEventListener("click", () => {
  const list = getFilteredIdiomsForSentence();
  const pos = list.findIndex((x) => x.id === IDIOMS[state.currentIndex].id);
  const next = list[(pos + 1) % list.length];
  state.currentIndex = IDIOMS.findIndex((x) => x.id === next.id);
  renderCurrentChallenge();
});

document.getElementById("next-unmastered-btn").addEventListener("click", () => {
  const nextTodo = IDIOMS.find((x, idx) => idx > state.currentIndex && !state.progress[x.id]?.sentence)
    || IDIOMS.find((x) => !state.progress[x.id]?.sentence);
  if (!nextTodo) {
    showFeedback({
      ok: true,
      level: "success",
      title: "🎉 恭喜！全部 30 個成語都已經過關了！",
      messages: ["你可以到「🏆 我的成績單」查看全部造句作品！"]
    });
    return;
  }
  state.selectedIsland = "all";
  islandSelectEl.value = "all";
  state.currentIndex = IDIOMS.findIndex((x) => x.id === nextTodo.id);
  renderCurrentChallenge();
});

islandSelectEl.addEventListener("change", () => {
  state.selectedIsland = islandSelectEl.value;
  const list = getFilteredIdiomsForSentence();
  if (list.length > 0) {
    state.currentIndex = IDIOMS.findIndex((x) => x.id === list[0].id);
  }
  renderCurrentChallenge();
});

// Sound toggle
const soundToggleBtn = document.getElementById("sound-toggle");
soundToggleBtn.addEventListener("click", () => {
  state.soundEnabled = !state.soundEnabled;
  soundToggleBtn.setAttribute("aria-pressed", String(state.soundEnabled));
  document.getElementById("sound-icon").textContent = state.soundEnabled ? "🔊" : "🔇";
  soundToggleBtn.querySelector(".btn-label").textContent = state.soundEnabled ? "音效開" : "靜音";
});

// Mode switching
const modeTabs = document.querySelectorAll(".mode-tab");
const modePanels = document.querySelectorAll(".mode-panel");

function switchMode(mode) {
  modeTabs.forEach((tab) => {
    const active = tab.dataset.mode === mode;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-pressed", String(active));
  });
  modePanels.forEach((panel) => {
    panel.hidden = panel.id !== `mode-${mode}`;
  });
  if (mode === "encyclopedia") renderEncyclopedia();
  if (mode === "trophy") renderTrophy();
  if (mode === "quiz" && state.quiz.order.length === 0) initQuizRound();
}

modeTabs.forEach((tab) => {
  tab.addEventListener("click", () => switchMode(tab.dataset.mode));
});

// Mode 2: Quiz
function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function initQuizRound() {
  state.quiz.order = shuffle(IDIOMS);
  state.quiz.pos = 0;
  state.quiz.score = 0;
  state.quiz.streak = 0;
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const qItem = state.quiz.order[state.quiz.pos];
  state.quiz.answered = false;

  document.getElementById("quiz-score").textContent = String(state.quiz.score);
  document.getElementById("quiz-streak").textContent = String(state.quiz.streak);
  document.getElementById("quiz-progress").textContent = `第 ${state.quiz.pos + 1} / ${state.quiz.order.length} 題`;
  document.getElementById("quiz-prompt").textContent = qItem.quizPrompt;
  document.getElementById("quiz-feedback").hidden = true;
  document.getElementById("quiz-next-btn").hidden = true;

  const distractors = shuffle(IDIOMS.filter((x) => x.id !== qItem.id)).slice(0, 3);
  const options = shuffle([qItem, ...distractors]);

  const optionsEl = document.getElementById("quiz-options");
  optionsEl.innerHTML = "";
  options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option-btn";
    btn.textContent = opt.idiom;
    btn.addEventListener("click", () => handleQuizAnswer(opt, qItem, btn, optionsEl));
    optionsEl.appendChild(btn);
  });
}

function handleQuizAnswer(selected, correct, btn, optionsEl) {
  if (state.quiz.answered) return;
  state.quiz.answered = true;

  const allBtns = optionsEl.querySelectorAll("button");
  allBtns.forEach((b) => {
    b.disabled = true;
    if (b.textContent === correct.idiom) b.classList.add("correct");
  });

  const qFeedback = document.getElementById("quiz-feedback");
  qFeedback.hidden = false;

  if (selected.id === correct.id) {
    state.quiz.score += 10;
    state.quiz.streak += 1;
    playTone("success");
    qFeedback.className = "feedback-box success";
    qFeedback.innerHTML = `<p class="feedback-title">🎉 答對了！+10 分</p><p>「${correct.idiom}」的意思是：${escapeHtml(correct.meaning)}</p>`;
  } else {
    btn.classList.add("wrong");
    state.quiz.streak = 0;
    playTone("error");
    qFeedback.className = "feedback-box error";
    qFeedback.innerHTML = `<p class="feedback-title">再想想喔！正確答案是「${correct.idiom}」</p><p>解釋：${escapeHtml(correct.meaning)}</p>`;
  }

  document.getElementById("quiz-score").textContent = String(state.quiz.score);
  document.getElementById("quiz-streak").textContent = String(state.quiz.streak);
  document.getElementById("quiz-next-btn").hidden = false;
}

document.getElementById("quiz-next-btn").addEventListener("click", () => {
  state.quiz.pos = (state.quiz.pos + 1) % state.quiz.order.length;
  renderQuizQuestion();
});

document.getElementById("quiz-new-round-btn").addEventListener("click", initQuizRound);

// Mode 3: Encyclopedia
function renderEncyclopedia() {
  const grid = document.getElementById("enc-grid");
  const q = state.encQuery.trim();
  const list = IDIOMS.filter((item) => {
    const mastered = Boolean(state.progress[item.id]?.sentence);
    if (state.encFilter === "mastered" && !mastered) return false;
    if (state.encFilter === "todo" && mastered) return false;
    if (q && !item.idiom.includes(q) && !item.meaning.includes(q) && !item.island.includes(q)) return false;
    return true;
  });

  grid.innerHTML = "";
  if (list.length === 0) {
    grid.innerHTML = `<p class="hint-text">找不到符合條件的成語喔！</p>`;
    return;
  }

  list.forEach((item) => {
    const mastered = Boolean(state.progress[item.id]?.sentence);
    const card = document.createElement("button");
    card.type = "button";
    card.className = `enc-card${mastered ? " mastered" : ""}`;
    card.innerHTML = `
      <div class="enc-card-head">
        <span class="number-tag">#${item.id}</span>
        <span class="enc-card-icon" aria-hidden="true">${item.icon}</span>
        <span>${mastered ? "⭐ 已過關" : "待練習"}</span>
      </div>
      <div class="enc-card-title">${escapeHtml(item.idiom)}</div>
      <div class="enc-card-meaning">${escapeHtml(item.meaning)}</div>
    `;
    card.addEventListener("click", () => openIdiomDialog(item));
    grid.appendChild(card);
  });
}

document.getElementById("enc-search").addEventListener("input", (e) => {
  state.encQuery = e.target.value;
  renderEncyclopedia();
});

document.querySelectorAll(".filter-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    state.encFilter = pill.dataset.filter;
    document.querySelectorAll(".filter-pill").forEach((p) => {
      const active = p === pill;
      p.classList.toggle("active", active);
      p.setAttribute("aria-pressed", String(active));
    });
    renderEncyclopedia();
  });
});

// Dialogs
const idiomDialog = document.getElementById("idiom-dialog");
function openIdiomDialog(item) {
  state.dialogIdiomId = item.id;
  document.getElementById("dialog-idiom-title").textContent = `${item.id}. ${item.icon} ${item.idiom}`;
  document.getElementById("dialog-island").textContent = `🏝️ ${item.island}`;
  document.getElementById("dialog-meaning").textContent = item.meaning;
  document.getElementById("dialog-example").innerHTML = highlightIdiom(escapeHtml(item.example), item.idiom);
  document.getElementById("dialog-tip").textContent = item.tip;

  const savedWrap = document.getElementById("dialog-saved-wrap");
  const saved = state.progress[item.id]?.sentence;
  if (saved) {
    savedWrap.hidden = false;
    document.getElementById("dialog-saved-sentence").textContent = saved;
  } else {
    savedWrap.hidden = true;
  }

  idiomDialog.showModal();
}

document.getElementById("dialog-speak-btn").addEventListener("click", () => {
  const item = IDIOMS.find((x) => x.id === state.dialogIdiomId);
  if (item) speakText(`${item.idiom}。${item.meaning}`);
});

document.getElementById("dialog-practice-btn").addEventListener("click", () => {
  const idx = IDIOMS.findIndex((x) => x.id === state.dialogIdiomId);
  idiomDialog.close();
  if (idx >= 0) {
    state.selectedIsland = "all";
    islandSelectEl.value = "all";
    state.currentIndex = idx;
    switchMode("sentence");
    renderCurrentChallenge();
    sentenceInputEl.focus();
  }
});

// Light-dismiss fallback for browsers without closedby="any"
if (!("closedBy" in HTMLDialogElement.prototype)) {
  const outside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
    let pressedOutside = false;
    dialog.addEventListener("pointerdown", (e) => { pressedOutside = outside(e, dialog); });
    dialog.addEventListener("pointerup", (e) => { if (pressedOutside && outside(e, dialog)) dialog.close(); });
  }
}

// Reset Dialog
const resetDialog = document.getElementById("reset-dialog");
if (!("commandForElement" in HTMLButtonElement.prototype)) {
  document.getElementById("reset-progress-btn").addEventListener("click", () => resetDialog.showModal());
}

resetDialog.addEventListener("close", () => {
  if (resetDialog.returnValue === "confirm") {
    state.progress = {};
    saveProgress();
    updateHeaderProgress();
    renderCurrentChallenge();
    renderTrophy();
  }
  resetDialog.returnValue = "";
});

// Mode 4: Trophy
function renderTrophy() {
  const board = document.getElementById("sticker-board");
  const list = document.getElementById("saved-sentences-list");

  board.innerHTML = "";
  list.innerHTML = "";

  IDIOMS.forEach((item) => {
    const saved = state.progress[item.id]?.sentence;
    const cell = document.createElement("div");
    cell.className = `sticker-cell${saved ? " earned" : ""}`;
    cell.innerHTML = `<div>${saved ? "⭐" : item.icon} #${item.id}</div><div>${escapeHtml(item.idiom)}</div>`;
    board.appendChild(cell);

    if (saved) {
      const card = document.createElement("article");
      card.className = "saved-item";
      card.innerHTML = `
        <h3>⭐ ${item.id}. ${item.icon} ${escapeHtml(item.idiom)}</h3>
        <p>${highlightIdiom(escapeHtml(saved), item.idiom)}</p>
      `;
      list.appendChild(card);
    }
  });

  if (list.children.length === 0) {
    list.innerHTML = `<p class="hint-text">還沒有過關的造句喔！快去「✍️ 造句大挑戰」收集第一顆星星吧！</p>`;
  }
}

document.getElementById("copy-all-btn").addEventListener("click", async () => {
  const lines = IDIOMS.filter((i) => state.progress[i.id]?.sentence)
    .map((i) => `${i.id}. ${i.idiom}：${state.progress[i.id].sentence}`);
  const text = lines.length ? lines.join("\n") : "目前還沒有造句紀錄喔！";
  try {
    await navigator.clipboard.writeText(text);
    alert("已複製所有造句到剪貼簿！");
  } catch {
    alert(text);
  }
});

// Initialize
renderIslandOptions();
updateHeaderProgress();
renderCurrentChallenge();
