const IDIOMS = [
  {
    id: 1,
    icon: "🎆",
    idiom: "難以忘懷",
    blankIndex: 1,
    distractors: ["已", "己", "尾"],
    distractorsByIndex: [["攤","癱","歎"],["已","己","尾"],["妄","亡","忙"],["壞","還","環"]],
    island: "情感與品格島",
    meaning: "不容易忘記。",
    example: "煙花雖然一瞬即逝，但其短暫美，總教人難以忘懷。",
    tip: "通常用來形容美好、感動或印象深刻的事情，例如旅行、表演或別人的幫忙。",
    goodSentences: [
      "去年暑假和家人去旅行的快樂時光，真是令我難以忘懷。",
      "老師在畢業典禮上送給我們的祝福，教人難以忘懷。"
    ],
    wrongSentences: [
      "這支普通的鉛筆我昨天剛買，今天就忘記放在哪裏了，太難以忘懷了。",
      "他每天刷牙這件小事做完就忘了，對他來說真是難以忘懷。"
    ],
    wrongReason: "「難以忘懷」是不容易忘記的意思，既然「忘了」就不能用難以忘懷喔！",
    quizPrompt: "去年在山頂看日出的美麗景色，至今仍令我（　　　　）。"
  },
  {
    id: 2,
    icon: "👀",
    idiom: "眾目睽睽",
    blankIndex: 2,
    distractors: ["規", "葵", "窺"],
    distractorsByIndex: [["重","種","中"],["木","幕","暮"],["規","葵","窺"],["規","葵","窺"]],
    island: "態度與行為島",
    meaning: "大家的眼睛都睜得大大地注視着。（睽，粵音「規」）",
    example: "他竟在眾目睽睽之下犯下了盜竊罪。",
    tip: "常用「在眾目睽睽之下……」，形容在很多人看著的時候發生某件事。",
    goodSentences: [
      "他在眾目睽睽之下上台領獎，臉上露出自信的笑容。",
      "小偷竟然敢在眾目睽睽之下偷東西，真是太大膽了！"
    ],
    wrongSentences: [
      "深夜裏只有他一個人在漆黑的房間睡覺，在眾目睽睽之下夢見了糖果。",
      "他一個人躲在無人的山洞裏看書，四周眾目睽睽，非常安靜。"
    ],
    wrongReason: "「眾目睽睽」是指很多人的眼睛都在注視著，一個人在沒人的地方不能用這個成語！",
    quizPrompt: "小偷竟然敢在（　　　　）之下偷東西，真是太大膽了！"
  },
  {
    id: 3,
    icon: "🦆",
    idiom: "秩序井然",
    blankIndex: 2,
    distractors: ["進", "靜", "正"],
    distractorsByIndex: [["質","直","值"],["敘","緒","須"],["進","靜","正"],["燃","染","延"]],
    island: "態度與行為島",
    meaning: "形容有次序，條理分明的樣子。",
    example: "警察正在巡邏，街道上秩序井然。",
    tip: "用來形容排隊、圖書館、課室或活動現場很有規矩、不混亂。",
    goodSentences: [
      "火警演習時，全校同學排隊下樓，現場真是秩序井然。",
      "圖書館裏的書本擺放得十分整齊，閱讀區也秩序井然。"
    ],
    wrongSentences: [
      "下課鐘聲一響，同學們在走廊上推來撞去、亂成一團，顯得秩序井然。",
      "書桌上的書本和文具散落一地，亂七八糟的，看起來秩序井然。"
    ],
    wrongReason: "「秩序井然」是指很有條理和次序，亂成一團、亂七八糟正好相反！",
    quizPrompt: "火警演習時，全校同學聽從老師指示排隊下樓，現場（　　　　）。"
  },
  {
    id: 4,
    icon: "🌪️",
    idiom: "叱吒風雲",
    blankIndex: 1,
    distractors: ["炸", "詫", "沙"],
    distractorsByIndex: [["斥","赤","尺"],["炸","詫","沙"],["封","蜂","瘋"],["勻","魂","園"]],
    island: "歷史與智慧島",
    meaning: "大聲怒喝，連風雲都為之變色。形容威風凜凜，足以左右世局。（叱吒，粵音「戚炸」）",
    example: "元朝的成吉思汗曾經在中國歷史上叱吒風雲，威震歐亞。",
    tip: "多用來形容歷史人物、大將軍或很有影響力的風雲人物。",
    goodSentences: [
      "這位大將軍在古代戰場上叱吒風雲，立下不少戰功。",
      "他曾經在國際體壇上叱吒風雲，真是令人佩服。"
    ],
    wrongSentences: [
      "剛出生的小貓安靜地蜷縮在籃子裏睡午覺，模樣十分叱吒風雲。",
      "小螞蟻小心翼翼地搬著一粒麵包屑走回洞裏，顯得叱吒風雲。"
    ],
    wrongReason: "「叱吒風雲」形容威風凜凜、足以左右大局，用來形容小貓睡覺或螞蟻搬食物不適合喔！",
    quizPrompt: "這名運動員曾經在國際賽場上（　　　　），贏得多面金牌。"
  },
  {
    id: 5,
    icon: "🍉",
    idiom: "知足常樂",
    blankIndex: 2,
    distractors: ["長", "場", "嘗"],
    distractorsByIndex: [["之","支","枝"],["族","捉","走"],["長","場","嘗"],["落","洛","絡"]],
    island: "情感與品格島",
    meaning: "知道滿足，就總是快樂。",
    example: "一個快樂的人首先得有知足的修養，就是古訓所謂知足常樂。",
    tip: "用來表達不貪心、珍惜現在擁有的東西就能感到開心。",
    goodSentences: [
      "雖然他的生活不富裕，但他懂得知足常樂，真是個快樂的人。",
      "爺爺常教導我們要學會感恩和知足常樂。"
    ],
    wrongSentences: [
      "他已經有了十輛玩具車，卻還是天天哭鬧著要買更多，表現得非常知足常樂。",
      "每次拿到零用錢他都嫌太少而發脾氣，真是個知足常樂的孩子。"
    ],
    wrongReason: "「知足常樂」是懂得滿足才會快樂，一直貪心或嫌少發脾氣就不是知足了！",
    quizPrompt: "雖然他的生活不富裕，但他懂得（　　　　），每天都過得很開心。"
  },
  {
    id: 6,
    icon: "🐟",
    idiom: "力爭上游",
    blankIndex: 1,
    distractors: ["增", "曾", "真"],
    distractorsByIndex: [["立","歷","勵"],["增","曾","真"],["尚","向","下"],["遊","由","油"]],
    island: "奮鬥與堅持島",
    meaning: "努力爭取領先的位置。",
    example: "那位單車選手不畏艱辛、力爭上游的精神，值得我們學習。",
    tip: "用來讚美人在學習、比賽或工作中不斷努力求進步。",
    goodSentences: [
      "為了在游泳比賽中取得好成績，他每天努力練習、力爭上游。",
      "他那種不服輸、力爭上游的精神，真是值得我們學習。"
    ],
    wrongSentences: [
      "他每天放學後只顧著躺著玩手機，功課一題也不肯寫，一直在力爭上游。",
      "比賽還沒開始他就主動認輸退出，大家都稱讚他力爭上游。"
    ],
    wrongReason: "「力爭上游」是努力爭取進步和領先，偷懶或不戰而退不能說是力爭上游喔！",
    quizPrompt: "為了在游泳比賽中取得好成績，他每天努力練習，（　　　　）。"
  },
  {
    id: 7,
    icon: "🐢",
    idiom: "持之以恆",
    blankIndex: 3,
    distractors: ["行", "宣", "衡"],
    distractorsByIndex: [["遲","池","馳"],["知","支","只"],["已","己","尾"],["行","宣","衡"]],
    island: "奮鬥與堅持島",
    meaning: "有恆心的堅持到底。",
    example: "他每天堅持閱讀一小時，持之以恆下來，寫作能力有了驚人的進步。",
    tip: "用來形容每天都做同一件好事（例如練琴、運動、閱讀）不放棄。",
    goodSentences: [
      "小華每天早上都練習跳繩，這樣持之以恆，體能一定會變好。",
      "學英文最重要的是每天多讀多聽，持之以恆才會進步。"
    ],
    wrongSentences: [
      "他學彈鋼琴只練了兩天就嫌太累而放棄了，果然很能持之以恆。",
      "她買了畫冊只畫了一頁就丟在一旁不理，做事十分持之以恆。"
    ],
    wrongReason: "「持之以恆」是有恆心地堅持到底，做一兩天就放棄正好相反！",
    quizPrompt: "小華每天早上都練習跳繩，只要（　　　　），體能一定會變好。"
  },
  {
    id: 8,
    icon: "🤝",
    idiom: "手足之情",
    blankIndex: 1,
    distractors: ["捉", "族", "走"],
    distractorsByIndex: [["守","首","受"],["捉","族","走"],["知","支","子"],["晴","清","請"]],
    island: "情感與品格島",
    meaning: "比喻兄弟的感情很好。",
    example: "為了手足之情，他不願意與哥哥發生爭執。",
    tip: "用來形容兄弟姊妹之間互相照顧、彼此疼愛的深厚感情。",
    goodSentences: [
      "哥哥把最後一塊蛋糕讓給弟弟吃，展現了深厚的手足之情。",
      "他們兩兄弟從小互相照顧，這份手足之情真是令人羨慕。"
    ],
    wrongSentences: [
      "小強和鄰居養的小狗天天一起散步，他們之間有著深厚的手足之情。",
      "他每天都很愛護自己的新書包，對書包有著深厚的手足之情。"
    ],
    wrongReason: "「手足之情」專指兄弟姊妹之間的親情，不能用來形容人和小狗或書包喔！",
    quizPrompt: "哥哥把最後一塊蛋糕讓給弟弟吃，展現了深厚的（　　　　）。"
  },
  {
    id: 9,
    icon: "🫂",
    idiom: "久別重逢",
    blankIndex: 3,
    distractors: ["縫", "蜂", "風"],
    distractorsByIndex: [["九","酒","救"],["憋","撇","滅"],["從","蟲","仲"],["縫","蜂","風"]],
    island: "情感與品格島",
    meaning: "指朋友或親人在長久分別之後再次見面。",
    example: "他是我的好朋友，我和他久別重逢，甚為高興。",
    tip: "形容很久沒有見面的好朋友或親人終於再見面時的心情。",
    goodSentences: [
      "我和小學同學分開五年後再次遇見，久別重逢，大家都非常開心。",
      "移民多年的表姐終於回來探望我們，家人久別重逢，真是高興。"
    ],
    wrongSentences: [
      "我們昨天下午才剛一起放學回家，今天早上又在課室見面，算得上久別重逢。",
      "哥哥剛才走進廚房倒了杯水就出來，和客廳裏的我久別重逢。"
    ],
    wrongReason: "「久別重逢」是指長久分別之後才再次見面，剛見過不久就不算久別了！",
    quizPrompt: "我和小學同學分開五年後再次在街上遇見，（　　　　），大家都非常開心。"
  },
  {
    id: 10,
    icon: "🍭",
    idiom: "同甘共苦",
    blankIndex: 1,
    distractors: ["金", "今", "甜"],
    distractorsByIndex: [["童","銅","通"],["金","今","甜"],["供","貢","公"],["古","故","枯"]],
    island: "情感與品格島",
    meaning: "一同嘗甜的，也一同吃苦的。比喻有福一起享，有困難一起承擔。（甘：甜）",
    example: "回憶以前的學習日子，和同學們共度風雨，同甘共苦，是多麼的快樂。",
    tip: "用來形容好朋友、家人或隊友無論順境或逆境都一起面對。",
    goodSentences: [
      "他們是一起長大的好朋友，無論遇到順境還是逆境都同甘共苦。",
      "這支籃球隊的隊員們一起訓練、一起比賽，真正做到了同甘共苦。"
    ],
    wrongSentences: [
      "他有好玩的遊戲總是自己偷玩，遇到打掃課室卻馬上溜走，和大家同甘共苦。",
      "小美只肯在朋友開生日派對時出現，朋友生病需要幫忙時卻不理不睬，真是同甘共苦。"
    ],
    wrongReason: "「同甘共苦」是有福同享、有難同當，自私獨佔又逃避困難就不是同甘共苦啦！",
    quizPrompt: "他們是一起長大的好朋友，無論遇到順境還是逆境都（　　　　）。"
  },
  {
    id: 11,
    icon: "🦉",
    idiom: "語重心長",
    blankIndex: 2,
    distractors: ["深", "新", "身"],
    distractorsByIndex: [["雨","羽","與"],["眾","種","仲"],["深","新","身"],["常","場","張"]],
    island: "態度與行為島",
    meaning: "言辭誠懇，情意深長。",
    example: "爺爺語重心長地勸勉我要珍惜時間，努力學習。",
    tip: "常用「語重心長地說 / 勸告」，形容長輩或老師真誠地教導晚輩。",
    goodSentences: [
      "班主任語重心長地教導我們，做人一定要誠實守信。",
      "爸爸語重心長地提醒我，要懂得珍惜身邊的朋友。"
    ],
    wrongSentences: [
      "小弟弟生氣地大喊大叫，語重心長地把玩具摔在地上。",
      "他隨口開了一個無聊的玩笑就跑開了，說得十分語重心長。"
    ],
    wrongReason: "「語重心長」是言辭誠懇、情意深長地勸勉別人，發脾氣摔玩具或隨口開玩笑並不誠懇！",
    quizPrompt: "班主任（　　　　）地教導我們，做人一定要誠實守信。"
  },
  {
    id: 12,
    icon: "💡",
    idiom: "茅塞頓開",
    blankIndex: 0,
    distractors: ["矛", "毛", "苗"],
    distractorsByIndex: [["矛","毛","苗"],["賽","晒","寒"],["盾","鈍","敦"],["關","間","看"]],
    island: "奮鬥與堅持島",
    meaning: "被茅草阻塞的山路，豁然開通了。比喻閉塞的心思，頓時豁然了悟。",
    example: "經過老師的一番解說，我當場茅塞頓開。",
    tip: "用來形容本來想不通的數學題或道理，聽完解釋後突然完全明白！",
    goodSentences: [
      "這道數學題我想了半天也不會，經老師指點一下，我立刻茅塞頓開。",
      "讀完這本偵探故事的結局，我才對主角的計畫茅塞頓開。"
    ],
    wrongSentences: [
      "老師把這道題講解了三遍，我還是完全聽不懂怎麼算，只好茅塞頓開。",
      "他越看說明書越覺得頭暈迷糊，完全不知道怎麼拼，真是茅塞頓開。"
    ],
    wrongReason: "「茅塞頓開」是指突然想通、明白了，如果完全聽不懂或越看越迷糊就不是茅塞頓開喔！",
    quizPrompt: "這道數學題我想了半天也不會，經老師指點一下，我立刻（　　　　）。"
  },
  {
    id: 13,
    icon: "🛋️",
    idiom: "自暴自棄",
    blankIndex: 1,
    distractors: ["爆", "抱", "報"],
    distractorsByIndex: [["字","至","致"],["爆","抱","報"],["字","至","致"],["氣","汽","器"]],
    island: "態度與行為島",
    meaning: "自己甘心落後，不求上進。",
    example: "你不能一遇到挫折就自暴自棄。",
    tip: "常用「千萬不要自暴自棄」，勸人遇到失敗時不要放棄自己。",
    goodSentences: [
      "一次比賽輸了並不可怕，最怕的是從此自暴自棄，不再練習。",
      "媽媽鼓勵我說，即使這次考得不理想，也絕不能自暴自棄。"
    ],
    wrongSentences: [
      "他雖然跌倒受了傷，但依然每天努力做復健練習走路，大家都誇他自暴自棄。",
      "為了考進理想的中學，她每天早起背單詞、複習功課，非常自暴自棄。"
    ],
    wrongReason: "「自暴自棄」是放棄自己、不求上進，努力練習復健或用功讀書正好相反！",
    quizPrompt: "一次比賽輸了並不可怕，最怕的是從此（　　　　），不再練習。"
  },
  {
    id: 14,
    icon: "🌞",
    idiom: "截然不同",
    blankIndex: 0,
    distractors: ["節", "接", "結"],
    distractorsByIndex: [["節","接","結"],["燃","染","延"],["步","部","布"],["童","銅","通"]],
    island: "思考與差異島",
    meaning: "形容彼此差異非常顯著。",
    example: "她出國回來之後，整個人與以往截然不同，變得非常開朗。",
    tip: "用來比較兩件事物、兩個人的性格或前後的改變非常明顯不同。",
    goodSentences: [
      "這家餐廳裝修後，給人的感覺跟以前截然不同，變得十分明亮。",
      "南極的冰雪世界和熱帶雨林的景色真是截然不同。"
    ],
    wrongSentences: [
      "這兩張影印出來的考卷一模一樣，連一點點差別都沒有，看起來截然不同。",
      "這兩雙同款同色的運動鞋大小也一樣，穿起來截然不同。"
    ],
    wrongReason: "「截然不同」是指差別非常明顯，一模一樣就完全不能用截然不同囉！",
    quizPrompt: "這家餐廳裝修後，給人的感覺跟以前（　　　　），變得十分明亮。"
  },
  {
    id: 15,
    icon: "🦒",
    idiom: "迥然不同",
    blankIndex: 0,
    distractors: ["迴", "洞", "向"],
    distractorsByIndex: [["迴","洞","向"],["燃","染","延"],["步","部","布"],["童","銅","通"]],
    island: "思考與差異島",
    meaning: "完全不同，相差很遠。（迥：gwing2）",
    example: "那對孿生姊妹外形相似，但個性和興趣卻迥然不同。",
    tip: "和「截然不同」意思相近，常比較兩個人或兩個地方的風格完全不一樣。",
    goodSentences: [
      "雖然他們是雙胞胎兄弟，但性格卻迥然不同，一個好動，一個文靜。",
      "城市和鄉村的生活節奏迥然不同，各有各的樂趣。"
    ],
    wrongSentences: [
      "這兩支新買的藍色原子筆顏色、長短和品牌都完全相同，真是迥然不同。",
      "今天的天氣和昨天一樣都是晴朗的大太陽，氣溫也一樣，真是迥然不同。"
    ],
    wrongReason: "「迥然不同」是完全不同、相差很遠，兩支相同的筆或完全一樣的天氣不能用迥然不同！",
    quizPrompt: "雖然他們是雙胞胎兄弟，但性格卻（　　　　），一個好動，一個文靜。"
  },
  {
    id: 16,
    icon: "🦕",
    idiom: "墨守成規",
    blankIndex: 0,
    distractors: ["默", "黑", "沒"],
    distractorsByIndex: [["默","黑","沒"],["手","首","受"],["城","誠","承"],["歸","龜","窺"]],
    island: "思考與差異島",
    meaning: "比喻思想保守，固守舊有的規矩而不肯改變。",
    example: "從事藝術工作者，切忌墨守成規，要有自己的創意。",
    tip: "用來提醒人不要只按舊方法做事，要懂得創新和變通。",
    goodSentences: [
      "科學家必須勇於嘗試新方法，如果只懂墨守成規，就難有新發明。",
      "寫作文時我們要多發揮想像力，切忌墨守成規。"
    ],
    wrongSentences: [
      "這位設計師每天都想出各種充滿創意的新點子，從不重複，大家都說他墨守成規。",
      "他用了一個從沒人試過的新方法解決難題，真是墨守成規。"
    ],
    wrongReason: "「墨守成規」是指固守舊規矩、不肯改變，充滿創意或用新方法就不是墨守成規了！",
    quizPrompt: "科學家必須勇於嘗試新方法，如果只懂（　　　　），就難有新發明。"
  },
  {
    id: 17,
    icon: "📦",
    idiom: "故步自封",
    blankIndex: 3,
    distractors: ["風", "峰", "瘋"],
    distractorsByIndex: [["固","顧","古"],["部","布","不"],["字","至","致"],["風","峰","瘋"]],
    island: "思考與差異島",
    meaning: "比喻安於現狀，不求進步。故步：走老步子；封：限制住。（「故」也作固）",
    example: "做學問不能故步自封，否則將難以有所精進。",
    tip: "形容滿足於現在的成績、不肯再學習新知識的態度（通常是勸戒）。",
    goodSentences: [
      "雖然你這次考了第一名，但千萬不要故步自封，仍要繼續努力。",
      "如果我們安於現狀、故步自封，很快就會被別人超越。"
    ],
    wrongSentences: [
      "他每天都虛心向同學請教新知識，不斷挑戰自己，決心要故步自封。",
      "為了讓球隊更強，教練不斷研究新戰術並加強訓練，真是故步自封。"
    ],
    wrongReason: "「故步自封」是安於現狀、不求進步，不斷學習和研究新戰術正好相反！",
    quizPrompt: "雖然你這次考了第一名，但千萬不要（　　　　），仍要繼續努力。"
  },
  {
    id: 18,
    icon: "🍯",
    idiom: "苦盡甘來",
    blankIndex: 1,
    distractors: ["進", "近", "靜"],
    distractorsByIndex: [["古","故","枯"],["進","近","靜"],["金","今","甜"],["萊","賴","去"]],
    island: "奮鬥與堅持島",
    meaning: "艱難困苦的境遇已經結束，轉而逐步進入佳境。",
    example: "因為他不斷地努力，現在才能苦盡甘來，享受成功的果實。",
    tip: "形容經過長時間辛苦努力後，終於迎來成功或快樂的時刻。",
    goodSentences: [
      "姐姐熬夜溫習了幾個月，終於考上心儀的中學，真是苦盡甘來。",
      "這家小店熬過了生意最困難的時期，現在總算苦盡甘來。"
    ],
    wrongSentences: [
      "他以前生活非常快樂，最近卻接連遇到一連串倒霉的事，過得苦盡甘來。",
      "原本天氣晴朗，下午卻突然下起大雨還停電，真是苦盡甘來。"
    ],
    wrongReason: "「苦盡甘來」是辛苦結束後迎來好日子，從順利變倒霉剛好相反喔！",
    quizPrompt: "姐姐熬夜溫習了幾個月，終於考上心儀的中學，真是（　　　　）。"
  },
  {
    id: 19,
    icon: "🕳️",
    idiom: "得不償失",
    blankIndex: 2,
    distractors: ["常", "嘗", "賞"],
    distractorsByIndex: [["德","的","特"],["步","部","布"],["常","嘗","賞"],["室","濕","實"]],
    island: "思考與差異島",
    meaning: "得到的東西都補償不了失去的東西。",
    example: "不少人為了減肥而服藥，結果卻令健康受損，真是得不償失。",
    tip: "用來形容為了小好處而付出太大的代價，結果反而吃虧。",
    goodSentences: [
      "為了趕時間而亂過馬路，一旦發生意外就得不償失了。",
      "為了玩遊戲而熬夜，結果上課沒精神又考不好，真是得不償失。"
    ],
    wrongSentences: [
      "他每天花十五分鐘整理書包，結果考試成績進步了很多，這件事讓他得不償失。",
      "媽媽買了一把很耐用又便宜的雨傘，用了五年都沒壞，真是得不償失。"
    ],
    wrongReason: "「得不償失」是失去的比得到的還要多（吃虧了），成績進步或買到物美價廉的東西都不是得不償失！",
    quizPrompt: "為了趕時間而亂過馬路，一旦發生意外就（　　　　）了。"
  },
  {
    id: 20,
    icon: "🥹",
    idiom: "感人肺腑",
    blankIndex: 3,
    distractors: ["府", "腐", "付"],
    distractorsByIndex: [["敢","趕","減"],["仁","忍","入"],["費","廢","沸"],["府","腐","付"]],
    island: "情感與品格島",
    meaning: "形容人的內心被深深地感動。",
    example: "這部感人肺腑的電影令不少觀眾感動落淚。",
    tip: "多用來形容故事、電影、演講或真實事蹟非常令人感動。",
    goodSentences: [
      "這個關於導盲犬忠心護主的故事十分感人肺腑，令大家紅了眼眶。",
      "她在台上分享媽媽照顧家人的點滴，講得真是感人肺腑。"
    ],
    wrongSentences: [
      "這張空白的計算紙上寫滿了加減乘除的算式，看起來非常感人肺腑。",
      "今天超市的紅蘿蔔和馬鈴薯價錢跟昨天一樣，這件事真是感人肺腑。"
    ],
    wrongReason: "「感人肺腑」是形容讓人內心深深感動的事物，普通算式或菜價不會讓人感動落淚喔！",
    quizPrompt: "這個關於導盲犬忠心護主的故事十分（　　　　），令大家紅了眼眶。"
  },
  {
    id: 21,
    icon: "🐑",
    idiom: "亡羊補牢",
    blankIndex: 3,
    distractors: ["勞", "老", "籠"],
    distractorsByIndex: [["忘","忙","盲"],["洋","陽","揚"],["捕","哺","布"],["勞","老","籠"]],
    island: "奮鬥與堅持島",
    meaning: "丟失了羊，就趕快修補羊圈，還不算晚。比喻犯錯後及時更正，還能補救。",
    example: "以前努力不夠，現在亡羊補牢還來得及，千萬不可自暴自棄。",
    tip: "用來鼓勵做錯事或遲了開始的人：只要現在立刻改正或補救，就還來得及！",
    goodSentences: [
      "雖然之前落後了不少功課，但現在開始加緊追趕，亡羊補牢還未晚。",
      "發現作業寫錯後立刻訂正，這真是亡羊補牢的好習慣。"
    ],
    wrongSentences: [
      "他從來沒有犯過任何錯，每次考試都拿滿分，每天都在忙著亡羊補牢。",
      "花瓶已經摔得粉碎再也拼不回來了，他卻還不收拾，這就是亡羊補牢。"
    ],
    wrongReason: "「亡羊補牢」是指犯錯或損失後及時補救，沒有犯錯或完全不肯補救都不是亡羊補牢喔！",
    quizPrompt: "雖然之前落後了不少功課，但現在開始加緊追趕，（　　　　）還未晚。"
  },
  {
    id: 22,
    icon: "🐴",
    idiom: "老馬識途",
    blankIndex: 3,
    distractors: ["圖", "徒", "土"],
    distractorsByIndex: [["勞","牢","考"],["碼","螞","嗎"],["適","飾","式"],["圖","徒","土"]],
    island: "歷史與智慧島",
    meaning: "比喻富有經驗、熟悉情況，能起引導作用的人。",
    example: "想要攀登這座山峰，少了老馬識途的人帶路，是很容易迷路的。",
    tip: "形容很有經驗、熟悉路況或做法，能帶領大家的人。",
    goodSentences: [
      "這次去舊區尋訪美食，幸好有老馬識途的叔叔帶路，才不會迷路。",
      "李老師教書三十多年，處理各種學生問題真是老馬識途。"
    ],
    wrongSentences: [
      "他今天第一天來到這個陌生的城市，連東南西北都分不清，可說是老馬識途。",
      "小寶寶才剛學會走路，連門檻都跨不過去，真是老馬識途。"
    ],
    wrongReason: "「老馬識途」是比喻很有經驗、熟悉情況的人，剛到陌生地方迷路或剛學走路的小寶寶不是老馬識途！",
    quizPrompt: "這次去舊區尋訪美食，幸好有（　　　　）的叔叔帶路，才不會迷路。"
  },
  {
    id: 23,
    icon: "💯",
    idiom: "可圈可點",
    blankIndex: 1,
    distractors: ["圓", "園", "全"],
    distractorsByIndex: [["河","何","哥"],["圓","園","全"],["河","何","哥"],["典","店","電"]],
    island: "奮鬥與堅持島",
    meaning: "形容表現突出，值得嘉許、肯定。",
    example: "他在田徑場上不斷刷新自己的紀錄，表現得可圈可點。",
    tip: "用來讚賞某人在比賽、演出、功課或文章上的表現非常出色。",
    goodSentences: [
      "小美在鋼琴比賽中彈得流暢又動聽，表現十分可圈可點。",
      "我們學校合唱團在決賽的演出精彩極了，成績真是可圈可點。"
    ],
    wrongSentences: [
      "他寫作文的時候錯字連篇，句子也寫得不通順，老師誇他寫得可圈可點。",
      "這場球賽我們隊頻頻失誤還輸了二十分，表現可圈可點。"
    ],
    wrongReason: "「可圈可點」是用來讚美表現突出、值得肯定的，錯字連篇或頻頻失誤不能用可圈可點！",
    quizPrompt: "小美在鋼琴比賽中彈得流暢又動聽，表現十分（　　　　）。"
  },
  {
    id: 24,
    icon: "🐸",
    idiom: "井底之蛙",
    blankIndex: 3,
    distractors: ["娃", "哇", "蝸"],
    distractorsByIndex: [["進","靜","景"],["低","抵","地"],["知","支","只"],["娃","哇","蝸"]],
    island: "思考與差異島",
    meaning: "比喻見識淺薄的人。",
    example: "像他這種井底之蛙，還自以為是，真是可悲！",
    tip: "用來提醒自己要多看書、多看世界，不要像青蛙一樣只看見井口那麼小的天空。",
    goodSentences: [
      "我們應該多出外見識和閱讀，否則就會變成見識淺薄的井底之蛙。",
      "他沒見過外面的世界，還以為自己最厲害，就像一隻井底之蛙。"
    ],
    wrongSentences: [
      "這位教授博學多才，讀過成千上萬本書又去過世界各地，大家都叫他井底之蛙。",
      "她非常虛心好學，每天都會看新聞和百科全書，真是個井底之蛙。"
    ],
    wrongReason: "「井底之蛙」是比喻見識淺薄的人，博學多才或虛心好學正好相反喔！",
    quizPrompt: "我們應該多出外見識和閱讀，否則就會變成見識淺薄的（　　　　）。"
  },
  {
    id: 25,
    icon: "🦊",
    idiom: "狐假虎威",
    blankIndex: 1,
    distractors: ["價", "加", "家"],
    distractorsByIndex: [["胡","湖","孤"],["價","加","家"],["虛","處","苦"],["微","危","圍"]],
    island: "歷史與智慧島",
    meaning: "比喻藉著有權者的威勢欺壓他人、作威作福。（假：借的意思）",
    example: "他仗着自己的大哥是經理，在公司裏狐假虎威，欺壓同事。",
    tip: "用來形容自己沒有真本事，卻靠著別人的權勢來欺負他人。",
    goodSentences: [
      "他仗著表哥是籃球隊隊長，就在球場上狐假虎威，欺負低年級同學。",
      "做人要靠真本事，不可以藉著別人的名氣狐假虎威。"
    ],
    wrongSentences: [
      "他靠自己每天努力練習，終於成為全校跑得最快的選手，大家都讚他狐假虎威。",
      "班長總是用溫柔的態度幫助同學解決困難，大家都說他狐假虎威。"
    ],
    wrongReason: "「狐假虎威」是借別人的威勢來欺負人（貶義詞），靠自己努力或溫柔幫助同學不能用喔！",
    quizPrompt: "那隻小狗每次有大狗在身邊就對別的動物大叫，真是（　　　　）。"
  },
  {
    id: 26,
    icon: "🪜",
    idiom: "按部就班",
    blankIndex: 1,
    distractors: ["步", "布", "不"],
    distractorsByIndex: [["案","暗","岸"],["步","布","不"],["舊","救","究"],["般","搬","頒"]],
    island: "態度與行為島",
    meaning: "按照一定的步驟、順序進行。也指按老規矩辦事，缺乏創新精神。",
    example: "其實學非所用又何況，只要按部就班打好根基，即使起步晚，依舊能走出一片天。",
    tip: "常用來形容做事或學習一步一步、有條理地進行，不急躁。",
    goodSentences: [
      "學習彈鋼琴不能心急，只要按部就班地練習，自然會愈彈愈好。",
      "做科學實驗時必須按部就班，照著步驟進行才安全。"
    ],
    wrongSentences: [
      "他拼積木從來不看說明書，隨便亂拼一通，做法十分按部就班。",
      "這道菜還沒洗切就直接整顆放進鍋裏亂炒，真是按部就班。"
    ],
    wrongReason: "「按部就班」是按照一定的步驟順序來做，隨便亂拼或沒按步驟亂炒都不算按部就班！",
    quizPrompt: "學習彈鋼琴不能心急，只要（　　　　）地練習，自然會愈彈愈好。"
  },
  {
    id: 27,
    icon: "🤡",
    idiom: "不識時務",
    blankIndex: 3,
    distractors: ["物", "誤", "霧"],
    distractorsByIndex: [["步","部","布"],["適","飾","式"],["實","石","十"],["物","誤","霧"]],
    island: "歷史與智慧島",
    meaning: "不認識當前的形勢和時代的潮流。有時也指不知趣。",
    example: "大家正在開會討論重要事情，他卻還在開玩笑，真是太不識時務了。",
    tip: "形容看不清現場氣氛或時代趨勢，在不合適的時候做出不恰當的舉動。",
    goodSentences: [
      "爸爸工作正忙得焦頭爛額，他卻偏偏這時吵著要買玩具，真是不識時務。",
      "大家都在圖書館安靜溫習，他卻大聲唱歌，真是太不識時務了。"
    ],
    wrongSentences: [
      "他很懂得看別人的臉色，總是在大家需要的時候默默幫忙，做人非常不識時務。",
      "看到媽媽累了，小美立刻端來一杯溫水請媽媽休息，她真是不識時務。"
    ],
    wrongReason: "「不識時務」是指看不清形勢或不知趣，懂事又體貼別人剛好相反喔！",
    quizPrompt: "爸爸工作正忙得焦頭爛額，他卻偏偏這時吵著要買玩具，真是（　　　　）。"
  },
  {
    id: 28,
    icon: "😈",
    idiom: "助紂為虐",
    blankIndex: 1,
    distractors: ["討", "耐", "時"],
    distractorsByIndex: [["住","注","柱"],["討","耐","時"],["違","圍","維"],["掠","略","劇"]],
    island: "歷史與智慧島",
    meaning: "比喻幫助壞人幹壞事。（紂：紂王，商朝末年的暴君；虐：暴行）",
    example: "明知道同學在欺負弱小，你還替他把風，這豈不是助紂為虐嗎？",
    tip: "用來批評幫忙壞人做壞事或欺負別人的行為。",
    goodSentences: [
      "看到有人作弊還幫他隱瞞，這簡直是助紂為虐，非常不對！",
      "我們應該伸張正義，絕不能助紂為虐，去幫壞人欺負弱小。"
    ],
    wrongSentences: [
      "他和義工們每個星期六都一起去幫獨居老人打掃屋子，大家一起助紂為虐。",
      "看到小同學跌倒了，大哥哥馬上扶他起來並擦藥，這真是助紂為虐。"
    ],
    wrongReason: "「助紂為虐」是幫助壞人做壞事，幫老人打掃或扶起跌倒的小朋友都是好事，絕對不能用助紂為虐！",
    quizPrompt: "看到有人作弊還幫他隱瞞，這簡直是（　　　　），非常不對！"
  },
  {
    id: 29,
    icon: "😤",
    idiom: "咄咄逼人",
    blankIndex: 0,
    distractors: ["拙", "出", "屈"],
    distractorsByIndex: [["拙","出","屈"],["拙","出","屈"],["壁","避","必"],["仁","忍","入"]],
    island: "態度與行為島",
    meaning: "形容盛氣凌人，使人難堪。（咄：deot1）",
    example: "他說話的語氣總是咄咄逼人，令身邊的朋友感到很壓力。",
    tip: "形容說話或態度很兇、不講理，逼得別人很難受。",
    goodSentences: [
      "他問問題的態度非常咄咄逼人，讓回答的同學感到十分緊張。",
      "與人溝通要和氣有禮貌，不要總是咄咄逼人。"
    ],
    wrongSentences: [
      "這位護士姐姐說話總是溫柔親切、面帶微笑，態度十分咄咄逼人。",
      "他對待弟弟非常有耐心，總是輕聲細語地講故事，看起來咄咄逼人。"
    ],
    wrongReason: "「咄咄逼人」是盛氣凌人、態度很兇讓別人難堪，溫柔親切或有耐心不能用咄咄逼人！",
    quizPrompt: "他問問題的態度非常（　　　　），讓回答的同學感到十分緊張。"
  },
  {
    id: 30,
    icon: "🦌",
    idiom: "鹿死誰手",
    blankIndex: 0,
    distractors: ["路", "綠", "錄"],
    distractorsByIndex: [["路","綠","錄"],["史","使","始"],["水","睡","垂"],["守","首","受"]],
    island: "歷史與智慧島",
    meaning: "本意是以追逐野鹿比喻誰能奪得天下。後多用於競爭比賽，誰能獲勝。",
    example: "兩隊籃球隊實力相當，不到最後一秒，還不知道鹿死誰手。",
    tip: "形容比賽或競爭非常激烈，還不確定最後誰會贏。",
    goodSentences: [
      "甲乙兩隊的分數只差一分，這場決賽究竟鹿死誰手，還很難說！",
      "兩位棋手實力不相伯仲，不到最後一步都不知道鹿死誰手。"
    ],
    wrongSentences: [
      "他一個人獨自在家裏安靜地看故事書，完全沒有跟別人比賽，結果鹿死誰手。",
      "早上起床後我喝了一杯牛奶配麵包，真是鹿死誰手。"
    ],
    wrongReason: "「鹿死誰手」是用來形容競爭或比賽誰能獲勝，一個人看書或吃早餐沒有比賽喔！",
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
  dialogIdiomId: null,
  currentStep2Options: []
};

function trackEvent(eventName, params = {}) {
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}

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

function isMastered(itemId) {
  const entry = state.progress[itemId];
  return Boolean(entry && (entry.passed || entry.sentence));
}

function getMasteredCount() {
  return IDIOMS.filter((item) => isMastered(item.id)).length;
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

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// UI Elements
const masteredCountEl = document.getElementById("mastered-count");
const masteredBarEl = document.getElementById("mastered-bar");
const islandSelectEl = document.getElementById("island-select");
const pillStripEl = document.getElementById("sentence-pill-strip");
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
    const mastered = isMastered(item.id);
    const isCurrent = IDIOMS[state.currentIndex].id === item.id;
    btn.className = `idiom-pill${mastered ? " mastered" : ""}${isCurrent ? " current" : ""}`;
    btn.textContent = `${mastered ? "⭐ " : ""}${item.id}. ${item.icon} ${item.idiom}`;
    btn.addEventListener("click", () => {
      state.currentIndex = IDIOMS.findIndex((x) => x.id === item.id);
      renderCurrentChallenge();
    });
    pillStripEl.appendChild(btn);
  });
}

function renderStep2Spot(item) {
  const choicesEl = document.getElementById("sentence-choices");
  const headingEl = document.getElementById("step2-heading");
  choicesEl.innerHTML = "";
  feedbackEl.hidden = true;

  // Randomly pick whether to find the WRONG sentence (2 good + 1 wrong) or RIGHT sentence (1 good + 2 wrong)
  const findRight = Math.random() < 0.5;
  const pickedGood = shuffle(item.goodSentences);
  const pickedWrong = shuffle(item.wrongSentences);

  let pool;
  if (findRight) {
    headingEl.innerHTML = `✅ 第二關：下面哪一句話把「<strong>${escapeHtml(item.idiom)}</strong>」<span class="qtype-badge find-right">用對了 ✅</span>？請點出來！`;
    pool = [
      { text: pickedGood[0], isCorrectSentence: true, isTarget: true },
      { text: pickedWrong[0], isCorrectSentence: false, isTarget: false },
      { text: pickedWrong[1], isCorrectSentence: false, isTarget: false }
    ];
  } else {
    headingEl.innerHTML = `🔍 第二關：下面哪一句話把「<strong>${escapeHtml(item.idiom)}</strong>」<span class="qtype-badge find-wrong">用錯了 ❌</span>？請點出來！`;
    pool = [
      { text: pickedGood[0], isCorrectSentence: true, isTarget: false },
      { text: pickedGood[1], isCorrectSentence: true, isTarget: false },
      { text: pickedWrong[0], isCorrectSentence: false, isTarget: true }
    ];
  }

  const mixed = shuffle(pool);
  state.currentStep2Options = mixed;

  const labels = ["A", "B", "C"];
  let solved = false;
  let missedOnce = false;

  mixed.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sentence-choice-btn";
    btn.innerHTML = `
      <span class="choice-tag">${labels[idx]}</span>
      <span>${highlightIdiom(escapeHtml(opt.text), item.idiom)}</span>
    `;
    btn.addEventListener("click", () => {
      if (solved) return;
      if (opt.isTarget) {
        solved = true;
        btn.classList.add("found-error");
        choicesEl.querySelectorAll("button").forEach((b) => {
          b.disabled = true;
        });

        const winDetail = findRight
          ? `這句話正確使用了「${item.idiom}」（${item.meaning}）。`
          : item.wrongReason;

        if (missedOnce) {
          playTone("success");
          feedbackEl.hidden = false;
          feedbackEl.className = "feedback-box warn";
          feedbackEl.innerHTML = `
            <p class="feedback-title">對！這一句（${labels[idx]}）才是正確答案！</p>
            <p>${escapeHtml(winDetail)}（因為剛剛猜錯過一次，請再挑戰一次這題就能拿到 ⭐ 星星喔！）</p>
            <p><button type="button" id="retry-step2-btn" class="secondary-btn">🔄 再挑戰一次拿星星</button></p>
          `;
          document.getElementById("retry-step2-btn").addEventListener("click", () => renderStep2Spot(item));
          return;
        }

        state.progress[item.id] = {
          passed: true,
          wrongSentence: item.wrongSentences[0],
          updatedAt: Date.now()
        };
        saveProgress();
        updateHeaderProgress();
        renderPillStrip();

        const badge = document.getElementById("current-status-badge");
        badge.textContent = "⭐ 已過關";
        badge.classList.add("done");
        document.getElementById("step-pill-2").className = "step-pill done";

        playTone("success");
        launchConfetti();
        trackEvent("idiom_step2_pass", {
          idiom: item.idiom,
          idiom_id: item.id,
          challenge_type: findRight ? "find_right" : "find_wrong"
        });
        feedbackEl.hidden = false;
        feedbackEl.className = "feedback-box success";
        feedbackEl.innerHTML = `
          <p class="feedback-title">🎉 火眼金睛！你成功${findRight ? "找出用對" : "找出用錯"}「${escapeHtml(item.idiom)}」的句子了！⭐</p>
          <p>${escapeHtml(winDetail)}</p>
        `;
      } else {
        missedOnce = true;
        btn.classList.add("picked-wrong-choice");
        btn.disabled = true;
        playTone("error");
        feedbackEl.hidden = false;
        feedbackEl.className = "feedback-box warn";
        if (findRight) {
          feedbackEl.innerHTML = `
            <p class="feedback-title">這一句（${labels[idx]}）其實用錯了喔！</p>
            <p>${escapeHtml(item.wrongReason)} 請仔細讀完剩下的句子，找出<strong>用對</strong>的那一句！</p>
          `;
        } else {
          feedbackEl.innerHTML = `
            <p class="feedback-title">這一句（${labels[idx]}）其實用對了喔！</p>
            <p>「${escapeHtml(item.idiom)}」的意思是「${escapeHtml(item.meaning)}」。請仔細讀完剩下的句子，找出<strong>用錯</strong>的那一句！</p>
          `;
        }
      }
    });
    choicesEl.appendChild(btn);
  });
}

function getFallbackDistractors(chars, targetChar) {
  const excluded = new Set([...chars, targetChar]);
  const pool = [];
  IDIOMS.forEach((entry) => {
    [...entry.idiom].forEach((ch) => {
      if (!excluded.has(ch) && !pool.includes(ch)) {
        pool.push(ch);
      }
    });
  });
  return shuffle(pool).slice(0, 3);
}

function renderStep1(item, alreadyMastered) {
  const slotsEl = document.getElementById("char-slots");
  const step1Box = document.getElementById("step1-fill");
  const step2Box = document.getElementById("step2-spot");
  const choicesEl = document.getElementById("letter-choices");
  const step1Feedback = document.getElementById("step1-feedback");
  const pill1 = document.getElementById("step-pill-1");
  const pill2 = document.getElementById("step-pill-2");

  const chars = [...item.idiom];
  const blankIndex = Math.floor(Math.random() * chars.length);
  const targetChar = chars[blankIndex];

  const renderSlots = (filled) => {
    slotsEl.innerHTML = "";
    chars.forEach((ch, idx) => {
      const slot = document.createElement("span");
      if (idx === blankIndex && !filled) {
        slot.className = "char-slot blank";
        slot.textContent = "？";
        slot.setAttribute("aria-label", "缺少的字");
      } else if (idx === blankIndex && filled) {
        slot.className = "char-slot filled";
        slot.textContent = ch;
      } else {
        slot.className = "char-slot";
        slot.textContent = ch;
      }
      slotsEl.appendChild(slot);
    });
  };

  const unlockStep2 = () => {
    renderSlots(true);
    pill1.className = "step-pill done";
    pill2.className = alreadyMastered ? "step-pill done" : "step-pill active";
    step1Box.hidden = true;
    step2Box.hidden = false;
    renderStep2Spot(item);
  };

  if (alreadyMastered) {
    unlockStep2();
    return;
  }

  renderSlots(false);
  pill1.className = "step-pill active";
  pill2.className = "step-pill";
  step1Box.hidden = false;
  step2Box.hidden = true;
  step1Feedback.hidden = true;

  const rawDistractors =
    Array.isArray(item.distractorsByIndex) && Array.isArray(item.distractorsByIndex[blankIndex])
      ? item.distractorsByIndex[blankIndex]
      : blankIndex === item.blankIndex
        ? item.distractors
        : getFallbackDistractors(chars, targetChar);
  const options = shuffle([targetChar, ...rawDistractors]);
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
        trackEvent("idiom_step1_complete", { idiom: item.idiom, idiom_id: item.id });
        renderSlots(true);
        step1Feedback.hidden = false;
        step1Feedback.className = "feedback-box success";
        step1Feedback.innerHTML = `<p class="feedback-title">🎉 答對了！「${escapeHtml(item.idiom)}」——現在進入第二關找錯句！</p>`;
        setTimeout(() => unlockStep2(), 600);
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
  document.getElementById("step2-spot").hidden = false;
  renderStep2Spot(item);
});

function renderCurrentChallenge() {
  const item = IDIOMS[state.currentIndex];
  const mastered = isMastered(item.id);

  document.getElementById("current-island-tag").textContent = item.island;
  document.getElementById("current-number-tag").textContent = `#${item.id} / ${IDIOMS.length}`;
  const badge = document.getElementById("current-status-badge");
  if (mastered) {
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

  feedbackEl.hidden = true;
  exampleDrawerEl.hidden = true;
  toggleExampleBtn.setAttribute("aria-expanded", "false");

  renderStep1(item, mastered);
  renderPillStrip();
}

toggleExampleBtn.addEventListener("click", () => {
  const isHidden = exampleDrawerEl.hidden;
  exampleDrawerEl.hidden = !isHidden;
  toggleExampleBtn.setAttribute("aria-expanded", String(isHidden));
});

document.getElementById("speak-idiom-btn").addEventListener("click", () => {
  const item = IDIOMS[state.currentIndex];
  speakText(`${item.idiom}。${item.meaning}`);
});

document.getElementById("speak-sentences-btn").addEventListener("click", () => {
  const labels = ["A", "B", "C"];
  const text = state.currentStep2Options.map((o, i) => `選項${labels[i]}：${o.text}`).join(" ");
  speakText(text);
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
  const nextTodo = IDIOMS.find((x, idx) => idx > state.currentIndex && !isMastered(x.id))
    || IDIOMS.find((x) => !isMastered(x.id));
  if (!nextTodo) {
    feedbackEl.hidden = false;
    feedbackEl.className = "feedback-box success";
    feedbackEl.innerHTML = `<p class="feedback-title">🎉 恭喜！全部 30 個成語都已經過關了！</p><p>你可以到「🏆 我的成績單」查看全部星星！</p>`;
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
  trackEvent("mode_switch", { mode });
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
    const mastered = isMastered(item.id);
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
    const mastered = isMastered(item.id);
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
  if (isMastered(item.id)) {
    savedWrap.hidden = false;
    document.getElementById("dialog-saved-sentence").textContent = `已識破錯句：「${item.wrongSentences[0]}」`;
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
    const mastered = isMastered(item.id);
    const cell = document.createElement("div");
    cell.className = `sticker-cell${mastered ? " earned" : ""}`;
    cell.innerHTML = `<div>${mastered ? "⭐" : item.icon} #${item.id}</div><div>${escapeHtml(item.idiom)}</div>`;
    board.appendChild(cell);

    if (mastered) {
      const card = document.createElement("article");
      card.className = "saved-item";
      card.innerHTML = `
        <h3>⭐ ${item.id}. ${item.icon} ${escapeHtml(item.idiom)}</h3>
        <p><strong>正確例子：</strong>${highlightIdiom(escapeHtml(item.example), item.idiom)}</p>
        <p class="hint-text">已識破錯句：${escapeHtml(item.wrongReason)}</p>
      `;
      list.appendChild(card);
    }
  });

  if (list.children.length === 0) {
    list.innerHTML = `<p class="hint-text">還沒有過關的成語喔！快去「🕵️ 成語小偵探」收集第一顆星星吧！</p>`;
  }
}

document.getElementById("copy-all-btn").addEventListener("click", async () => {
  const lines = IDIOMS.filter((i) => isMastered(i.id))
    .map((i) => `${i.id}. ${i.idiom}（已過關）— 例子：${i.example}`);
  const text = lines.length ? lines.join("\n") : "目前還沒有過關紀錄喔！";
  try {
    await navigator.clipboard.writeText(text);
    alert("已複製過關紀錄到剪貼簿！");
  } catch {
    alert(text);
  }
});

// Initialize
renderIslandOptions();
updateHeaderProgress();
renderCurrentChallenge();
