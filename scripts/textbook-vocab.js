(function () {
  "use strict";

  const STORAGE_KEY = "fung_macau_p6_vocab_v1";
  const SOUND_KEY = "fung_chinese_sound_enabled";

  const MODES = {
    cards: {
      heading: "📖 第一關：生詞溫習卡",
      desc: "點按「🗣️ 讀」聽粵語發音，可按「🔄 換例句」睇不同語境！"
    },
    meaning: {
      heading: "🎯 第二關：詞義雙向配對",
      desc: "有時「睇詞揀意思」，有時「睇意思揀生詞」，每次重玩都會洗牌變換！"
    },
    cloze: {
      heading: "✏️ 第三關：百變句子填空",
      desc: "每個生詞都有多句不同生活與課文例句，每次重試都會換新句子！"
    },
    challenge: {
      heading: "🎲 第四關：隨機 10 題大挑戰",
      desc: "混合「睇詞揀義、睇義揀詞、句子填空」，錯過的生詞會優先出現特訓！"
    }
  };

  // Extracted directly from 《我愛學語文（澳門版）》小六上 5 個課文章節底欄
  // Each word has 2-3 varied sentences so replays test true comprehension rather than memorization.
  const CHAPTERS = [
    {
      id: "ch1",
      shortTitle: "1. 諾貝爾",
      title: "《諾貝爾——炸藥之父》",
      words: [
        {
          id: "c1_1", word: "炸藥", pinyin: "zhà yào", type: "read", en: "explosives / dynamite",
          meaning: "受撞擊或點火後會劇烈爆炸的物質，常用於開山築路或採礦。",
          sentences: [
            "諾貝爾成功研製出可以安全運送的固態____。",
            "建築工人開鑿山路時，有時需要使用____來炸開巨石。"
          ]
        },
        {
          id: "c1_2", word: "刨", pinyin: "páo", type: "read", en: "to dig / chip away (with a pickaxe)",
          meaning: "用十字鎬等工具一下一下地挖掘、削去。",
          sentences: [
            "過去工人要用十字鎬一下一下地____着堅硬的石塊。",
            "農夫拿起鋤頭，用力在田地上____出幾條淺溝。"
          ]
        },
        {
          id: "c1_3", word: "爆炸", pinyin: "bào zhà", type: "read", en: "explosion / to explode",
          meaning: "物體體積急劇膨脹並發出巨響和巨大衝擊力。",
          sentences: [
            "液態硝化甘油在運送途中極容易發生____。",
            "氣球吹得太脹了，突然「砰」一聲____開來。"
          ]
        },
        {
          id: "c1_4", word: "瀰漫", pinyin: "mí màn", type: "read", en: "to fill the air / permeate (smoke, scent)",
          meaning: "煙霧、氣味或塵埃等充滿、布滿空間。",
          sentences: [
            "實驗室發生意外後，空氣中____着濃烈的煙味。",
            "清晨的山谷裏____着一層薄薄的白霧，十分迷人。"
          ]
        },
        {
          id: "c1_5", word: "扭曲", pinyin: "niǔ qū", type: "read", en: "to twist / distort",
          meaning: "使物體變形，或歪曲事實與原意。",
          sentences: [
            "強大的衝擊力把鐵門都____得變了形。",
            "我們報道新聞時要實事求是，不可____事實。"
          ]
        },
        {
          id: "c1_6", word: "遺囑", pinyin: "yí zhǔ", type: "read", en: "will / testament",
          meaning: "人在生前寫下、交代死後財產或事務安排的書面文件。",
          sentences: [
            "諾貝爾在____中表示要將財產設立獎項，獎勵有貢獻的人。",
            "那位老先生在生前立下____，把藏書全部捐給公共圖書館。"
          ]
        },
        {
          id: "c1_7", word: "留神", pinyin: "liú shén", type: "write", en: "to pay close attention / be careful",
          meaning: "小心注意，不敢大意。",
          sentences: [
            "做化學實驗時必須十分____，稍一不慎就會發生危險。",
            "過馬路時要____左右車輛，確保安全才可橫過。"
          ]
        },
        {
          id: "c1_8", word: "置身", pinyin: "zhì shēn", type: "write", en: "to place oneself in (a situation)",
          meaning: "把自己放在某個環境或處境之中。",
          sentences: [
            "科學家明知____於危險之中，依然堅持繼續研究。",
            "走進森林公園，聽着鳥叫蟲鳴，彷彿____於大自然懷抱。"
          ]
        },
        {
          id: "c1_9", word: "威脅", pinyin: "wēi xié", type: "write", en: "threat / to threaten",
          meaning: "使人感到危險或受到逼迫。",
          sentences: [
            "不穩定的液態炸藥隨時會帶來死亡的____。",
            "過度砍伐樹木，會對野生動物的生存造成嚴重____。"
          ]
        },
        {
          id: "c1_10", word: "研製", pinyin: "yán zhì", type: "write", en: "to research and manufacture / develop",
          meaning: "經過研究並製造出新的物品或技術。",
          sentences: [
            "諾貝爾的父親曾經參與____魚雷等軍事發明。",
            "醫學團隊花了好幾年時間，終於成功____出新疫苗。"
          ]
        },
        {
          id: "c1_11", word: "醉心", pinyin: "zuì xīn", type: "write", en: "to be absorbed in / passionate about",
          meaning: "全神貫注、深深喜愛並投入某項事物。",
          sentences: [
            "諾貝爾從少年時期就____於科學發明和創造。",
            "哥哥從小就____於天文學，每晚都喜歡用望遠鏡看星星。"
          ]
        },
        {
          id: "c1_12", word: "依賴", pinyin: "yī lài", type: "write", en: "to rely on / depend on",
          meaning: "倚靠別人或某種工具，不能獨立完成。",
          sentences: [
            "以前採礦工程只能____工人用人手慢慢開鑿。",
            "我們應該學會自己收拾書包，不要凡事都____父母。"
          ]
        },
        {
          id: "c1_13", word: "汗流浹背", pinyin: "hàn liú jiā bèi", type: "write", en: "drenched in sweat",
          meaning: "汗水濕透了背脊，形容非常辛苦或炎熱。",
          sentences: [
            "工人在烈日下不停鑿石，個個累得____。",
            "弟弟在操場上跑了幾圈後，熱得____，連忙喝水休息。"
          ]
        },
        {
          id: "c1_14", word: "震盪", pinyin: "zhèn dàng", type: "write", en: "vibration / shockwave",
          meaning: "劇烈地搖動、震動。",
          sentences: [
            "猛烈的____把實驗室附近的玻璃窗都震碎了。",
            "火車高速駛過時，月台地面傳來一陣輕微的____。"
          ]
        },
        {
          id: "c1_15", word: "屢次", pinyin: "lǚ cì", type: "write", en: "repeatedly / time and again",
          meaning: "一次又一次，多次。",
          sentences: [
            "雖然經歷了____失敗，但諾貝爾從沒有動搖決心。",
            "班長____提醒大家要保持課室安靜，同學們終於配合。"
          ]
        },
        {
          id: "c1_16", word: "百折不撓", pinyin: "bǎi zhé bù náo", type: "write", en: "indomitable / never giving up despite setbacks",
          meaning: "意志堅強，無論遇到多少挫折都不屈服。",
          sentences: [
            "憑着____的精神，他終於解決了安全炸藥的難題。",
            "運動員受傷後沒有放棄，以____的毅力重返賽場。"
          ]
        },
        {
          id: "c1_17", word: "頒發", pinyin: "bān fā", type: "write", en: "to award / issue (a prize or certificate)",
          meaning: "公開發給或授予獎項、證書。",
          sentences: [
            "每年大會都會向傑出的科學家和作家____諾貝爾獎。",
            "校長在結業禮上為表現優異的同學____獎狀。"
          ]
        },
        {
          id: "c1_18", word: "獎勵", pinyin: "jiǎng lì", type: "write", en: "reward / to reward",
          meaning: "給予榮譽或財物來鼓勵表現優秀的人。",
          sentences: [
            "設立獎項的目的是____對人類有重大貢獻的人。",
            "老師送給每位完成閱讀計劃的同學一枚書籤作為____。"
          ]
        }
      ]
    },
    {
      id: "ch2",
      shortTitle: "2. 捐誠",
      title: "《捐誠》",
      words: [
        {
          id: "c2_1", word: "募捐", pinyin: "mù juān", type: "read", en: "to raise funds / solicit donations",
          meaning: "為公益或幫助有需要的人而向大家籌集捐款。",
          sentences: [
            "兩個小男孩在街上為患小兒麻痹的夥伴____。",
            "學校每年都會舉辦賣旗____活動，幫助社區裏的長者。"
          ]
        },
        {
          id: "c2_2", word: "忘懷", pinyin: "wàng huái", type: "read", en: "to forget (often 難以忘懷: unforgettable)",
          meaning: "忘記、不再放在心上（常作「難以忘懷」）。",
          sentences: [
            "我在加拿大讀書時遇到的一件小事，至今令我難以____。",
            "那次跟全班同學一起去露營的快樂時光，真令人難以____。"
          ]
        },
        {
          id: "c2_3", word: "麻痹", pinyin: "má bì", type: "read", en: "paralysis / numb (小兒麻痹: polio)",
          meaning: "身體部分失去知覺或活動能力；也指思想放鬆警惕。",
          sentences: [
            "那頂紙帽上寫着「為幫助患小兒____的夥伴募捐」。",
            "長時間保持同一個坐姿，我的雙腳開始感到有點____。"
          ]
        },
        {
          id: "c2_4", word: "窘態", pinyin: "jiǒng tài", type: "read", en: "embarrassed / awkward look",
          meaning: "十分尷尬、手足無措、不好意思的樣子。",
          sentences: [
            "男孩的親切問候，把我從剛才的____中解脫出來。",
            "他上台演講時突然忘記台詞，臉紅耳赤的____引來大家善意的微笑。"
          ]
        },
        {
          id: "c2_5", word: "解脫", pinyin: "jiě tuō", type: "read", en: "to free oneself from / be relieved",
          meaning: "從困擾、尷尬或束縛中擺脫出來。",
          sentences: [
            "大家聊起天來，讓初到異鄉的我從緊張中____出來。",
            "完成所有考試後，同學們都感到如釋重負，終於從壓力中____了。"
          ]
        },
        {
          id: "c2_6", word: "徽章", pinyin: "huī zhāng", type: "read", en: "badge / emblem",
          meaning: "佩帶在胸前、表示身分或紀念意義的小標誌。",
          sentences: [
            "捐款後，義工為每位市民扣上一枚紀念____。",
            "每個童軍制服上都縫着代表不同技能的____。"
          ]
        },
        {
          id: "c2_7", word: "井然", pinyin: "jǐng rán", type: "read", en: "orderly / neat (秩序井然: in good order)",
          meaning: "整齊有條理的樣子（常作「秩序井然」）。",
          sentences: [
            "前來捐款的人雖然很多，但現場秩序____。",
            "圖書館的書架上擺滿了圖書，分類清晰，排列得____有序。"
          ]
        },
        {
          id: "c2_8", word: "犧牲", pinyin: "xī shēng", type: "read", en: "sacrifice / to sacrifice",
          meaning: "為了正義或他人利益而獻出生命或放棄利益。",
          sentences: [
            "正是先輩們的流血____，換來了我們今日的幸福生活。",
            "消防員不怕危險衝進火場救人，這種無私____的精神令人敬佩。"
          ]
        },
        {
          id: "c2_9", word: "夥伴", pinyin: "huǒ bàn", type: "write", en: "partner / companion",
          meaning: "一起生活、學習或工作的同伴、朋友。",
          sentences: [
            "同學們互相幫忙，是學習路上的好____。",
            "在這次科學比賽中，我和兩位____分工合作，順利完成作品。"
          ]
        },
        {
          id: "c2_10", word: "彬彬有禮", pinyin: "bīn bīn yǒu lǐ", type: "write", en: "polite and gentle / courteous",
          meaning: "形容人舉止文雅、態度非常有禮貌。",
          sentences: [
            "另一個小男孩____地向我發問，態度十分誠懇。",
            "弟弟每次見到鄰居長輩都會主動問好，大家都稱讚他____。"
          ]
        },
        {
          id: "c2_11", word: "眾目睽睽", pinyin: "zhòng mù kuí kuí", type: "write", en: "in full view of everyone / under all eyes",
          meaning: "在大家睜大眼睛共同注視之下。",
          sentences: [
            "在____之下讓人擦皮鞋，令我感到非常不好意思。",
            "他在____之下從容地接過冠軍獎盃，一點也不怯場。"
          ]
        },
        {
          id: "c2_12", word: "狼狽", pinyin: "láng bèi", type: "write", en: "awkward / in a sorry plight / embarrassed",
          meaning: "形容處境困窘、尷尬或顯得十分慌亂。",
          sentences: [
            "突然下起大雨，沒帶傘的行人顯得十分____。",
            "小狗剛洗完澡就跑進泥坑，弄得滿身泥巴，樣子十分____。"
          ]
        },
        {
          id: "c2_13", word: "形形色色", pinyin: "xíng xíng sè sè", type: "write", en: "all kinds of / a wide variety of",
          meaning: "種類繁多、各式各樣。",
          sentences: [
            "街上來來往往的行人____，每個人都停下來投下善款。",
            "書店裏擺滿了____的課外讀物，讓人看得眼花撩亂。"
          ]
        },
        {
          id: "c2_14", word: "鞠躬", pinyin: "jū gōng", type: "write", en: "to bow (in greeting or thanks)",
          meaning: "彎腰行禮，表示敬意或感謝。",
          sentences: [
            "老軍人不停向每一位捐款的市民____道謝。",
            "演奏會結束後，小提琴手向台下觀眾深深____致謝。"
          ]
        },
        {
          id: "c2_15", word: "救濟", pinyin: "jiù jì", type: "write", en: "to relieve / give aid to the needy",
          meaning: "用金錢或物資幫助生活困難或受災的人。",
          sentences: [
            "籌得的善款會用來____殘障軍人和烈士遺孀。",
            "慈善機構迅速把食物和毛毯送到災區，____受災的居民。"
          ]
        },
        {
          id: "c2_16", word: "殘障", pinyin: "cán zhàng", type: "write", en: "disabled / physically impaired",
          meaning: "身體某部分機能受損或有障礙。",
          sentences: [
            "社會各界都十分關心並積極幫助____人士。",
            "商場裏設有無障礙斜坡和專用電梯，方便____人士出入。"
          ]
        },
        {
          id: "c2_17", word: "踴躍", pinyin: "yǒng yuè", type: "write", en: "enthusiastically / eagerly",
          meaning: "情緒熱烈、爭先恐後地積極參與。",
          sentences: [
            "這項慈善活動得到全校師生的____支持。",
            "老師一問誰願意幫忙派發傳單，同學們便____舉手報名。"
          ]
        },
        {
          id: "c2_18", word: "微不足道", pinyin: "wēi bù zú dào", type: "write", en: "trivial / insignificant / tiny",
          meaning: "非常微小，不值得一提。",
          sentences: [
            "我把這點____的零錢放進捐款箱，希望能盡一點心意。",
            "他謙虛地說，自己做的只是____的小事，不必特別表揚。"
          ]
        }
      ]
    },
    {
      id: "ch3",
      shortTitle: "3. 要挑最大的",
      title: "《要挑最大的》",
      words: [
        {
          id: "c3_1", word: "慕名", pinyin: "mù míng", type: "read", en: "to come out of admiration for someone's fame",
          meaning: "仰慕某人的好名聲而前來拜訪或學習。",
          sentences: [
            "許多學生____而來，向哲學家蘇格拉底請教做學問的方法。",
            "這家老字號麵店遠近馳名，不少遊客都____前來品嚐。"
          ]
        },
        {
          id: "c3_2", word: "麥穗", pinyin: "mài suì", type: "read", en: "ear of wheat",
          meaning: "小麥莖頂端結滿穀粒的部分。",
          sentences: [
            "小麥成熟了，田裏到處都是金黃飽滿的____。",
            "微風吹過，田野裏成片的____像波浪一樣輕輕搖擺。"
          ]
        },
        {
          id: "c3_3", word: "不忿", pinyin: "bú fèn", type: "read", en: "indignant / unwilling to accept / resentful",
          meaning: "心裏感到不服氣、不甘心。",
          sentences: [
            "幾個學生空手走出麥田，心裏覺得有點____。",
            "他因為比賽落敗而感到有點____，決定回去加緊練習。"
          ]
        },
        {
          id: "c3_4", word: "宛如", pinyin: "wǎn rú", type: "read", en: "just like / as if",
          meaning: "好像、彷彿。",
          sentences: [
            "金黃色的麥田在陽光下閃閃發光，____一片金色的海洋。",
            "平靜的湖面倒映着藍天白雲，____一面巨大明亮的鏡子。"
          ]
        },
        {
          id: "c3_5", word: "躊躇", pinyin: "chóu chú", type: "read", en: "hesitant / undecided",
          meaning: "猶豫不決、拿不定主意的樣子。",
          sentences: [
            "他們在麥田裏左看右看，總是____不定，不敢摘下去。",
            "站在分岔路口，他____了很久，不知該往哪個方向走。"
          ]
        },
        {
          id: "c3_6", word: "金燦燦", pinyin: "jīn càn càn", type: "write", en: "bright golden / gleaming gold",
          meaning: "形容金黃色而且非常光亮耀眼。",
          sentences: [
            "秋天到了，田野裏長滿了____的稻穀和麥子。",
            "夕陽西下，把整片海面染得____的，非常壯觀。"
          ]
        },
        {
          id: "c3_7", word: "捨棄", pinyin: "shě qì", type: "write", en: "to give up / abandon",
          meaning: "放棄、拋棄不再保留。",
          sentences: [
            "老師規定只能摘一次，不許摘了又____再選。",
            "為了減輕行裝，登山隊員只好____一些不必要的物品。"
          ]
        },
        {
          id: "c3_8", word: "沉甸甸", pinyin: "chén diàn diàn", type: "write", en: "heavy / weighty (with fullness)",
          meaning: "形容東西很重、很有分量。",
          sentences: [
            "麥穗長得十分飽滿，____地垂下頭來。",
            "果樹上掛滿了____的蘋果，把樹枝都壓彎了。"
          ]
        },
        {
          id: "c3_9", word: "規矩", pinyin: "guī ju", type: "write", en: "rule / regulation",
          meaning: "大家必須共同遵守的規則或標準。",
          sentences: [
            "有些學生摘了又丟棄，結果犯了老師定下的____。",
            "無倫玩什麼遊戲，大家都必須遵守公平的____。"
          ]
        },
        {
          id: "c3_10", word: "盡頭", pinyin: "jìn tóu", type: "write", en: "the very end (of a path or time)",
          meaning: "路程或時間的最後終點。",
          sentences: [
            "大家一邊挑一邊走，不知不覺已經走到麥田的____。",
            "沿着這條林蔭小路一直走，____就是一座美麗的涼亭。"
          ]
        },
        {
          id: "c3_11", word: "不約而同", pinyin: "bù yuē ér tóng", type: "write", en: "with one accord / doing the same thing without prior agreement",
          meaning: "沒有事先商量，卻做出相同的舉動或說出相同的話。",
          sentences: [
            "聽到老師的聲音，學生們____地停下腳步抬起頭。",
            "看到魔術師精彩的表演，全場觀眾____地鼓起掌來。"
          ]
        },
        {
          id: "c3_12", word: "錯過", pinyin: "cuò guò", type: "write", en: "to miss (an opportunity or bus)",
          meaning: "因為猶豫或延誤而失去眼前的好機會。",
          sentences: [
            "如果一直等待更好的，往往會____眼前真正合適的東西。",
            "他因為睡過頭，結果____了早上八點的校車。"
          ]
        },
        {
          id: "c3_13", word: "語重心長", pinyin: "yǔ zhòng xīn cháng", type: "write", en: "earnest and meaningful (advice)",
          meaning: "話語誠懇深切，包含着深厚的關心與教導。",
          sentences: [
            "蘇格拉底____地對學生說出這個做人的道理。",
            "畢業前夕，班主任____地叮囑我們要珍惜光陰，努力向學。"
          ]
        },
        {
          id: "c3_14", word: "恍然大悟", pinyin: "huǎng rán dà wù", type: "write", en: "to suddenly realize / have a sudden realization",
          meaning: "一下子突然明白過來。",
          sentences: [
            "聽完老師的解釋，大家才____，明白原來是這樣。",
            "看了偵探指出的線索後，所有人立刻____，原來真相就在眼前。"
          ]
        },
        {
          id: "c3_15", word: "漫長", pinyin: "màn cháng", type: "write", en: "very long (time or journey)",
          meaning: "形容時間或路途非常長久。",
          sentences: [
            "在____的人生旅途中，我們要學會珍惜當下。",
            "經過____的暑假後，同學們都很期待回到校園見面。"
          ]
        },
        {
          id: "c3_16", word: "唯一", pinyin: "wéi yī", type: "write", en: "only / sole / unique",
          meaning: "只有一個、獨一無二。",
          sentences: [
            "機會有時只有一次，要把握這____的決定。",
            "這張舊照片是我和祖父____的合照，我一直珍藏着。"
          ]
        },
        {
          id: "c3_17", word: "良機", pinyin: "liáng jī", type: "write", en: "golden opportunity / good chance",
          meaning: "難得的好時機、好機會。",
          sentences: [
            "做事太過猶豫，很容易白白錯失成功的____。",
            "這次交流團是練習英語會話的大好____，千萬不要錯過。"
          ]
        }
      ]
    },
    {
      id: "ch4",
      shortTitle: "4. 啟示的啟示",
      title: "《啟示的啟示》",
      words: [
        {
          id: "c4_1", word: "啟示", pinyin: "qǐ shì", type: "read", en: "inspiration / enlightenment / insight",
          meaning: "從觀察或經歷中得到的啟發與領悟。",
          sentences: [
            "觀察同一隻蟲子，兩個人卻得到了完全不同的____。",
            "這本人物傳記給了我很大的____，讓我學會勇敢面對失敗。"
          ]
        },
        {
          id: "c4_2", word: "執着", pinyin: "zhí zhuó", type: "read", en: "persistent / stubbornly dedicated",
          meaning: "對某件事非常堅持，不肯輕易改變或放棄。",
          sentences: [
            "第一個人十分佩服蟲子面對困難時那份____的勁頭。",
            "畫家對色彩細節非常____，每一筆都要反覆修改到滿意為止。"
          ]
        },
        {
          id: "c4_3", word: "退縮", pinyin: "tuì suō", type: "read", en: "to shrink back / flinch / retreat",
          meaning: "因為害怕或遇到困難而往後退、不敢前進。",
          sentences: [
            "遇到挫折時，我們應該勇敢面對，不能輕易____。",
            "攀石牆雖然很高，但小晴毫不____，一步一步往上爬。"
          ]
        },
        {
          id: "c4_4", word: "蠻幹", pinyin: "mán gàn", type: "read", en: "to act recklessly without thinking",
          meaning: "不講道理、不思考方法，只靠蠻力胡亂去做。",
          sentences: [
            "做事一再失敗時，要懂得變通，不能只是悶着頭____。",
            "搬運重物要講求技巧和合作，單靠一個人____很容易受傷。"
          ]
        },
        {
          id: "c4_5", word: "迥然", pinyin: "jiǒng rán", type: "read", en: "vastly different (迥然不同: poles apart)",
          meaning: "形容差別非常大（常作「迥然不同」）。",
          sentences: [
            "兩人看同一件事，得出的結論卻____不同。",
            "兄弟倆性格____不同，哥哥文靜愛看書，弟弟活潑愛運動。"
          ]
        },
        {
          id: "c4_6", word: "感歎", pinyin: "gǎn tàn", type: "write", en: "to sigh with emotion / marvel at",
          meaning: "心裏有所觸動而發出歎息或讚歎。",
          sentences: [
            "看到小蟲子一次又一次跌倒又爬起，他忍不住發出____。",
            "站在萬里長城上，遊客們都不禁____古人的建築智慧。"
          ]
        },
        {
          id: "c4_7", word: "屈服", pinyin: "qū fú", type: "write", en: "to yield / give in / surrender",
          meaning: "向壓力、困難或強敵低頭認輸。",
          sentences: [
            "即使遇到再大的阻礙，意志堅定的人也不會輕易____。",
            "面對暴風雨的考驗，小樹苗依然挺立，沒有向狂風____。"
          ]
        },
        {
          id: "c4_8", word: "百折不回", pinyin: "bǎi zhé bù huí", type: "write", en: "unyielding / never turning back despite setbacks",
          meaning: "不管經歷多少挫折也不會退縮回頭。",
          sentences: [
            "小蟲子那種____的精神，激勵了他繼續堅持夢想。",
            "探險隊員以____的勇氣穿越沙漠，終於抵達目的地。"
          ]
        },
        {
          id: "c4_9", word: "自暴自棄", pinyin: "zì bào zì qì", type: "write", en: "to give up on oneself / lose all hope",
          meaning: "自己看輕自己，甘心落後，不肯努力上進。",
          sentences: [
            "遇到失敗千萬不要____，應該找出原因再試一次。",
            "一次測驗失利不算什麼，只要檢討錯誤，絕不能____。"
          ]
        },
        {
          id: "c4_10", word: "歎氣", pinyin: "tàn qì", type: "write", en: "to sigh",
          meaning: "因失望、煩惱或無奈而呼出長氣。",
          sentences: [
            "第二個人看着盲目爬行的蟲子，禁不住搖頭____。",
            "與其坐在書桌前不斷____，不如立刻開始複習第一課。"
          ]
        },
        {
          id: "c4_11", word: "盲目", pinyin: "máng mù", type: "write", en: "blindly / without thinking clearly",
          meaning: "沒有看清目標或情況，只憑衝動行事。",
          sentences: [
            "如果沒有方向地____努力，往往會白費力氣。",
            "買東西前要先考慮自己是否真的需要，不要____跟風。"
          ]
        },
        {
          id: "c4_12", word: "稍微", pinyin: "shāo wēi", type: "write", en: "slightly / a little bit",
          meaning: "表示程度不深、數量不多，有一點兒。",
          sentences: [
            "蟲子只要____改變一下方向，就能輕鬆爬上牆頭。",
            "這道湯____加一點鹽，味道就會變得更加鮮甜。"
          ]
        },
        {
          id: "c4_13", word: "改變", pinyin: "gǎi biàn", type: "write", en: "to change / alter",
          meaning: "使事物變得和原來不一樣。",
          sentences: [
            "發現方法不對時，就要勇敢____做法，重新出發。",
            "每天早睡早起的習慣，大大____了他的精神狀態。"
          ]
        },
        {
          id: "c4_14", word: "反省", pinyin: "fǎn xǐng", type: "write", en: "to reflect on oneself / self-examine",
          meaning: "回想自己的言行，檢查有沒有做錯或可以改進的地方。",
          sentences: [
            "我們每天都要懂得____自己，才能不斷進步。",
            "發生爭執後，雙方都應該冷靜下來____自己的態度。"
          ]
        },
        {
          id: "c4_15", word: "可悲", pinyin: "kě bēi", type: "write", en: "pitiful / sad / lamentable",
          meaning: "令人感到悲哀、歎息或同情。",
          sentences: [
            "明知做錯卻不願思考改進，這才是最____的事。",
            "有能力幫助別人卻選擇冷漠旁觀，真是十分____。"
          ]
        },
        {
          id: "c4_16", word: "觀點", pinyin: "guān diǎn", type: "write", en: "point of view / perspective",
          meaning: "觀察事物時所持的立場和看法。",
          sentences: [
            "不同立場的人對同一件事情，往往會有不同的____。",
            "討論會上，各位組員輪流發表自己的____，氣氛十分熱烈。"
          ]
        }
      ]
    },
    {
      id: "ch5",
      shortTitle: "5. 神奇的光",
      title: "《神奇的光》",
      words: [
        {
          id: "c5_1", word: "匯集", pinyin: "huì jí", type: "read", en: "to gather together / converge",
          meaning: "把分散的東西聚集到同一個地方。",
          sentences: [
            "用凸透鏡把激光____到一點上，溫度可達到百萬度。",
            "幾條小溪流在山腳下____成一條寬闊的大河。"
          ]
        },
        {
          id: "c5_2", word: "洞眼兒", pinyin: "dòng yǎnr", type: "read", en: "tiny hole / small opening",
          meaning: "細小的洞孔、小窟窿。",
          sentences: [
            "用激光刀在堅硬的鑽石上鑽一個____，簡直易如反掌。",
            "這塊木板上被蟲子蛀出了幾個小____。"
          ]
        },
        {
          id: "c5_3", word: "導向", pinyin: "dǎo xiàng", type: "read", en: "to guide / direct the way",
          meaning: "引導方向、指示正確的路線。",
          sentences: [
            "修建鐵路和公路時，可以用激光來____，修得又準又直。",
            "地鐵站內設有清晰的指示牌，為乘客提供明確的____。"
          ]
        },
        {
          id: "c5_4", word: "招徠", pinyin: "zhāo lái", type: "read", en: "to attract (customers or visitors)",
          meaning: "用各種方法把顧客或人吸引過來。",
          sentences: [
            "商場利用五彩繽紛的激光燈飾來____更多顧客。",
            "夜市攤位掛起閃亮的招牌和燈籠，希望能____更多遊客。"
          ]
        },
        {
          id: "c5_5", word: "啟迪", pinyin: "qǐ dí", type: "read", en: "to inspire / enlighten",
          meaning: "啟發開導，使人產生新想法或明白道理。",
          sentences: [
            "科學家的奇妙構想，往往能____我們去探索未知世界。",
            "這場精彩的科普講座，對同學們的創意思維很有____。"
          ]
        },
        {
          id: "c5_6", word: "銳利", pinyin: "ruì lì", type: "write", en: "sharp / keen",
          meaning: "刀鋒非常尖銳鋒利；也形容眼光敏銳。",
          sentences: [
            "激光能量高度集中，因此成為世界上最____的刀。",
            "老鷹擁有一雙____的眼睛，從高空也能發現草叢裏的小動物。"
          ]
        },
        {
          id: "c5_7", word: "激光", pinyin: "jī guāng", type: "write", en: "laser",
          meaning: "一種方向高度集中、亮度極強的人造光（又稱雷射）。",
          sentences: [
            "與太陽和電燈不同，____的光線不會向四面八方散開。",
            "醫院現在常用____技術來替近視病人做矯視手術。"
          ]
        },
        {
          id: "c5_8", word: "切割", pinyin: "qiē gē", type: "write", en: "to cut / slice",
          meaning: "用刀具或高能量光束把物體切開。",
          sentences: [
            "這種神奇的光不但可以____鋼板，還可以切開鑽石。",
            "工廠裏的機械臂正精準地____金屬零件。"
          ]
        },
        {
          id: "c5_9", word: "易如反掌", pinyin: "yì rú fǎn zhǎng", type: "write", en: "as easy as turning over one's hand / a piece of cake",
          meaning: "像翻轉手掌一樣容易，形容事情非常簡單輕鬆。",
          sentences: [
            "普通刀具很難加工鑽石，但對激光來說卻是____。",
            "只要每天認真溫習，應付這次小測驗簡直____。"
          ]
        },
        {
          id: "c5_10", word: "感染", pinyin: "gǎn rǎn", type: "write", en: "infection / to infect (or influence emotionally)",
          meaning: "細菌進入身體引起發炎；也指情緒受別人影響。",
          sentences: [
            "醫生用激光刀做手術，能減少流血並防止傷口____。",
            "他樂觀開朗的笑聲，很快便____了身邊每一位同學。"
          ]
        },
        {
          id: "c5_11", word: "修建", pinyin: "xiū jiàn", type: "write", en: "to build / construct",
          meaning: "建造、修築房屋、道路或橋樑等工程。",
          sentences: [
            "工程師在____大型橋樑時，常利用激光來畫出筆直的線。",
            "政府今年在社區公園旁____了一條全新的單車徑。"
          ]
        },
        {
          id: "c5_12", word: "促進", pinyin: "cù jìn", type: "write", en: "to promote / speed up progress",
          meaning: "推動事物加快向前發展。",
          sentences: [
            "新科技的發明大大____了醫學和工業的進步。",
            "多參加課外小組活動，能____同學之間的友誼與合作。"
          ]
        },
        {
          id: "c5_13", word: "開拓", pinyin: "kāi tuò", type: "write", en: "to open up / pioneer / expand",
          meaning: "開闢、擴展新的範圍或領域。",
          sentences: [
            "科學家不斷努力，為人類____出更多嶄新的科技。",
            "多讀不同類型的書籍，能夠____我們的視野和知識面。"
          ]
        },
        {
          id: "c5_14", word: "領域", pinyin: "lǐng yù", type: "write", en: "field / domain / area",
          meaning: "學術思想或社會活動的範圍。",
          sentences: [
            "激光技術目前已廣泛應用於醫療、通訊等多個____。",
            "她在音樂和繪畫這兩個藝術____都表現得非常出色。"
          ]
        },
        {
          id: "c5_15", word: "構想", pinyin: "gòu xiǎng", type: "write", en: "idea / conception / plan",
          meaning: "在腦海中設計、設想出來的計劃或主意。",
          sentences: [
            "科學家大膽的____，往往成為未來偉大發明的起點。",
            "小組成員一起討論環保海報的設計____，想出很多好點子。"
          ]
        },
        {
          id: "c5_16", word: "無窮無盡", pinyin: "wú qióng wú jìn", type: "write", en: "endless / inexhaustible",
          meaning: "沒有止境、用也用不完。",
          sentences: [
            "科學世界的奧秘____，正等待着我們去發掘。",
            "太陽每天都發出____的光和熱，滋養着地球上的萬物。"
          ]
        },
        {
          id: "c5_17", word: "能源", pinyin: "néng yuán", type: "write", en: "energy / power source",
          meaning: "能夠產生電力、熱力等動力的資源（如太陽能、石油）。",
          sentences: [
            "人類正積極尋找潔淨又環保的新型____。",
            "隨手關燈和節約用電，是我們每個人都能做到的保護____行動。"
          ]
        }
      ]
    }
  ];

  const ALL_WORDS = CHAPTERS.flatMap((ch) =>
    ch.words.map((w) => ({ ...w, chapterId: ch.id, chapterTitle: ch.title }))
  );

  let state = {
    chapterId: "ch1",
    mode: "cards",
    filter: "all",
    challengeAllChapters: false,
    index: 0,
    autoRead: true,
    streak: 0,
    // Existing save keys preserved 100%:
    masteredMeaning: [],
    masteredCloze: [],
    reviewedCards: [],
    // New adaptive tracking (optional, backward-compatible):
    wrongCounts: {},
    lastSentenceIdx: {},
    // Active shuffled deck for quiz modes:
    deck: []
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (Array.isArray(saved.masteredMeaning)) state.masteredMeaning = saved.masteredMeaning;
    if (Array.isArray(saved.masteredCloze)) state.masteredCloze = saved.masteredCloze;
    if (Array.isArray(saved.reviewedCards)) state.reviewedCards = saved.reviewedCards;
    if (saved.wrongCounts && typeof saved.wrongCounts === "object") state.wrongCounts = saved.wrongCounts;
    if (saved.lastSentenceIdx && typeof saved.lastSentenceIdx === "object") state.lastSentenceIdx = saved.lastSentenceIdx;
  } catch (_) {}

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          masteredMeaning: state.masteredMeaning,
          masteredCloze: state.masteredCloze,
          reviewedCards: state.reviewedCards,
          wrongCounts: state.wrongCounts,
          lastSentenceIdx: state.lastSentenceIdx
        })
      );
    } catch (_) {}
  }

  // Sound Effects
  let audioCtx = null;
  function isSoundOn() {
    return localStorage.getItem(SOUND_KEY) !== "false";
  }
  function setSoundOn(val) {
    localStorage.setItem(SOUND_KEY, val ? "true" : "false");
  }
  function playTone(type) {
    if (!isSoundOn()) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      if (type === "correct") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.08);
        osc.frequency.setValueAtTime(783.99, now + 0.16);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
        osc.start(now);
        osc.stop(now + 0.38);
      } else if (type === "wrong") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.setValueAtTime(195, now + 0.12);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        osc.start(now);
        osc.stop(now + 0.28);
      } else {
        osc.type = "sine";
        osc.frequency.setValueAtTime(440, now);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
        osc.start(now);
        osc.stop(now + 0.09);
      }
    } catch (_) {}
  }

  // HK Cantonese TTS
  let voices = [];
  let speakSeq = 0;

  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    voices = window.speechSynthesis.getVoices() || [];
  }
  loadVoices();
  if ("speechSynthesis" in window && typeof window.speechSynthesis.addEventListener === "function") {
    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
  }

  function pickCantoneseVoice() {
    if (!voices.length) loadVoices();
    const preferred = ["Sinji", "Tracy", "Danny", "HiuGaai", "HiuMaan", "WanLung"];
    const hkVoices = voices.filter((v) => /zh[-_]HK|yue[-_]HK|cantonese/i.test(`${v.lang} ${v.name}`));
    for (const name of preferred) {
      const found = hkVoices.find((v) => v.name.includes(name));
      if (found) return found;
    }
    return hkVoices[0] || voices.find((v) => /^zh/i.test(v.lang)) || null;
  }

  function clearReadHighlight() {
    document.querySelectorAll(".reading-now").forEach((el) => el.classList.remove("reading-now"));
  }

  function setStopBtnVisible(visible) {
    const btn = document.getElementById("tv-stop-speak-btn");
    if (btn) btn.hidden = !visible;
  }

  function stopSpeaking() {
    speakSeq += 1;
    clearReadHighlight();
    setStopBtnVisible(false);
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  function speakText(text, highlightEl) {
    if (!("speechSynthesis" in window) || !text) return;
    stopSpeaking();
    const seq = speakSeq;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "zh-HK";
    utter.rate = 0.92;
    const voice = pickCantoneseVoice();
    if (voice) utter.voice = voice;

    if (highlightEl) highlightEl.classList.add("reading-now");
    setStopBtnVisible(true);

    utter.onend = () => {
      if (seq !== speakSeq) return;
      if (highlightEl) highlightEl.classList.remove("reading-now");
      setStopBtnVisible(false);
    };
    utter.onerror = () => {
      if (seq !== speakSeq) return;
      if (highlightEl) highlightEl.classList.remove("reading-now");
      setStopBtnVisible(false);
    };
    window.speechSynthesis.speak(utter);
  }

  function createSpeakBtn(text, label, highlightEl) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "speak-chip-btn";
    btn.setAttribute("aria-label", `朗讀：${text}`);
    btn.textContent = label || "🗣️ 讀";
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      speakText(text, highlightEl || null);
    });
    return btn;
  }

  function wrapChoiceRow(mainBtn, textToSpeak) {
    const row = document.createElement("div");
    row.className = "choice-row";
    row.appendChild(mainBtn);
    row.appendChild(createSpeakBtn(textToSpeak, "🗣️ 讀", mainBtn));
    return row;
  }

  function launchConfetti() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layer = document.getElementById("confetti-layer");
    if (!layer) return;
    const icons = ["⭐", "🎉", "✨", "🌟", "📚"];
    for (let i = 0; i < 18; i += 1) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.textContent = icons[i % icons.length];
      piece.style.left = `${Math.random() * 94 + 3}%`;
      piece.style.animationDelay = `${Math.random() * 0.35}s`;
      layer.appendChild(piece);
      setTimeout(() => piece.remove(), 1800);
    }
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getCurrentChapter() {
    return CHAPTERS.find((c) => c.id === state.chapterId) || CHAPTERS[0];
  }

  function getBasePool() {
    let pool =
      state.mode === "challenge" && state.challengeAllChapters
        ? ALL_WORDS
        : getCurrentChapter().words.map((w) => ({
            ...w,
            chapterId: state.chapterId,
            chapterTitle: getCurrentChapter().title
          }));
    if (state.filter !== "all") {
      pool = pool.filter((w) => w.type === state.filter);
    }
    return pool;
  }

  function pickFreshSentence(wordObj, advance) {
    const list = wordObj.sentences || [];
    if (!list.length) return "";
    if (list.length === 1) return list[0];
    const prev = state.lastSentenceIdx[wordObj.id];
    let nextIdx;
    if (advance) {
      const candidates = list.map((_, i) => i).filter((i) => i !== prev);
      nextIdx = candidates[Math.floor(Math.random() * candidates.length)];
      state.lastSentenceIdx[wordObj.id] = nextIdx;
      saveState();
    } else {
      nextIdx = typeof prev === "number" && prev < list.length ? prev : 0;
    }
    return list[nextIdx];
  }

  // Adaptive ordering: words with mistakes or not yet mastered appear first, shuffled within tiers
  function sortAdaptive(words, modeKey) {
    const masteredSet = new Set(
      modeKey === "meaning" ? state.masteredMeaning : state.masteredCloze
    );
    const highPriority = [];
    const unmastered = [];
    const mastered = [];
    words.forEach((w) => {
      const wrongs = state.wrongCounts[w.id] || 0;
      if (wrongs > 0 && !masteredSet.has(w.id)) {
        highPriority.push(w);
      } else if (!masteredSet.has(w.id)) {
        unmastered.push(w);
      } else {
        mastered.push(w);
      }
    });
    return [...shuffleArray(highPriority), ...shuffleArray(unmastered), ...shuffleArray(mastered)];
  }

  function buildDeck() {
    const pool = getBasePool();
    if (state.mode === "cards") {
      state.deck = pool.map((w) => ({
        wordObj: w,
        kind: "cards",
        sentence: pickFreshSentence(w, false),
        solved: false
      }));
      return;
    }

    if (state.mode === "meaning") {
      const ordered = sortAdaptive(pool, "meaning");
      state.deck = ordered.map((w) => ({
        wordObj: w,
        kind: Math.random() < 0.5 ? "word_to_meaning" : "meaning_to_word",
        sentence: pickFreshSentence(w, true),
        solved: false
      }));
      return;
    }

    if (state.mode === "cloze") {
      const ordered = sortAdaptive(pool, "cloze");
      state.deck = ordered.map((w) => ({
        wordObj: w,
        kind: "cloze",
        sentence: pickFreshSentence(w, true),
        solved: false
      }));
      return;
    }

    // "challenge": 10-question mixed round prioritizing tricky/unmastered words
    const prioritized = shuffleArray(pool).sort((a, b) => {
      const scoreA = (state.wrongCounts[a.id] || 0) * 3 + (isWordMasteredAny(a.id) ? 0 : 2);
      const scoreB = (state.wrongCounts[b.id] || 0) * 3 + (isWordMasteredAny(b.id) ? 0 : 2);
      return scoreB - scoreA;
    });
    const picked = shuffleArray(prioritized.slice(0, Math.min(10, prioritized.length)));
    const kinds = ["word_to_meaning", "meaning_to_word", "cloze"];
    state.deck = picked.map((w, i) => ({
      wordObj: w,
      kind: kinds[(i + Math.floor(Math.random() * 3)) % kinds.length],
      sentence: pickFreshSentence(w, true),
      solved: false
    }));
  }

  function isWordMasteredAny(wordId) {
    return state.masteredMeaning.includes(wordId) || state.masteredCloze.includes(wordId);
  }

  function isDoneInCurrentMode(item) {
    const id = item.wordObj.id;
    if (state.mode === "cards") return state.reviewedCards.includes(id);
    if (state.mode === "meaning") return state.masteredMeaning.includes(id);
    if (state.mode === "cloze") return state.masteredCloze.includes(id);
    return item.solved;
  }

  function updateStats() {
    const uniqueQuizMastered = ALL_WORDS.filter((w) => isWordMasteredAny(w.id)).length;
    document.getElementById("tv-mastered-count").textContent = String(uniqueQuizMastered);
    document.getElementById("tv-mastered-bar").style.width = `${Math.round((uniqueQuizMastered / ALL_WORDS.length) * 100)}%`;
    document.getElementById("tv-streak").textContent = String(state.streak);

    const ch = getCurrentChapter();
    const mCount = ch.words.filter((w) => state.masteredMeaning.includes(w.id)).length;
    const cCount = ch.words.filter((w) => state.masteredCloze.includes(w.id)).length;
    document.getElementById("count-meaning").textContent = `${mCount}/${ch.words.length}`;
    document.getElementById("count-cloze").textContent = `${cCount}/${ch.words.length}`;

    renderChapterNav();
  }

  function renderChapterNav() {
    const nav = document.getElementById("tv-chapter-nav");
    nav.innerHTML = "";
    CHAPTERS.forEach((ch) => {
      const done = ch.words.filter((w) => isWordMasteredAny(w.id)).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `chapter-tab${ch.id === state.chapterId ? " active" : ""}`;
      btn.setAttribute("aria-pressed", String(ch.id === state.chapterId));
      btn.innerHTML = `<span>${ch.shortTitle}</span><span class="chapter-count">${done}/${ch.words.length}</span>`;
      btn.addEventListener("click", () => {
        playTone("tap");
        state.chapterId = ch.id;
        state.index = 0;
        buildDeck();
        renderAll();
      });
      nav.appendChild(btn);
    });
  }

  function renderLevelStrip() {
    const strip = document.getElementById("tv-level-strip");
    strip.innerHTML = "";
    state.deck.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const done = isDoneInCurrentMode(item);
      btn.className = `level-dot${idx === state.index ? " active" : ""}${done ? " mastered" : ""}`;
      btn.textContent = state.mode === "challenge" ? `第${idx + 1}題` : `${idx + 1}. ${item.wordObj.word}`;
      btn.title = `${item.wordObj.word}（${item.wordObj.type === "read" ? "認讀" : "書寫與運用"}）`;
      btn.addEventListener("click", () => {
        playTone("tap");
        state.index = idx;
        renderStage();
      });
      strip.appendChild(btn);
    });
  }

  function showFeedback(ok, msg) {
    const box = document.getElementById("tv-feedback");
    box.hidden = false;
    box.className = `feedback-box ${ok ? "ok" : "err"}`;
    box.textContent = msg;
  }

  function hideFeedback() {
    const box = document.getElementById("tv-feedback");
    box.hidden = true;
    box.textContent = "";
  }

  function recordMistake(wordId) {
    state.wrongCounts[wordId] = (state.wrongCounts[wordId] || 0) + 1;
    state.streak = 0;
    saveState();
    updateStats();
  }

  function markMastered(item, modeKey) {
    const wordId = item.wordObj.id;
    item.solved = true;
    const arr =
      modeKey === "cards"
        ? state.reviewedCards
        : modeKey === "meaning"
        ? state.masteredMeaning
        : state.masteredCloze;
    const isNew = !arr.includes(wordId);
    if (isNew) {
      arr.push(wordId);
      if (modeKey !== "cards") {
        state.streak += 1;
        launchConfetti();
        if (typeof gtag === "function") {
          gtag("event", "vocab_mastered", {
            chapter_id: item.wordObj.chapterId || state.chapterId,
            word_id: wordId,
            mode: modeKey
          });
        }
      }
    } else if (modeKey !== "cards") {
      state.streak += 1;
      launchConfetti();
    }
    if (modeKey !== "cards" && state.wrongCounts[wordId] > 0) {
      state.wrongCounts[wordId] = Math.max(0, state.wrongCounts[wordId] - 1);
    }
    saveState();
    updateStats();
    renderLevelStrip();
  }

  function getCurrentSpeakText(item) {
    if (!item) return "";
    const w = item.wordObj;
    if (item.kind === "cards") {
      return `${w.word}。${w.meaning}。例句：${item.sentence.replace("____", w.word)}`;
    }
    if (item.kind === "word_to_meaning") {
      return `請選出「${w.word}」的正確解釋。`;
    }
    if (item.kind === "meaning_to_word") {
      return `以下哪個生詞的意思是：${w.meaning}`;
    }
    return item.sentence.replace("____", "什麼");
  }

  function getDistractorPool(wordObj) {
    if (state.mode === "challenge" && state.challengeAllChapters) {
      return ALL_WORDS.filter((x) => x.id !== wordObj.id);
    }
    const ch = CHAPTERS.find((c) => c.id === wordObj.chapterId) || getCurrentChapter();
    return ch.words.filter((x) => x.id !== wordObj.id);
  }

  function renderStage() {
    stopSpeaking();
    hideFeedback();

    const modeMeta = MODES[state.mode];
    document.getElementById("tv-mode-heading").textContent = modeMeta.heading;
    document.getElementById("tv-mode-desc").textContent = modeMeta.desc;

    // Show/hide dynamic controls
    const scopeBtn = document.getElementById("tv-scope-btn");
    const rerollBtn = document.getElementById("tv-reroll-btn");
    scopeBtn.hidden = state.mode !== "challenge";
    rerollBtn.hidden = state.mode === "cards";

    if (!state.deck.length) buildDeck();
    if (state.index >= state.deck.length) state.index = 0;

    const item = state.deck[state.index];
    const wordObj = item.wordObj;

    renderLevelStrip();

    document.getElementById("tv-chapter-tag").textContent = wordObj.chapterTitle || getCurrentChapter().title;
    const typeTag = document.getElementById("tv-type-tag");
    typeTag.textContent = wordObj.type === "read" ? "👁️ 認讀" : "✍️ 書寫與運用";
    typeTag.className = `vocab-type-tag ${wordObj.type === "read" ? "is-read" : "is-write"}`;
    document.getElementById("tv-num").textContent = `#${state.index + 1} / ${state.deck.length}`;

    const done = isDoneInCurrentMode(item);
    const statusEl = document.getElementById("tv-status");
    statusEl.textContent = done ? (state.mode === "cards" ? "✅ 已溫習" : "⭐ 已過關") : "待挑戰";
    statusEl.className = `status-badge${done ? " mastered" : ""}`;

    const stage = document.getElementById("tv-stage");
    stage.innerHTML = "";

    if (item.kind === "cards") {
      const card = document.createElement("div");
      card.className = "vocab-flashcard";

      const wordRow = document.createElement("div");
      wordRow.className = "vocab-word-row";
      const wordMain = document.createElement("div");
      wordMain.className = "vocab-word-main";
      const wordBig = document.createElement("span");
      wordBig.className = "vocab-word-big";
      wordBig.textContent = wordObj.word;
      const pinyin = document.createElement("span");
      pinyin.className = "vocab-pinyin";
      pinyin.textContent = wordObj.pinyin;
      wordMain.appendChild(wordBig);
      wordMain.appendChild(pinyin);
      wordRow.appendChild(wordMain);
      wordRow.appendChild(createSpeakBtn(wordObj.word, "🗣️ 讀生詞", wordBig));
      card.appendChild(wordRow);

      if (wordObj.en) {
        const enBadge = document.createElement("div");
        enBadge.className = "vocab-en-badge";
        enBadge.textContent = `🇬🇧 English: ${wordObj.en}`;
        card.appendChild(enBadge);
      }

      const mBox = document.createElement("div");
      mBox.className = "vocab-detail-box";
      const mHead = document.createElement("div");
      mHead.className = "inline-read-head";
      const mLabel = document.createElement("span");
      mLabel.className = "vocab-detail-label";
      mLabel.textContent = "💡 詞義解釋";
      mHead.appendChild(mLabel);
      mHead.appendChild(createSpeakBtn(wordObj.meaning, "🗣️ 讀解釋", mBox));
      const mText = document.createElement("div");
      mText.textContent = wordObj.meaning;
      mBox.appendChild(mHead);
      mBox.appendChild(mText);
      card.appendChild(mBox);

      const sBox = document.createElement("div");
      sBox.className = "vocab-detail-box";
      const sHead = document.createElement("div");
      sHead.className = "inline-read-head";
      const sLabel = document.createElement("span");
      sLabel.className = "vocab-detail-label";
      sLabel.textContent = "📝 語境例句";
      const sActions = document.createElement("div");
      sActions.style.display = "flex";
      sActions.style.gap = "0.4rem";
      if ((wordObj.sentences || []).length > 1) {
        const swapBtn = document.createElement("button");
        swapBtn.type = "button";
        swapBtn.className = "speak-chip-btn";
        swapBtn.textContent = "🔄 換例句";
        swapBtn.addEventListener("click", () => {
          playTone("tap");
          item.sentence = pickFreshSentence(wordObj, true);
          renderStage();
        });
        sActions.appendChild(swapBtn);
      }
      const fullSentence = item.sentence.replace("____", wordObj.word);
      sActions.appendChild(createSpeakBtn(fullSentence, "🗣️ 讀例句", sBox));
      sHead.appendChild(sLabel);
      sHead.appendChild(sActions);
      const sText = document.createElement("div");
      const parts = item.sentence.split("____");
      sText.append(parts[0]);
      const strong = document.createElement("strong");
      strong.style.color = "#c2410c";
      strong.textContent = wordObj.word;
      sText.append(strong, parts[1] || "");
      sBox.appendChild(sHead);
      sBox.appendChild(sText);
      card.appendChild(sBox);

      const actions = document.createElement("div");
      actions.className = "card-master-actions";
      const reviewBtn = document.createElement("button");
      reviewBtn.type = "button";
      reviewBtn.className = done ? "secondary-btn" : "primary-btn";
      reviewBtn.textContent = done ? "✅ 已記熟這個詞！" : "✅ 我記熟了！";
      reviewBtn.addEventListener("click", () => {
        playTone("correct");
        markMastered(item, "cards");
        statusEl.textContent = "✅ 已溫習";
        statusEl.className = "status-badge mastered";
        reviewBtn.className = "secondary-btn";
        reviewBtn.textContent = "✅ 已記熟這個詞！";
        showFeedback(true, `👍 好叻！已經記下「${wordObj.word}」，可以按「下一個」繼續！`);
      });
      actions.appendChild(reviewBtn);
      card.appendChild(actions);

      stage.appendChild(card);
    } else if (item.kind === "word_to_meaning") {
      let solved = false;
      const promptBox = document.createElement("div");
      promptBox.className = "prompt-box";
      const pHead = document.createElement("div");
      pHead.className = "inline-read-head";
      const pLabel = document.createElement("p");
      pLabel.className = "passage-title";
      pLabel.innerHTML = `<span class="quiz-direction-badge">看詞選義</span> 選出這個生詞的正確解釋：`;
      pHead.appendChild(pLabel);
      pHead.appendChild(createSpeakBtn(wordObj.word, "🗣️ 讀生詞", promptBox));
      promptBox.appendChild(pHead);

      const pWord = document.createElement("div");
      pWord.className = "prompt-word";
      pWord.textContent = `${wordObj.word}（${wordObj.pinyin}）`;
      promptBox.appendChild(pWord);
      stage.appendChild(promptBox);

      const distractors = shuffleArray(getDistractorPool(wordObj)).slice(0, 3);
      const options = shuffleArray([
        { text: wordObj.meaning, isCorrect: true },
        ...distractors.map((d) => ({ text: d.meaning, isCorrect: false }))
      ]);

      const grid = document.createElement("div");
      grid.className = "options-grid";
      options.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.textContent = opt.text;
        btn.addEventListener("click", () => {
          if (solved) return;
          if (opt.isCorrect) {
            solved = true;
            playTone("correct");
            btn.classList.add("is-correct");
            markMastered(item, "meaning");
            statusEl.textContent = "⭐ 已過關";
            statusEl.className = "status-badge mastered";
            showFeedback(true, `🎉 答啱啦！「${wordObj.word}」（${wordObj.en}）的意思就是「${wordObj.meaning}」`);
          } else {
            recordMistake(wordObj.id);
            playTone("wrong");
            btn.classList.add("is-wrong");
            showFeedback(false, `💡 唔係呢個意思喔！提示：${item.sentence.replace("____", wordObj.word)}`);
          }
        });
        grid.appendChild(wrapChoiceRow(btn, opt.text));
      });
      stage.appendChild(grid);
    } else if (item.kind === "meaning_to_word") {
      let solved = false;
      const promptBox = document.createElement("div");
      promptBox.className = "prompt-box";
      const pHead = document.createElement("div");
      pHead.className = "inline-read-head";
      const pLabel = document.createElement("p");
      pLabel.className = "passage-title";
      pLabel.innerHTML = `<span class="quiz-direction-badge">看義選詞</span> 以下哪個生詞符合這個解釋？`;
      pHead.appendChild(pLabel);
      pHead.appendChild(createSpeakBtn(wordObj.meaning, "🗣️ 讀解釋", promptBox));
      promptBox.appendChild(pHead);

      const pMeaning = document.createElement("div");
      pMeaning.className = "prompt-meaning";
      pMeaning.textContent = wordObj.meaning;
      promptBox.appendChild(pMeaning);
      stage.appendChild(promptBox);

      const distractors = shuffleArray(getDistractorPool(wordObj)).slice(0, 3);
      const options = shuffleArray([
        { word: wordObj.word, isCorrect: true },
        ...distractors.map((d) => ({ word: d.word, isCorrect: false }))
      ]);

      const grid = document.createElement("div");
      grid.className = "options-grid";
      options.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.textContent = opt.word;
        btn.addEventListener("click", () => {
          if (solved) return;
          if (opt.isCorrect) {
            solved = true;
            playTone("correct");
            btn.classList.add("is-correct");
            markMastered(item, "meaning");
            statusEl.textContent = "⭐ 已過關";
            statusEl.className = "status-badge mastered";
            showFeedback(true, `🎉 好眼力！「${wordObj.word}」（${wordObj.en}）例句：${item.sentence.replace("____", wordObj.word)}`);
          } else {
            recordMistake(wordObj.id);
            playTone("wrong");
            btn.classList.add("is-wrong");
            showFeedback(false, `💡 唔係「${opt.word}」喔，再細心睇下解釋！`);
          }
        });
        grid.appendChild(wrapChoiceRow(btn, opt.word));
      });
      stage.appendChild(grid);
    } else if (item.kind === "cloze") {
      let solved = false;
      const clozeBox = document.createElement("div");
      clozeBox.className = "cloze-sentence-box";
      const cHead = document.createElement("div");
      cHead.className = "inline-read-head";
      const cLabel = document.createElement("span");
      cLabel.className = "vocab-detail-label";
      cLabel.innerHTML = `<span class="quiz-direction-badge">句子填空</span> 請選出最適合填入橫線的生詞：`;
      cHead.appendChild(cLabel);
      cHead.appendChild(createSpeakBtn(item.sentence.replace("____", "什麼"), "🗣️ 讀句子", clozeBox));
      clozeBox.appendChild(cHead);

      const sBody = document.createElement("div");
      const parts = item.sentence.split("____");
      const blankSpan = document.createElement("span");
      blankSpan.className = "cloze-blank";
      blankSpan.textContent = "　　";
      sBody.append(parts[0], blankSpan, parts[1] || "");
      clozeBox.appendChild(sBody);
      stage.appendChild(clozeBox);

      const distractors = shuffleArray(getDistractorPool(wordObj)).slice(0, 3);
      const options = shuffleArray([
        { word: wordObj.word, isCorrect: true },
        ...distractors.map((d) => ({ word: d.word, isCorrect: false }))
      ]);

      const grid = document.createElement("div");
      grid.className = "options-grid";
      options.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.textContent = opt.word;
        btn.addEventListener("click", () => {
          if (solved) return;
          if (opt.isCorrect) {
            solved = true;
            playTone("correct");
            btn.classList.add("is-correct");
            blankSpan.textContent = wordObj.word;
            blankSpan.classList.add("filled");
            markMastered(item, "cloze");
            statusEl.textContent = "⭐ 已過關";
            statusEl.className = "status-badge mastered";
            showFeedback(true, `🎉 完美配合！「${wordObj.word}」（${wordObj.en}）意思是：${wordObj.meaning}`);
          } else {
            recordMistake(wordObj.id);
            playTone("wrong");
            btn.classList.add("is-wrong");
            showFeedback(false, `💡 再諗諗！「${wordObj.meaning}」應該用邊個詞？`);
          }
        });
        grid.appendChild(wrapChoiceRow(btn, opt.word));
      });
      stage.appendChild(grid);
    }

    if (state.autoRead) {
      speakText(getCurrentSpeakText(item));
    }
  }

  function renderAll() {
    updateStats();
    renderStage();
  }

  // Wire controls
  document.querySelectorAll(".mode-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      playTone("tap");
      state.mode = tab.dataset.mode;
      state.index = 0;
      document.querySelectorAll(".mode-tab").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-pressed", String(active));
      });
      buildDeck();
      renderStage();
    });
  });

  document.querySelectorAll(".filter-chip[data-filter]").forEach((chip) => {
    chip.addEventListener("click", () => {
      playTone("tap");
      state.filter = chip.dataset.filter;
      state.index = 0;
      document.querySelectorAll(".filter-chip[data-filter]").forEach((c) => {
        const active = c === chip;
        c.classList.toggle("active", active);
        c.setAttribute("aria-pressed", String(active));
      });
      buildDeck();
      renderStage();
    });
  });

  document.getElementById("tv-scope-btn").addEventListener("click", (e) => {
    playTone("tap");
    state.challengeAllChapters = !state.challengeAllChapters;
    e.currentTarget.classList.toggle("active", state.challengeAllChapters);
    e.currentTarget.setAttribute("aria-pressed", String(state.challengeAllChapters));
    e.currentTarget.textContent = state.challengeAllChapters
      ? "🌐 範圍：五課 86 詞大混戰（點按只限本課）"
      : "🌐 範圍：只限本課（點按切換五課混戰）";
    state.index = 0;
    buildDeck();
    renderStage();
  });

  document.getElementById("tv-reroll-btn").addEventListener("click", () => {
    playTone("tap");
    state.index = 0;
    buildDeck();
    renderStage();
  });

  const soundBtn = document.getElementById("tv-sound-toggle");
  const soundIcon = document.getElementById("tv-sound-icon");
  const soundLabel = soundBtn.querySelector(".btn-label");
  function syncSoundBtn() {
    const on = isSoundOn();
    soundBtn.setAttribute("aria-pressed", String(on));
    soundIcon.textContent = on ? "🔊" : "🔇";
    soundLabel.textContent = on ? "音效開" : "音效關";
  }
  syncSoundBtn();
  soundBtn.addEventListener("click", () => {
    setSoundOn(!isSoundOn());
    syncSoundBtn();
    if (isSoundOn()) playTone("tap");
  });

  document.getElementById("tv-auto-read-btn").addEventListener("click", (e) => {
    state.autoRead = !state.autoRead;
    e.currentTarget.setAttribute("aria-pressed", String(state.autoRead));
    e.currentTarget.textContent = state.autoRead ? "🎧 自動粵語伴讀：開" : "🎧 自動粵語伴讀：關";
    if (state.autoRead) {
      speakText(getCurrentSpeakText(state.deck[state.index]));
    } else {
      stopSpeaking();
    }
  });

  document.getElementById("tv-speak-btn").addEventListener("click", () => {
    speakText(getCurrentSpeakText(state.deck[state.index]));
  });

  document.getElementById("tv-stop-speak-btn").addEventListener("click", stopSpeaking);

  document.getElementById("tv-prev-btn").addEventListener("click", () => {
    if (state.index > 0) {
      playTone("tap");
      state.index -= 1;
      renderStage();
    }
  });

  document.getElementById("tv-next-btn").addEventListener("click", () => {
    playTone("tap");
    if (state.index < state.deck.length - 1) {
      state.index += 1;
      renderStage();
    } else if (state.mode === "challenge") {
      state.index = 0;
      buildDeck();
      renderStage();
      showFeedback(true, "🎉 完成一輪 10 題大挑戰！已為你換上一組全新題目！");
    } else {
      const chIdx = CHAPTERS.findIndex((c) => c.id === state.chapterId);
      const nextCh = CHAPTERS[(chIdx + 1) % CHAPTERS.length];
      state.chapterId = nextCh.id;
      state.index = 0;
      buildDeck();
      renderAll();
    }
  });

  document.getElementById("tv-next-todo-btn").addEventListener("click", () => {
    const idx = state.deck.findIndex((item) => !isDoneInCurrentMode(item));
    if (idx !== -1) {
      playTone("tap");
      state.index = idx;
      renderStage();
    } else {
      showFeedback(true, "🏆 這一組生詞都已經過關啦！可以按「🔄 換一組新題目」再挑戰！");
    }
  });

  buildDeck();
  renderAll();
})();
