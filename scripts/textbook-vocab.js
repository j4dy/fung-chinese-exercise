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
    },
    icon: {
      heading: "🖼️ 第五關：圖示大配對",
      desc: "睇下生詞意思，選出最能代表呢個詞語嘅圖示！"
    },
    dragmatch: {
      heading: "🧲 第六關：圖詞拖放配對（全課總複習）",
      desc: "從全部 6 課（105 詞）隨機抽選 5 個生詞，拖放到對應的圖示格仔（亦可以點選放入）！"
    }
  };

  // Extracted directly from 《我愛學語文（澳門版）》小六上 5 個課文章節底欄
  // Each word has 2-3 varied sentences so replays test true comprehension rather than memorization.
  const CHAPTERS = [
    {
      id: "ch1",
      shortTitle: "第1課 諾貝爾",
      title: "第1課《諾貝爾——炸藥之父》",
      words: [
        {
          id: "c1_1", word: "炸藥", icon: "💣", pinyin: "zaa3 joek6", mandarinPinyin: "zhà yào", type: "read", en: "explosives / dynamite",
          meaning: "受撞擊或點火後會劇烈爆炸的物質，常用於開山築路或採礦。",
          sentences: [
            "諾貝爾成功研製出可以安全運送的固態____。",
            "建築工人開鑿山路時，有時需要使用____來炸開巨石。"
          ],
          wrongUsage: { sentence: "媽媽把新鮮的____切好放進湯鍋裏，準備煮晚餐。", reason: "「炸藥」是會爆炸的危險物品，不能用來煮湯。" }
        },
        {
          id: "c1_2", word: "刨", icon: "⛏️", pinyin: "paau4", mandarinPinyin: "páo", type: "read", en: "to dig / chip away (with a pickaxe)",
          meaning: "用十字鎬等工具一下一下地挖掘、削去。",
          sentences: [
            "過去工人要用十字鎬一下一下地____着堅硬的石塊。",
            "農夫拿起鋤頭，用力在田地上____出幾條淺溝。"
          ],
          wrongUsage: { sentence: "他拿起鉛筆，在白紙上輕輕____了一幅美麗的風景畫。", reason: "「刨」是用工具挖掘或削去，畫畫應該用「畫」或「描」。" }
        },
        {
          id: "c1_3", word: "爆炸", icon: "💥", pinyin: "baau3 zaa3", mandarinPinyin: "bào zhà", type: "read", en: "explosion / to explode",
          meaning: "物體體積急劇膨脹並發出巨響和巨大衝擊力。",
          sentences: [
            "液態硝化甘油在運送途中極容易發生____。",
            "氣球吹得太脹了，突然「砰」一聲____開來。"
          ],
          wrongUsage: { sentence: "小花在花園裏安靜地____開了，散發出淡淡的清香。", reason: "花朵開放應該用「綻放」，「爆炸」指劇烈爆開。" }
        },
        {
          id: "c1_4", word: "瀰漫", icon: "🌫️", pinyin: "mei4 maan6", mandarinPinyin: "mí màn", type: "read", en: "to fill the air / permeate (smoke, scent)",
          meaning: "煙霧、氣味或塵埃等充滿、布滿空間。",
          sentences: [
            "實驗室發生意外後，空氣中____着濃烈的煙味。",
            "清晨的山谷裏____着一層薄薄的白霧，十分迷人。"
          ],
          wrongUsage: { sentence: "小明把書包____在課室的桌子上，然後出去排隊。", reason: "「瀰漫」用於煙霧或氣味充滿空間，不能用來指放書包。" }
        },
        {
          id: "c1_5", word: "扭曲", icon: "🌀", pinyin: "nau2 kuk1", mandarinPinyin: "niǔ qū", type: "read", en: "to twist / distort",
          meaning: "使物體變形，或歪曲事實與原意。",
          sentences: [
            "強大的衝擊力把鐵門都____得變了形。",
            "我們報道新聞時要實事求是，不可____事實。"
          ],
          wrongUsage: { sentence: "老師稱讚他寫字工整，每一筆都十分____。", reason: "「扭曲」是指變形或歪曲，不能用來形容字寫得工整。" }
        },
        {
          id: "c1_6", word: "遺囑", icon: "📜", pinyin: "wai4 zuk1", mandarinPinyin: "yí zhǔ", type: "read", en: "will / testament",
          meaning: "人在生前寫下、交代死後財產或事務安排的書面文件。",
          sentences: [
            "諾貝爾在____中表示要將財產設立獎項，獎勵有貢獻的人。",
            "那位老先生在生前立下____，把藏書全部捐給公共圖書館。"
          ],
          wrongUsage: { sentence: "我們每天早上都要寫一份____交給班主任批改作業。", reason: "「遺囑」是人交代身後事的文件，交給老師的應該是「功課」或「日記」。" }
        },
        {
          id: "c1_7", word: "留神", icon: "👀", pinyin: "lau4 san4", mandarinPinyin: "liú shén", type: "write", en: "to pay close attention / be careful",
          meaning: "小心注意，不敢大意。",
          sentences: [
            "做化學實驗時必須十分____，稍一不慎就會發生危險。",
            "過馬路時要____左右車輛，確保安全才可橫過。"
          ],
          wrongUsage: { sentence: "他在考試時完全不____題目要求，結果全部答對拿滿分。", reason: "不「留神」容易出錯，拿滿分應該是「十分留神」才對。" }
        },
        {
          id: "c1_8", word: "置身", icon: "🧍", pinyin: "zi3 san1", mandarinPinyin: "zhì shēn", type: "write", en: "to place oneself in (a situation)",
          meaning: "把自己放在某個環境或處境之中。",
          sentences: [
            "科學家明知____於危險之中，依然堅持繼續研究。",
            "走進森林公園，聽着鳥叫蟲鳴，彷彿____於大自然懷抱。"
          ],
          wrongUsage: { sentence: "媽媽把洗好的蘋果____在雪櫃裏冰鎮。", reason: "「置身」是指人把自己放在某個環境中，放蘋果應用「放」或「擺」。" }
        },
        {
          id: "c1_9", word: "威脅", icon: "⚠️", pinyin: "wai1 hip3", mandarinPinyin: "wēi xié", type: "write", en: "threat / to threaten",
          meaning: "使人感到危險或受到逼迫。",
          sentences: [
            "不穩定的液態炸藥隨時會帶來死亡的____。",
            "過度砍伐樹木，會對野生動物的生存造成嚴重____。"
          ],
          wrongUsage: { sentence: "同學們互相幫助、有說有笑，彼此之間充滿了____。", reason: "「威脅」是使人感到危險或逼迫，友愛氣氛應用「溫暖」或「友誼」。" }
        },
        {
          id: "c1_10", word: "研製", icon: "🧪", pinyin: "jin4 zai3", mandarinPinyin: "yán zhì", type: "write", en: "to research and manufacture / develop",
          meaning: "經過研究並製造出新的物品或技術。",
          sentences: [
            "諾貝爾的父親曾經參與____魚雷等軍事發明。",
            "醫學團隊花了好幾年時間，終於成功____出新疫苗。"
          ],
          wrongUsage: { sentence: "弟弟在公園裏____了一棵大樹，爬到樹枝上玩耍。", reason: "「研製」是研究並製造新物品，不能用來指爬樹。" }
        },
        {
          id: "c1_11", word: "醉心", icon: "🤩", pinyin: "zeoi3 sam1", mandarinPinyin: "zuì xīn", type: "write", en: "to be absorbed in / passionate about",
          meaning: "全神貫注、深深喜愛並投入某項事物。",
          sentences: [
            "諾貝爾從少年時期就____於科學發明和創造。",
            "哥哥從小就____於天文學，每晚都喜歡用望遠鏡看星星。"
          ],
          wrongUsage: { sentence: "他十分____這個壞消息，聽完後傷心得哭了起來。", reason: "「醉心」指深深喜愛並投入其中，聽到壞消息應用「傷心」或「難過」。" }
        },
        {
          id: "c1_12", word: "依賴", icon: "🤝", pinyin: "ji1 laai6", mandarinPinyin: "yī lài", type: "write", en: "to rely on / depend on",
          meaning: "倚靠別人或某種工具，不能獨立完成。",
          sentences: [
            "以前採礦工程只能____工人用人手慢慢開鑿。",
            "我們應該學會自己收拾書包，不要凡事都____父母。"
          ],
          wrongUsage: { sentence: "他事事都自己動手完成，從不求助別人，真是太____父母了。", reason: "自己完成事情是「獨立」，不是「依賴」。" }
        },
        {
          id: "c1_13", word: "汗流浹背", icon: "💦", pinyin: "hon6 lau4 zip3 bui3", mandarinPinyin: "hàn liú jiā bèi", type: "write", en: "drenched in sweat",
          meaning: "汗水濕透了背脊，形容非常辛苦或炎熱。",
          sentences: [
            "工人在烈日下不停鑿石，個個累得____。",
            "弟弟在操場上跑了幾圈後，熱得____，連忙喝水休息。"
          ],
          wrongUsage: { sentence: "冬天站在雪地裏吹冷風，他冷得____，不停發抖。", reason: "「汗流浹背」形容熱或辛苦得出汗，寒冷應用「瑟瑟發抖」。" }
        },
        {
          id: "c1_14", word: "震盪", icon: "📳", pinyin: "zan3 dong6", mandarinPinyin: "zhèn dàng", type: "write", en: "vibration / shockwave",
          meaning: "劇烈地搖動、震動。",
          sentences: [
            "猛烈的____把實驗室附近的玻璃窗都震碎了。",
            "火車高速駛過時，月台地面傳來一陣輕微的____。"
          ],
          wrongUsage: { sentence: "小貓安靜地睡在沙發上，呼吸均勻，發出一陣強烈的____。", reason: "「震盪」是劇烈搖動，小貓安靜睡覺不會產生震盪。" }
        },
        {
          id: "c1_15", word: "屢次", icon: "🔁", pinyin: "leoi5 ci3", mandarinPinyin: "lǚ cì", type: "write", en: "repeatedly / time and again",
          meaning: "一次又一次，多次。",
          sentences: [
            "雖然經歷了____失敗，但諾貝爾從沒有動搖決心。",
            "班長____提醒大家要保持課室安靜，同學們終於配合。"
          ],
          wrongUsage: { sentence: "他只去過澳門一次，便說自己____到訪這座城市。", reason: "「屢次」指一次又一次、多次，只去一次不能用「屢次」。" }
        },
        {
          id: "c1_16", word: "百折不撓", icon: "🧗", pinyin: "baak3 zit3 bat1 naau4", mandarinPinyin: "bǎi zhé bù náo", type: "write", en: "indomitable / never giving up despite setbacks",
          meaning: "意志堅強，無論遇到多少挫折都不屈服。",
          sentences: [
            "憑着____的精神，他終於解決了安全炸藥的難題。",
            "運動員受傷後沒有放棄，以____的毅力重返賽場。"
          ],
          wrongUsage: { sentence: "他一遇到小困難就立刻哭着放棄，真是____的精神。", reason: "遇困難就放棄是「半途而廢」，「百折不撓」指絕不屈服。" }
        },
        {
          id: "c1_17", word: "頒發", icon: "🏆", pinyin: "baan1 faat3", mandarinPinyin: "bān fā", type: "write", en: "to award / issue (a prize or certificate)",
          meaning: "公開發給或授予獎項、證書。",
          sentences: [
            "每年大會都會向傑出的科學家和作家____諾貝爾獎。",
            "校長在結業禮上為表現優異的同學____獎狀。"
          ],
          wrongUsage: { sentence: "小明把自己的舊玩具____給垃圾桶，因為已經壞掉了。", reason: "「頒發」是指公開授予獎項或榮譽，丟玩具應用「丟棄」。" }
        },
        {
          id: "c1_18", word: "獎勵", icon: "🎖️", pinyin: "zoeng2 lai6", mandarinPinyin: "jiǎng lì", type: "write", en: "reward / to reward",
          meaning: "給予榮譽或財物來鼓勵表現優秀的人。",
          sentences: [
            "設立獎項的目的是____對人類有重大貢獻的人。",
            "老師送給每位完成閱讀計劃的同學一枚書籤作為____。"
          ],
          wrongUsage: { sentence: "因為他經常遲到，老師決定罰他留堂作為____。", reason: "「獎勵」是鼓勵優秀表現，罰留堂是「懲罰」而非獎勵。" }
        }
      ]
    },
    {
      id: "ch2",
      shortTitle: "第4課 捐誠",
      title: "第4課《捐誠》",
      words: [
        {
          id: "c2_1", word: "募捐", icon: "🫶", pinyin: "mou6 gyun1", mandarinPinyin: "mù juān", type: "read", en: "to raise funds / solicit donations",
          meaning: "為公益或幫助有需要的人而向大家籌集捐款。",
          sentences: [
            "兩個小男孩在街上為患小兒麻痹的夥伴____。",
            "學校每年都會舉辦賣旗____活動，幫助社區裏的長者。"
          ],
          wrongUsage: { sentence: "小偷趁大家不注意時，在街上偷偷____別人的銀包。", reason: "「募捐」是為公益籌集善款，偷東西是「偷竊」。" }
        },
        {
          id: "c2_2", word: "忘懷", icon: "💭", pinyin: "mong4 waai4", mandarinPinyin: "wàng huái", type: "read", en: "to forget (often 難以忘懷: unforgettable)",
          meaning: "忘記、不再放在心上（常作「難以忘懷」）。",
          sentences: [
            "我在加拿大讀書時遇到的一件小事，至今令我難以____。",
            "那次跟全班同學一起去露營的快樂時光，真令人難以____。"
          ],
          wrongUsage: { sentence: "這道數學題太簡單了，我做了三分鐘就已經____了。", reason: "「忘懷」是指忘記、不再放在心上，做完題目應用「完成」。" }
        },
        {
          id: "c2_3", word: "麻痹", icon: "🦵", pinyin: "maa4 bei3", mandarinPinyin: "má bì", type: "read", en: "paralysis / numb (小兒麻痹: polio)",
          meaning: "身體部分失去知覺或活動能力；也指思想放鬆警惕。",
          sentences: [
            "那頂紙帽上寫着「為幫助患小兒____的夥伴募捐」。",
            "長時間保持同一個坐姿，我的雙腳開始感到有點____。"
          ],
          wrongUsage: { sentence: "這部電腦運作得非常流暢，速度一點也沒有____。", reason: "「麻痹」指身體失去知覺或思想鬆懈，電腦速度應說「變慢」或「卡頓」。" }
        },
        {
          id: "c2_4", word: "窘態", icon: "😳", pinyin: "kwan3 taai3", mandarinPinyin: "jiǒng tài", type: "read", en: "embarrassed / awkward look",
          meaning: "十分尷尬、手足無措、不好意思的樣子。",
          sentences: [
            "男孩的親切問候，把我從剛才的____中解脫出來。",
            "他上台演講時突然忘記台詞，臉紅耳赤的____引來大家善意的微笑。"
          ],
          wrongUsage: { sentence: "他在台上表現得從容大方，贏得全場掌聲，露出了____。", reason: "「窘態」指尷尬、手足無措的樣子，從容大方不會露出窘態。" }
        },
        {
          id: "c2_5", word: "解脫", icon: "🕊️", pinyin: "gaai2 tyut3", mandarinPinyin: "jiě tuō", type: "read", en: "to free oneself from / be relieved",
          meaning: "從困擾、尷尬或束縛中擺脫出來。",
          sentences: [
            "大家聊起天來，讓初到異鄉的我從緊張中____出來。",
            "完成所有考試後，同學們都感到如釋重負，終於從壓力中____了。"
          ],
          wrongUsage: { sentence: "媽媽把鞋帶緊緊____起來，免得跑步時鬆開。", reason: "「解脫」指從困擾或束縛中擺脫出來，綁鞋帶應用「繫緊」。" }
        },
        {
          id: "c2_6", word: "徽章", icon: "📛", pinyin: "fai1 zoeng1", mandarinPinyin: "huī zhāng", type: "read", en: "badge / emblem",
          meaning: "佩帶在胸前、表示身分或紀念意義的小標誌。",
          sentences: [
            "捐款後，義工為每位市民扣上一枚紀念____。",
            "每個童軍制服上都縫着代表不同技能的____。"
          ],
          wrongUsage: { sentence: "爸爸今天買了一個香甜多汁的____回家當飯後水果。", reason: "「徽章」是佩帶在胸前的小標誌，不能拿來吃。" }
        },
        {
          id: "c2_7", word: "井然", icon: "📏", pinyin: "zing2 jin4", mandarinPinyin: "jǐng rán", type: "read", en: "orderly / neat (秩序井然: in good order)",
          meaning: "整齊有條理的樣子（常作「秩序井然」）。",
          sentences: [
            "前來捐款的人雖然很多，但現場秩序____。",
            "圖書館的書架上擺滿了圖書，分類清晰，排列得____有序。"
          ],
          wrongUsage: { sentence: "房間裏書本和玩具丟得滿地都是，看起來十分____。", reason: "「井然」指整齊有條理，亂七八糟應用「雜亂」。" }
        },
        {
          id: "c2_8", word: "犧牲", icon: "🕯️", pinyin: "hei1 sang1", mandarinPinyin: "xī shēng", type: "read", en: "sacrifice / to sacrifice",
          meaning: "為了正義或他人利益而獻出生命或放棄利益。",
          sentences: [
            "正是先輩們的流血____，換來了我們今日的幸福生活。",
            "消防員不怕危險衝進火場救人，這種無私____的精神令人敬佩。"
          ],
          wrongUsage: { sentence: "為了買到限量版玩具，他不惜____去排隊兩小時，真是偉大的____。", reason: "排隊買玩具只是個人消費，不屬於「犧牲」的崇高意義。" }
        },
        {
          id: "c2_9", word: "夥伴", icon: "🧑‍🤝‍🧑", pinyin: "fo2 bun6", mandarinPinyin: "huǒ bàn", type: "write", en: "partner / companion",
          meaning: "一起生活、學習或工作的同伴、朋友。",
          sentences: [
            "同學們互相幫忙，是學習路上的好____。",
            "在這次科學比賽中，我和兩位____分工合作，順利完成作品。"
          ],
          wrongUsage: { sentence: "這支鉛筆是我最喜歡的書寫____，每天都會帶上學。", reason: "「夥伴」通常指一起學習工作的同伴或朋友，鉛筆是「文具」或「工具」。" }
        },
        {
          id: "c2_10", word: "彬彬有禮", icon: "🙇", pinyin: "ban1 ban1 jau5 lai5", mandarinPinyin: "bīn bīn yǒu lǐ", type: "write", en: "polite and gentle / courteous",
          meaning: "形容人舉止文雅、態度非常有禮貌。",
          sentences: [
            "另一個小男孩____地向我發問，態度十分誠懇。",
            "弟弟每次見到鄰居長輩都會主動問好，大家都稱讚他____。"
          ],
          wrongUsage: { sentence: "他每次跟同學說話都大喊大叫、十分粗魯，真是____。", reason: "大喊大叫、粗魯跟「彬彬有禮」（文雅有禮）完全相反。" }
        },
        {
          id: "c2_11", word: "眾目睽睽", icon: "👁️", pinyin: "zung3 muk6 kwai4 kwai4", mandarinPinyin: "zhòng mù kuí kuí", type: "write", en: "in full view of everyone / under all eyes",
          meaning: "在大家睜大眼睛共同注視之下。",
          sentences: [
            "在____之下讓人擦皮鞋，令我感到非常不好意思。",
            "他在____之下從容地接過冠軍獎盃，一點也不怯場。"
          ],
          wrongUsage: { sentence: "深夜裏一個人在空無一人的房間睡覺，感覺就像在____之下。", reason: "「眾目睽睽」指在許多人注視下，空無一人時不會用到。" }
        },
        {
          id: "c2_12", word: "狼狽", icon: "🌧️", pinyin: "long4 bui3", mandarinPinyin: "láng bèi", type: "write", en: "awkward / in a sorry plight / embarrassed",
          meaning: "形容處境困窘、尷尬或顯得十分慌亂。",
          sentences: [
            "突然下起大雨，沒帶傘的行人顯得十分____。",
            "小狗剛洗完澡就跑進泥坑，弄得滿身泥巴，樣子十分____。"
          ],
          wrongUsage: { sentence: "哥哥穿着整潔的西裝，頭髮梳理得一絲不苟，看起來十分____。", reason: "衣着整潔大方應用「精神」或「體面」，「狼狽」指慌亂或處境困窘。" }
        },
        {
          id: "c2_13", word: "形形色色", icon: "🎨", pinyin: "jing4 jing4 sik1 sik1", mandarinPinyin: "xíng xíng sè sè", type: "write", en: "all kinds of / a wide variety of",
          meaning: "種類繁多、各式各樣。",
          sentences: [
            "街上來來往往的行人____，每個人都停下來投下善款。",
            "書店裏擺滿了____的課外讀物，讓人看得眼花撩亂。"
          ],
          wrongUsage: { sentence: "這張白紙上只有一個黑色的圓點，圖案真是____。", reason: "「形形色色」指種類繁多、各式各樣，只有一個圓點不能用它。" }
        },
        {
          id: "c2_14", word: "鞠躬", icon: "🙇‍♂️", pinyin: "guk1 gung1", mandarinPinyin: "jū gōng", type: "write", en: "to bow (in greeting or thanks)",
          meaning: "彎腰行禮，表示敬意或感謝。",
          sentences: [
            "老軍人不停向每一位捐款的市民____道謝。",
            "演奏會結束後，小提琴手向台下觀眾深深____致謝。"
          ],
          wrongUsage: { sentence: "他躺在草地上仰望藍天白雲，向天空深深____地睡着了。", reason: "「鞠躬」是彎腰行禮，不能用來形容躺着睡覺。" }
        },
        {
          id: "c2_15", word: "救濟", icon: "🆘", pinyin: "gau3 zai3", mandarinPinyin: "jiù jì", type: "write", en: "to relieve / give aid to the needy",
          meaning: "用金錢或物資幫助生活困難或受災的人。",
          sentences: [
            "籌得的善款會用來____殘障軍人和烈士遺孀。",
            "慈善機構迅速把食物和毛毯送到災區，____受災的居民。"
          ],
          wrongUsage: { sentence: "我們去餐廳吃自助餐，每人付錢點自己喜歡的菜式來____自己。", reason: "「救濟」指用金錢物資幫助困難或受災的人，自己吃飯不用「救濟」。" }
        },
        {
          id: "c2_16", word: "殘障", icon: "♿", pinyin: "caan4 zoeng3", mandarinPinyin: "cán zhàng", type: "write", en: "disabled / physically impaired",
          meaning: "身體某部分機能受損或有障礙。",
          sentences: [
            "社會各界都十分關心並積極幫助____人士。",
            "商場裏設有無障礙斜坡和專用電梯，方便____人士出入。"
          ],
          wrongUsage: { sentence: "這隻小鳥健康強壯，飛得又高又遠，是一隻____的小鳥。", reason: "「殘障」指身體機能受損，健康強壯的鳥不是殘障。" }
        },
        {
          id: "c2_17", word: "踴躍", icon: "🙋", pinyin: "jung2 joek6", mandarinPinyin: "yǒng yuè", type: "write", en: "enthusiastically / eagerly",
          meaning: "情緒熱烈、爭先恐後地積極參與。",
          sentences: [
            "這項慈善活動得到全校師生的____支持。",
            "老師一問誰願意幫忙派發傳單，同學們便____舉手報名。"
          ],
          wrongUsage: { sentence: "他對這個遊戲毫無興趣，懶洋洋地坐在角落，表現得非常____。", reason: "「踴躍」指情緒熱烈、積極參與，懶洋洋沒有興趣剛好相反。" }
        },
        {
          id: "c2_18", word: "微不足道", icon: "🪙", pinyin: "mei4 bat1 zuk1 dou6", mandarinPinyin: "wēi bù zú dào", type: "write", en: "trivial / insignificant / tiny",
          meaning: "非常微小，不值得一提。",
          sentences: [
            "我把這點____的零錢放進捐款箱，希望能盡一點心意。",
            "他謙虛地說，自己做的只是____的小事，不必特別表揚。"
          ],
          wrongUsage: { sentence: "這次救災捐款籌得上億元善款，幫了幾萬人，真是一筆____的數目。", reason: "「微不足道」指非常微小不值得一提，上億元是「龐大」而非微不足道。" }
        }
      ]
    },
    {
      id: "ch3",
      shortTitle: "第7課 要挑最大的",
      title: "第7課《要挑最大的》",
      words: [
        {
          id: "c3_1", word: "慕名", icon: "🌟", pinyin: "mou6 ming4", mandarinPinyin: "mù míng", type: "read", en: "to come out of admiration for someone's fame",
          meaning: "仰慕某人的好名聲而前來拜訪或學習。",
          sentences: [
            "許多學生____而來，向哲學家蘇格拉底請教做學問的方法。",
            "這家老字號麵店遠近馳名，不少遊客都____前來品嚐。"
          ],
          wrongUsage: { sentence: "這家餐廳食物難吃又服務差，連本地人都避開，大家自然____而來。", reason: "「慕名」是仰慕好名聲而來，評價差的餐廳不會讓人慕名。" }
        },
        {
          id: "c3_2", word: "麥穗", icon: "🌾", pinyin: "mak6 seoi6", mandarinPinyin: "mài suì", type: "read", en: "ear of wheat",
          meaning: "小麥莖頂端結滿穀粒的部分。",
          sentences: [
            "小麥成熟了，田裏到處都是金黃飽滿的____。",
            "微風吹過，田野裏成片的____像波浪一樣輕輕搖擺。"
          ],
          wrongUsage: { sentence: "漁夫撒網出海，撈起了一大籃活蹦亂跳的____。", reason: "「麥穗」是農田裏的小麥穀粒，海裏撈起的應該是「魚蝦」。" }
        },
        {
          id: "c3_3", word: "不忿", icon: "😠", pinyin: "bat1 fan5", mandarinPinyin: "bú fèn", type: "read", en: "indignant / unwilling to accept / resentful",
          meaning: "心裏感到不服氣、不甘心。",
          sentences: [
            "幾個學生空手走出麥田，心裏覺得有點____。",
            "他因為比賽落敗而感到有點____，決定回去加緊練習。"
          ],
          wrongUsage: { sentence: "小晴獲得了演講比賽冠軍，心裏感到非常____，開心得跳起來。", reason: "「不忿」指心裏不服氣、不甘心，得冠軍開心應用「興奮」或「欣喜」。" }
        },
        {
          id: "c3_4", word: "宛如", icon: "🪞", pinyin: "jyun2 jyu4", mandarinPinyin: "wǎn rú", type: "read", en: "just like / as if",
          meaning: "好像、彷彿。",
          sentences: [
            "金黃色的麥田在陽光下閃閃發光，____一片金色的海洋。",
            "平靜的湖面倒映着藍天白雲，____一面巨大明亮的鏡子。"
          ],
          wrongUsage: { sentence: "這兩個字寫法完全一模一樣，根本____同一個字。", reason: "「宛如」是好像、彷彿（用於比喻），完全一樣應用「就是」。" }
        },
        {
          id: "c3_5", word: "躊躇", icon: "🤔", pinyin: "cau4 cyu4", mandarinPinyin: "chóu chú", type: "read", en: "hesitant / undecided",
          meaning: "猶豫不決、拿不定主意的樣子。",
          sentences: [
            "他們在麥田裏左看右看，總是____不定，不敢摘下去。",
            "站在分岔路口，他____了很久，不知該往哪個方向走。"
          ],
          wrongUsage: { sentence: "他一看到題目就立刻寫出答案，毫不猶豫，樣子十分____。", reason: "「躊躇」指猶豫不決，毫不猶豫恰恰是不躊躇。" }
        },
        {
          id: "c3_6", word: "金燦燦", icon: "✨", pinyin: "gam1 caan3 caan3", mandarinPinyin: "jīn càn càn", type: "write", en: "bright golden / gleaming gold",
          meaning: "形容金黃色而且非常光亮耀眼。",
          sentences: [
            "秋天到了，田野裏長滿了____的稻穀和麥子。",
            "夕陽西下，把整片海面染得____的，非常壯觀。"
          ],
          wrongUsage: { sentence: "夜晚的森林漆黑一片，伸手不見五指，到處都____的。", reason: "「金燦燦」形容金黃光亮，漆黑一片應用「黑漆漆」。" }
        },
        {
          id: "c3_7", word: "捨棄", icon: "🗑️", pinyin: "se2 hei3", mandarinPinyin: "shě qì", type: "write", en: "to give up / abandon",
          meaning: "放棄、拋棄不再保留。",
          sentences: [
            "老師規定只能摘一次，不許摘了又____再選。",
            "為了減輕行裝，登山隊員只好____一些不必要的物品。"
          ],
          wrongUsage: { sentence: "他非常珍惜這本舊相簿，決定永遠____在書架最顯眼的位置。", reason: "「捨棄」是放棄、拋棄，永遠保留應該用「珍藏」或「保存」。" }
        },
        {
          id: "c3_8", word: "沉甸甸", icon: "⚖️", pinyin: "cam4 din6 din6", mandarinPinyin: "chén diàn diàn", type: "write", en: "heavy / weighty (with fullness)",
          meaning: "形容東西很重、很有分量。",
          sentences: [
            "麥穗長得十分飽滿，____地垂下頭來。",
            "果樹上掛滿了____的蘋果，把樹枝都壓彎了。"
          ],
          wrongUsage: { sentence: "這根羽毛輕飄飄地隨風飛舞，拿在手上感覺____的。", reason: "「沉甸甸」形容很重，輕飄飄的羽毛不能用「沉甸甸」。" }
        },
        {
          id: "c3_9", word: "規矩", icon: "📋", pinyin: "kwai1 geoi2", mandarinPinyin: "guī ju", type: "write", en: "rule / regulation",
          meaning: "大家必須共同遵守的規則或標準。",
          sentences: [
            "有些學生摘了又丟棄，結果犯了老師定下的____。",
            "無倫玩什麼遊戲，大家都必須遵守公平的____。"
          ],
          wrongUsage: { sentence: "媽媽在廚房煮了一鍋香氣撲鼻的____，大家都搶着喝。", reason: "「規矩」是大家遵守的規則，不是拿來喝的食物。" }
        },
        {
          id: "c3_10", word: "盡頭", icon: "🏁", pinyin: "zeon6 tau4", mandarinPinyin: "jìn tóu", type: "write", en: "the very end (of a path or time)",
          meaning: "路程或時間的最後終點。",
          sentences: [
            "大家一邊挑一邊走，不知不覺已經走到麥田的____。",
            "沿着這條林蔭小路一直走，____就是一座美麗的涼亭。"
          ],
          wrongUsage: { sentence: "我們剛從起點出發走了兩步，就說已經到達跑道的____。", reason: "「盡頭」指最後終點，剛出發兩步只是「起點」附近。" }
        },
        {
          id: "c3_11", word: "不約而同", icon: "🗣️", pinyin: "bat1 joek3 ji4 tung4", mandarinPinyin: "bù yuē ér tóng", type: "write", en: "with one accord / doing the same thing without prior agreement",
          meaning: "沒有事先商量，卻做出相同的舉動或說出相同的話。",
          sentences: [
            "聽到老師的聲音，學生們____地停下腳步抬起頭。",
            "看到魔術師精彩的表演，全場觀眾____地鼓起掌來。"
          ],
          wrongUsage: { sentence: "我們事先花了兩小時反覆商量，才____地決定去圖書館。", reason: "「不約而同」指沒有事先商量卻做出相同決定，商量過就不能用。" }
        },
        {
          id: "c3_12", word: "錯過", icon: "🚌", pinyin: "co3 gwo3", mandarinPinyin: "cuò guò", type: "write", en: "to miss (an opportunity or bus)",
          meaning: "因為猶豫或延誤而失去眼前的好機會。",
          sentences: [
            "如果一直等待更好的，往往會____眼前真正合適的東西。",
            "他因為睡過頭，結果____了早上八點的校車。"
          ],
          wrongUsage: { sentence: "他準時到達火車站，順利登上了列車，可惜____了這班火車。", reason: "順利登上列車就沒有「錯過」，「錯過」是指沒趕上或失去機會。" }
        },
        {
          id: "c3_13", word: "語重心長", icon: "👨‍🏫", pinyin: "jyu5 zung6 sam1 coeng4", mandarinPinyin: "yǔ zhòng xīn cháng", type: "write", en: "earnest and meaningful (advice)",
          meaning: "話語誠懇深切，包含着深厚的關心與教導。",
          sentences: [
            "蘇格拉底____地對學生說出這個做人的道理。",
            "畢業前夕，班主任____地叮囑我們要珍惜光陰，努力向學。"
          ],
          wrongUsage: { sentence: "他隨口開了一個無聊的玩笑，逗得大家哈哈大笑，真是____。", reason: "「語重心長」指話語誠懇深切、包含教導，開無聊玩笑不能這樣用。" }
        },
        {
          id: "c3_14", word: "恍然大悟", icon: "💡", pinyin: "fong2 jin4 daai6 ng6", mandarinPinyin: "huǎng rán dà wù", type: "write", en: "to suddenly realize / have a sudden realization",
          meaning: "一下子突然明白過來。",
          sentences: [
            "聽完老師的解釋，大家才____，明白原來是這樣。",
            "看了偵探指出的線索後，所有人立刻____，原來真相就在眼前。"
          ],
          wrongUsage: { sentence: "老師講解了三遍，他還是完全聽不懂，只好____地搖搖頭。", reason: "「恍然大悟」指一下子明白過來，完全聽不懂應用「一頭霧水」。" }
        },
        {
          id: "c3_15", word: "漫長", icon: "⏳", pinyin: "maan6 coeng4", mandarinPinyin: "màn cháng", type: "write", en: "very long (time or journey)",
          meaning: "形容時間或路途非常長久。",
          sentences: [
            "在____的人生旅途中，我們要學會珍惜當下。",
            "經過____的暑假後，同學們都很期待回到校園見面。"
          ],
          wrongUsage: { sentence: "眨眼一秒鐘的時間非常____，話還沒說完就過去了。", reason: "「漫長」形容時間或路途很長久，一秒鐘應用「短暫」。" }
        },
        {
          id: "c3_16", word: "唯一", icon: "1️⃣", pinyin: "wai4 jat1", mandarinPinyin: "wéi yī", type: "write", en: "only / sole / unique",
          meaning: "只有一個、獨一無二。",
          sentences: [
            "機會有時只有一次，要把握這____的決定。",
            "這張舊照片是我和祖父____的合照，我一直珍藏着。"
          ],
          wrongUsage: { sentence: "商店貨架上擺着一百個相同的蘋果，每個都是____的。", reason: "「唯一」指只有一個，一百個相同蘋果不能說每個都是唯一。" }
        },
        {
          id: "c3_17", word: "良機", icon: "🎯", pinyin: "loeng4 gei1", mandarinPinyin: "liáng jī", type: "write", en: "golden opportunity / good chance",
          meaning: "難得的好時機、好機會。",
          sentences: [
            "做事太過猶豫，很容易白白錯失成功的____。",
            "這次交流團是練習英語會話的大好____，千萬不要錯過。"
          ],
          wrongUsage: { sentence: "今天下暴雨取消了戶外野餐，真是我們去野餐的大好____。", reason: "「良機」指難得的好時機，取消野餐不是野餐的好時機。" }
        }
      ]
    },
    {
      id: "ch4",
      shortTitle: "第8課 啟示的啟示",
      title: "第8課《啟示的啟示》",
      words: [
        {
          id: "c4_1", word: "啟示", icon: "🪄", pinyin: "kai2 si6", mandarinPinyin: "qǐ shì", type: "read", en: "inspiration / enlightenment / insight",
          meaning: "從觀察或經歷中得到的啟發與領悟。",
          sentences: [
            "觀察同一隻蟲子，兩個人卻得到了完全不同的____。",
            "這本人物傳記給了我很大的____，讓我學會勇敢面對失敗。"
          ],
          wrongUsage: { sentence: "爸爸在超市買了一瓶醬油和一包____，準備回家炒菜。", reason: "「啟示」是從觀察或經歷得到的領悟，不是超市買的調味料。" }
        },
        {
          id: "c4_2", word: "執着", icon: "🔒", pinyin: "zap1 zoek6", mandarinPinyin: "zhí zhuó", type: "read", en: "persistent / stubbornly dedicated",
          meaning: "對某件事非常堅持，不肯輕易改變或放棄。",
          sentences: [
            "第一個人十分佩服蟲子面對困難時那份____的勁頭。",
            "畫家對色彩細節非常____，每一筆都要反覆修改到滿意為止。"
          ],
          wrongUsage: { sentence: "他做每件事都三分鐘熱度，很快便放棄，真是個____的人。", reason: "「執着」指非常堅持不輕易放棄，三分鐘熱度剛好相反。" }
        },
        {
          id: "c4_3", word: "退縮", icon: "🔙", pinyin: "teoi3 suk1", mandarinPinyin: "tuì suō", type: "read", en: "to shrink back / flinch / retreat",
          meaning: "因為害怕或遇到困難而往後退、不敢前進。",
          sentences: [
            "遇到挫折時，我們應該勇敢面對，不能輕易____。",
            "攀石牆雖然很高，但小晴毫不____，一步一步往上爬。"
          ],
          wrongUsage: { sentence: "面對困難時，他勇敢地大步向前衝，表現得十分____。", reason: "勇敢向前衝不是「退縮」（害怕而往後退）。" }
        },
        {
          id: "c4_4", word: "蠻幹", icon: "🐂", pinyin: "maan4 gon3", mandarinPinyin: "mán gàn", type: "read", en: "to act recklessly without thinking",
          meaning: "不講道理、不思考方法，只靠蠻力胡亂去做。",
          sentences: [
            "做事一再失敗時，要懂得變通，不能只是悶着頭____。",
            "搬運重物要講求技巧和合作，單靠一個人____很容易受傷。"
          ],
          wrongUsage: { sentence: "工程師先仔細畫好藍圖、計算數據再動工，真是太____了。", reason: "「蠻幹」指不思考方法只靠蠻力胡亂做，仔細計劃恰好相反。" }
        },
        {
          id: "c4_5", word: "迥然", icon: "🔀", pinyin: "gwing2 jin4", mandarinPinyin: "jiǒng rán", type: "read", en: "vastly different (迥然不同: poles apart)",
          meaning: "形容差別非常大（常作「迥然不同」）。",
          sentences: [
            "兩人看同一件事，得出的結論卻____不同。",
            "兄弟倆性格____不同，哥哥文靜愛看書，弟弟活潑愛運動。"
          ],
          wrongUsage: { sentence: "這兩雙球鞋是同一個工廠生產的同一款，外觀____一樣。", reason: "「迥然」指差別非常大（常作迥然不同），不能說「迥然一樣」。" }
        },
        {
          id: "c4_6", word: "感歎", icon: "😮", pinyin: "gam2 taan3", mandarinPinyin: "gǎn tàn", type: "write", en: "to sigh with emotion / marvel at",
          meaning: "心裏有所觸動而發出歎息或讚歎。",
          sentences: [
            "看到小蟲子一次又一次跌倒又爬起，他忍不住發出____。",
            "站在萬里長城上，遊客們都不禁____古人的建築智慧。"
          ],
          wrongUsage: { sentence: "看到小貓睡得那麼香甜，他在日記本上寫滿了數學公式來____。", reason: "「感歎」是心有所感而發出歎息或讚歎，寫數學公式不是感歎。" }
        },
        {
          id: "c4_7", word: "屈服", icon: "🏳️", pinyin: "wat1 fuk6", mandarinPinyin: "qū fú", type: "write", en: "to yield / give in / surrender",
          meaning: "向壓力、困難或強敵低頭認輸。",
          sentences: [
            "即使遇到再大的阻礙，意志堅定的人也不會輕易____。",
            "面對暴風雨的考驗，小樹苗依然挺立，沒有向狂風____。"
          ],
          wrongUsage: { sentence: "運動員堅持到底、絕不認輸，最終向對手____了，奪得金牌。", reason: "「屈服」是低頭認輸，奪得金牌沒有向對手屈服。" }
        },
        {
          id: "c4_8", word: "百折不回", icon: "🛡️", pinyin: "baak3 zit3 bat1 wui4", mandarinPinyin: "bǎi zhé bù huí", type: "write", en: "unyielding / never turning back despite setbacks",
          meaning: "不管經歷多少挫折也不會退縮回頭。",
          sentences: [
            "小蟲子那種____的精神，激勵了他繼續堅持夢想。",
            "探險隊員以____的勇氣穿越沙漠，終於抵達目的地。"
          ],
          wrongUsage: { sentence: "他一遇到下雨就立刻躲回家睡覺，展現出____的毅力。", reason: "「百折不回」指經歷挫折也不退縮，遇小事就躲回家不是百折不回。" }
        },
        {
          id: "c4_9", word: "自暴自棄", icon: "😞", pinyin: "zi6 bou6 zi6 hei3", mandarinPinyin: "zì bào zì qì", type: "write", en: "to give up on oneself / lose all hope",
          meaning: "自己看輕自己，甘心落後，不肯努力上進。",
          sentences: [
            "遇到失敗千萬不要____，應該找出原因再試一次。",
            "一次測驗失利不算什麼，只要檢討錯誤，絕不能____。"
          ],
          wrongUsage: { sentence: "小晴雖然考砸了一次，但她立刻檢討錯處加倍努力，真是____。", reason: "檢討錯處加倍努力是「發奮圖強」，不是「自暴自棄」（放棄自己）。" }
        },
        {
          id: "c4_10", word: "歎氣", icon: "😮‍💨", pinyin: "taan3 hei3", mandarinPinyin: "tàn qì", type: "write", en: "to sigh",
          meaning: "因失望、煩惱或無奈而呼出長氣。",
          sentences: [
            "第二個人看着盲目爬行的蟲子，禁不住搖頭____。",
            "與其坐在書桌前不斷____，不如立刻開始複習第一課。"
          ],
          wrongUsage: { sentence: "收到期待已久的生日禮物時，弟弟高興得哈哈____。", reason: "「歎氣」是因失望無奈而呼出長氣，高興時應用「大笑」。" }
        },
        {
          id: "c4_11", word: "盲目", icon: "🙈", pinyin: "maang4 muk6", mandarinPinyin: "máng mù", type: "write", en: "blindly / without thinking clearly",
          meaning: "沒有看清目標或情況，只憑衝動行事。",
          sentences: [
            "如果沒有方向地____努力，往往會白費力氣。",
            "買東西前要先考慮自己是否真的需要，不要____跟風。"
          ],
          wrongUsage: { sentence: "他出發前查清楚地圖、天氣和路線，做得非常____。", reason: "「盲目」指沒看清情況就衝動行事，事先查清楚資料並不盲目。" }
        },
        {
          id: "c4_12", word: "稍微", icon: "🤏", pinyin: "saau2 mei4", mandarinPinyin: "shāo wēi", type: "write", en: "slightly / a little bit",
          meaning: "表示程度不深、數量不多，有一點兒。",
          sentences: [
            "蟲子只要____改變一下方向，就能輕鬆爬上牆頭。",
            "這道湯____加一點鹽，味道就會變得更加鮮甜。"
          ],
          wrongUsage: { sentence: "這座山高達五千米，比旁邊的小土丘只是____高了一點點。", reason: "「稍微」指程度不深、一點點，五千米與小土丘相差極大。" }
        },
        {
          id: "c4_13", word: "改變", icon: "🔄", pinyin: "goi2 bin3", mandarinPinyin: "gǎi biàn", type: "write", en: "to change / alter",
          meaning: "使事物變得和原來不一樣。",
          sentences: [
            "發現方法不對時，就要勇敢____做法，重新出發。",
            "每天早睡早起的習慣，大大____了他的精神狀態。"
          ],
          wrongUsage: { sentence: "這條石頭已經一千年沒動過，形狀和位置完全____了。", reason: "「改變」是變得和原來不同，沒動過也沒有不同應說「保持不變」。" }
        },
        {
          id: "c4_14", word: "反省", icon: "🧘", pinyin: "faan2 sing2", mandarinPinyin: "fǎn xǐng", type: "write", en: "to reflect on oneself / self-examine",
          meaning: "回想自己的言行，檢查有沒有做錯或可以改進的地方。",
          sentences: [
            "我們每天都要懂得____自己，才能不斷進步。",
            "發生爭執後，雙方都應該冷靜下來____自己的態度。"
          ],
          wrongUsage: { sentence: "他犯錯後從不思考自己的責任，只會怪別人，每天都在____。", reason: "「反省」是回想自己的言行並檢查錯處，只怪別人不是反省。" }
        },
        {
          id: "c4_15", word: "可悲", icon: "😢", pinyin: "ho2 bei1", mandarinPinyin: "kě bēi", type: "write", en: "pitiful / sad / lamentable",
          meaning: "令人感到悲哀、歎息或同情。",
          sentences: [
            "明知做錯卻不願思考改進，這才是最____的事。",
            "有能力幫助別人卻選擇冷漠旁觀，真是十分____。"
          ],
          wrongUsage: { sentence: "全班同學一起開心地慶祝校慶，場面真是十分____。", reason: "「可悲」指令人悲哀同情，開心慶祝應用「熱鬧」或「歡樂」。" }
        },
        {
          id: "c4_16", word: "觀點", icon: "🧭", pinyin: "gun1 dim2", mandarinPinyin: "guān diǎn", type: "write", en: "point of view / perspective",
          meaning: "觀察事物時所持的立場和看法。",
          sentences: [
            "不同立場的人對同一件事情，往往會有不同的____。",
            "討論會上，各位組員輪流發表自己的____，氣氛十分熱烈。"
          ],
          wrongUsage: { sentence: "媽媽煮了一碗熱騰騰的____放在桌上，叫我趁熱吃。", reason: "「觀點」是觀察事物的立場和看法，不能拿來吃。" }
        }
      ]
    },
    {
      id: "ch5",
      shortTitle: "第10課 神奇的光",
      title: "第10課《神奇的光》",
      words: [
        {
          id: "c5_1", word: "匯集", icon: "🌊", pinyin: "wui6 zaap6", mandarinPinyin: "huì jí", type: "read", en: "to gather together / converge",
          meaning: "把分散的東西聚集到同一個地方。",
          sentences: [
            "用凸透鏡把激光____到一點上，溫度可達到百萬度。",
            "幾條小溪流在山腳下____成一條寬闊的大河。"
          ],
          wrongUsage: { sentence: "他把一整袋彈珠用力撒向地上，讓彈珠____到房間的每個角落。", reason: "「匯集」是把分散的東西聚到一處，撒向各處應是「散落」。" }
        },
        {
          id: "c5_2", word: "洞眼兒", icon: "🕳️", pinyin: "dung6 ngaan5 ji4", mandarinPinyin: "dòng yǎnr", type: "read", en: "tiny hole / small opening",
          meaning: "細小的洞孔、小窟窿。",
          sentences: [
            "用激光刀在堅硬的鑽石上鑽一個____，簡直易如反掌。",
            "這塊木板上被蟲子蛀出了幾個小____。"
          ],
          wrongUsage: { sentence: "這座萬里長城雄偉壯觀，是由一個小小的____砌成的。", reason: "「洞眼兒」指細小的洞孔，長城是由「磚石」砌成的。" }
        },
        {
          id: "c5_3", word: "導向", icon: "🪧", pinyin: "dou6 hoeng3", mandarinPinyin: "dǎo xiàng", type: "read", en: "to guide / direct the way",
          meaning: "引導方向、指示正確的路線。",
          sentences: [
            "修建鐵路和公路時，可以用激光來____，修得又準又直。",
            "地鐵站內設有清晰的指示牌，為乘客提供明確的____。"
          ],
          wrongUsage: { sentence: "他在課室裏靜靜地看故事書，為書本提供明確的____。", reason: "「導向」是引導方向或路線，靜靜看書不需要對書本導向。" }
        },
        {
          id: "c5_4", word: "招徠", icon: "📣", pinyin: "ziu1 loi4", mandarinPinyin: "zhāo lái", type: "read", en: "to attract (customers or visitors)",
          meaning: "用各種方法把顧客或人吸引過來。",
          sentences: [
            "商場利用五彩繽紛的激光燈飾來____更多顧客。",
            "夜市攤位掛起閃亮的招牌和燈籠，希望能____更多遊客。"
          ],
          wrongUsage: { sentence: "老闆把店鋪招牌關掉、把大門鎖上，希望能____更多顧客。", reason: "「招徠」是吸引顧客上門，關燈鎖門無法招徠顧客。" }
        },
        {
          id: "c5_5", word: "啟迪", icon: "🌠", pinyin: "kai2 dik6", mandarinPinyin: "qǐ dí", type: "read", en: "to inspire / enlighten",
          meaning: "啟發開導，使人產生新想法或明白道理。",
          sentences: [
            "科學家的奇妙構想，往往能____我們去探索未知世界。",
            "這場精彩的科普講座，對同學們的創意思維很有____。"
          ],
          wrongUsage: { sentence: "這本空白的筆記本一個字也沒有，讀起來對我很有____。", reason: "「啟迪」是啟發開導，空白筆記本沒有內容可啟迪。" }
        },
        {
          id: "c5_6", word: "銳利", icon: "🔪", pinyin: "jeoi6 lei6", mandarinPinyin: "ruì lì", type: "write", en: "sharp / keen",
          meaning: "刀鋒非常尖銳鋒利；也形容眼光敏銳。",
          sentences: [
            "激光能量高度集中，因此成為世界上最____的刀。",
            "老鷹擁有一雙____的眼睛，從高空也能發現草叢裏的小動物。"
          ],
          wrongUsage: { sentence: "這塊海綿軟綿綿的，輕輕一按就扁了，摸起來十分____。", reason: "「銳利」指刀鋒尖銳或眼光敏銳，海綿是「柔軟」而非銳利。" }
        },
        {
          id: "c5_7", word: "激光", icon: "🔦", pinyin: "gik1 gwong1", mandarinPinyin: "jī guāng", type: "write", en: "laser",
          meaning: "一種方向高度集中、亮度極強的人造光（又稱雷射）。",
          sentences: [
            "與太陽和電燈不同，____的光線不會向四面八方散開。",
            "醫院現在常用____技術來替近視病人做矯視手術。"
          ],
          wrongUsage: { sentence: "太陽每天早上從東方升起，照亮大地，這束天然的陽光就是____。", reason: "「激光」是方向高度集中的人造光，天然陽光不是激光。" }
        },
        {
          id: "c5_8", word: "切割", icon: "✂️", pinyin: "cit3 got3", mandarinPinyin: "qiē gē", type: "write", en: "to cut / slice",
          meaning: "用刀具或高能量光束把物體切開。",
          sentences: [
            "這種神奇的光不但可以____鋼板，還可以切開鑽石。",
            "工廠裏的機械臂正精準地____金屬零件。"
          ],
          wrongUsage: { sentence: "妹妹用膠水把兩張碎紙片緊緊____在一起。", reason: "「切割」是把物體切開，把紙片粘在一起應用「黏貼」。" }
        },
        {
          id: "c5_9", word: "易如反掌", icon: "🖐️", pinyin: "ji6 jyu4 faan2 zoeng2", mandarinPinyin: "yì rú fǎn zhǎng", type: "write", en: "as easy as turning over one's hand / a piece of cake",
          meaning: "像翻轉手掌一樣容易，形容事情非常簡單輕鬆。",
          sentences: [
            "普通刀具很難加工鑽石，但對激光來說卻是____。",
            "只要每天認真溫習，應付這次小測驗簡直____。"
          ],
          wrongUsage: { sentence: "要在一小時內背完一整本厚厚的詞典，簡直是____。", reason: "「易如反掌」形容非常容易，一小時背完整本詞典幾乎不可能。" }
        },
        {
          id: "c5_10", word: "感染", icon: "🦠", pinyin: "gam2 jim5", mandarinPinyin: "gǎn rǎn", type: "write", en: "infection / to infect (or influence emotionally)",
          meaning: "細菌進入身體引起發炎；也指情緒受別人影響。",
          sentences: [
            "醫生用激光刀做手術，能減少流血並防止傷口____。",
            "他樂觀開朗的笑聲，很快便____了身邊每一位同學。"
          ],
          wrongUsage: { sentence: "這塊石頭乾乾淨淨地躺在河邊，被陽光照射得____了傷口。", reason: "「感染」用於細菌引起發炎或情緒受影響，石頭沒有傷口。" }
        },
        {
          id: "c5_11", word: "修建", icon: "🏗️", pinyin: "sau1 gin3", mandarinPinyin: "xiū jiàn", type: "write", en: "to build / construct",
          meaning: "建造、修築房屋、道路或橋樑等工程。",
          sentences: [
            "工程師在____大型橋樑時，常利用激光來畫出筆直的線。",
            "政府今年在社區公園旁____了一條全新的單車徑。"
          ],
          wrongUsage: { sentence: "工人們拿着大鐵鎚，把這座舊房子全部____成一片平地。", reason: "「修建」是建造修築，把房子拆平應用「拆除」。" }
        },
        {
          id: "c5_12", word: "促進", icon: "🚀", pinyin: "cuk1 zeon3", mandarinPinyin: "cù jìn", type: "write", en: "to promote / speed up progress",
          meaning: "推動事物加快向前發展。",
          sentences: [
            "新科技的發明大大____了醫學和工業的進步。",
            "多參加課外小組活動，能____同學之間的友誼與合作。"
          ],
          wrongUsage: { sentence: "每天玩電子遊戲到半夜不睡覺，大大____了他的健康和成績。", reason: "「促進」指推動事物向好發展，熬夜打機只會「損害」健康和成績。" }
        },
        {
          id: "c5_13", word: "開拓", icon: "🗺️", pinyin: "hoi1 tok3", mandarinPinyin: "kāi tuò", type: "write", en: "to open up / pioneer / expand",
          meaning: "開闢、擴展新的範圍或領域。",
          sentences: [
            "科學家不斷努力，為人類____出更多嶄新的科技。",
            "多讀不同類型的書籍，能夠____我們的視野和知識面。"
          ],
          wrongUsage: { sentence: "他整天躲在家裏不願學習新事物，這樣就能____自己的眼界。", reason: "「開拓」指開闢擴展新領域，不學習只會「局限」眼界。" }
        },
        {
          id: "c5_14", word: "領域", icon: "🔬", pinyin: "ling5 wik6", mandarinPinyin: "lǐng yù", type: "write", en: "field / domain / area",
          meaning: "學術思想或社會活動的範圍。",
          sentences: [
            "激光技術目前已廣泛應用於醫療、通訊等多個____。",
            "她在音樂和繪畫這兩個藝術____都表現得非常出色。"
          ],
          wrongUsage: { sentence: "媽媽在菜市場買了兩斤新鮮的____回家包餃子。", reason: "「領域」是學術或活動的範圍，不是可以買來包餃子的食材。" }
        },
        {
          id: "c5_15", word: "構想", icon: "🧠", pinyin: "kau3 soeng2", mandarinPinyin: "gòu xiǎng", type: "write", en: "idea / conception / plan",
          meaning: "在腦海中設計、設想出來的計劃或主意。",
          sentences: [
            "科學家大膽的____，往往成為未來偉大發明的起點。",
            "小組成員一起討論環保海報的設計____，想出很多好點子。"
          ],
          wrongUsage: { sentence: "他一口氣喝完了這瓶冰涼的____，覺得非常解渴。", reason: "「構想」是腦海中的計劃或主意，不是拿來喝的飲料。" }
        },
        {
          id: "c5_16", word: "無窮無盡", icon: "♾️", pinyin: "mou4 kung4 mou4 zeon6", mandarinPinyin: "wú qióng wú jìn", type: "write", en: "endless / inexhaustible",
          meaning: "沒有止境、用也用不完。",
          sentences: [
            "科學世界的奧秘____，正等待着我們去發掘。",
            "太陽每天都發出____的光和熱，滋養着地球上的萬物。"
          ],
          wrongUsage: { sentence: "這支筆只剩下一點點墨水，寫了兩個字就沒了，真是____。", reason: "「無窮無盡」指用也用不完，寫兩個字就沒墨水剛好相反。" }
        },
        {
          id: "c5_17", word: "能源", icon: "⚡", pinyin: "nang4 jyun4", mandarinPinyin: "néng yuán", type: "write", en: "energy / power source",
          meaning: "能夠產生電力、熱力等動力的資源（如太陽能、石油）。",
          sentences: [
            "人類正積極尋找潔淨又環保的新型____。",
            "隨手關燈和節約用電，是我們每個人都能做到的保護____行動。"
          ],
          wrongUsage: { sentence: "這張普通木頭椅子不需要電池，也能自己發出強大的____照亮房間。", reason: "「能源」是產生電力或動力的資源，普通木椅不會自己發電發光。" }
        }
      ]
    },
    {
      id: "ch6",
      shortTitle: "第11課 宇航服",
      title: "第11課《宇航服》",
      words: [
        // 認讀 (9)
        {
          id: "c6_1", word: "航天", icon: "🚀", pinyin: "hong4 tin1", mandarinPinyin: "háng tiān", type: "read", en: "spaceflight / aerospace",
          meaning: "人類在地球大氣層以外的太空進行飛行和探索活動。",
          sentences: [
            "隨著____科技不斷進步，宇航員可以在太空中生活和工作。",
            "爸爸帶我參觀____展覽館，讓我看到真正的火箭模型。"
          ],
          wrongUsage: { sentence: "我每天早上背着書包走路去學校____，只要十分鐘就到了。", reason: "「航天」指在太空進行飛行與探索，走路上學不是航天。" }
        },
        {
          id: "c6_2", word: "艙", icon: "🛸", pinyin: "cong1", mandarinPinyin: "cāng", type: "read", en: "cabin / capsule (of a spacecraft, ship, or plane)",
          meaning: "船隻、飛機或太空船內部隔開用來載人或裝貨的空間。",
          sentences: [
            "宇航員在太空____內生活時，不需要穿笨重的艙外宇航服。",
            "飛機起飛前，空姐提醒乘客留在機____座位上扣好安全帶。"
          ],
          wrongUsage: { sentence: "媽媽從雪櫃裏拿出一顆甜美的____切開給大家吃。", reason: "「艙」是船、飛機或太空船內的空間，不是水果。" }
        },
        {
          id: "c6_3", word: "質地", icon: "🧶", pinyin: "zat1 dei2", mandarinPinyin: "zhì dì", type: "read", en: "texture / material quality",
          meaning: "布料、紙張或物體材料本身細密、軟硬或粗糙的性質。",
          sentences: [
            "這件宇航服的內層採用柔軟舒適的____製成。",
            "這條棉質毛巾____非常柔軟，擦臉很舒服。"
          ],
          wrongUsage: { sentence: "老師在黑板上寫了一道數學____，叫大家計算答案。", reason: "「質地」指材料本身的性質，不是數學題目。" }
        },
        {
          id: "c6_4", word: "纖維", icon: "🧵", pinyin: "cim1 wai4", mandarinPinyin: "xiān wéi", type: "read", en: "fiber",
          meaning: "植物、動物或人工合成的細絲狀物質，可用來織布。",
          sentences: [
            "宇航服的保暖層由羊毛或超細合成____製成。",
            "多吃蔬菜和水果能補充膳食____，有助腸胃健康。"
          ],
          wrongUsage: { sentence: "我們一家人週末去電影院看了一場精彩的____。", reason: "「纖維」是細絲狀物質，不是電影。" }
        },
        {
          id: "c6_5", word: "隔絕", icon: "🚧", pinyin: "gaak3 zyut6", mandarinPinyin: "gé jué", type: "read", en: "to isolate / cut off completely",
          meaning: "把兩邊阻隔開來，使彼此完全不相通。",
          sentences: [
            "宇航服使人體與危險的外界太空環境完全____。",
            "這間錄音室裝了隔音板，可以把外面的噪音____。"
          ],
          wrongUsage: { sentence: "下課時同學們在操場上開心地互相____，玩成一片。", reason: "「隔絕」指阻隔開不相通，大家一起玩應該是「交流」或「聚在一起」。" }
        },
        {
          id: "c6_6", word: "氣壓", icon: "🎈", pinyin: "hei3 aat3", mandarinPinyin: "qì yā", type: "read", en: "air pressure / atmospheric pressure",
          meaning: "空氣對物體表面所產生的壓力。",
          sentences: [
            "在沒有____的真空環境下，血液的沸點會降低。",
            "飛機起飛升高時，____變化有時會讓耳朵覺得有點脹。"
          ],
          wrongUsage: { sentence: "妹妹把這本故事書的____背得滾瓜爛熟。", reason: "「氣壓」是空氣產生的壓力，書本的內容不能說成氣壓。" }
        },
        {
          id: "c6_7", word: "沸騰", icon: "♨️", pinyin: "fai3 tang4", mandarinPinyin: "fèi téng", type: "read", en: "to boil / bubble vigorously",
          meaning: "液體受熱或氣壓極低時內部產生大量氣泡並翻滾。",
          sentences: [
            "沒有氣密限制層保護，人體常溫下血液也會____起來。",
            "水壺裏的水燒開了，開始劇烈地____並冒出白煙。"
          ],
          wrongUsage: { sentence: "冰塊放在零下二十度的冷凍庫裏，很快就____起來了。", reason: "「沸騰」指液體翻滾冒泡（通常高溫或極低壓），在冷凍庫裏會結冰而非沸騰。" }
        },
        {
          id: "c6_8", word: "阻礙", icon: "🧱", pinyin: "zo2 ngoi6", mandarinPinyin: "zǔ ài", type: "read", en: "to hinder / obstruct / obstacle",
          meaning: "擋住道路或使事情不能順利進行。",
          sentences: [
            "為了防止漏氣和不____宇航員活動，這一層選用強度較高的織物。",
            "路上的倒塌樹枝____了交通，工人正忙著清理。"
          ],
          wrongUsage: { sentence: "有了這條寬闊的新高速公路，車輛行駛更加順暢，真是大大____了交通。", reason: "「阻礙」是擋住使不順利，令交通順暢應該用「促進」或「便利」。" }
        },
        {
          id: "c6_9", word: "切合", icon: "🧩", pinyin: "cit3 hap6", mandarinPinyin: "qiè hé", type: "read", en: "to fit closely / suit well",
          meaning: "十分符合、貼合實際需要。",
          sentences: [
            "科學家務求造出更安全、更____人類在太空活動需要的宇航服。",
            "這篇文章的例子非常____主題，寫得很有說服力。"
          ],
          wrongUsage: { sentence: "他的回答跟老師問的問題完全無關，真是十分____題意。", reason: "「切合」指十分符合，完全無關就應該說「偏離」題意。" }
        },
        // 書寫與運用 (10)
        {
          id: "c6_10", word: "防護", icon: "🦺", pinyin: "fong4 wu6", mandarinPinyin: "fáng hù", type: "write", en: "protection / to protect against danger",
          meaning: "防備並保護人或物品不受傷害。",
          sentences: [
            "宇航服是保護宇航員在太空安全的重要____裝備。",
            "進入建築工地時，工人必須戴上安全帽做好____措施。"
          ],
          wrongUsage: { sentence: "小貓餓了，走到碗邊大口大口地____晚餐。", reason: "「防護」是防備保護，吃飯應該用「享用」或「吃」。" }
        },
        {
          id: "c6_11", word: "裝備", icon: "🎒", pinyin: "zong1 bei6", mandarinPinyin: "zhuāng bèi", type: "write", en: "equipment / gear",
          meaning: "進行某項活動或工作所需的衣物、器械和器材。",
          sentences: [
            "宇航服不僅是一套衣服，更是精密的高科技____。",
            "登山前要檢查好行山杖、水壺和電筒等戶外____。"
          ],
          wrongUsage: { sentence: "今天的天氣非常____，陽光普照，微風輕輕吹拂。", reason: "「裝備」指所需的衣物或器材，不能用來形容天氣。" }
        },
        {
          id: "c6_12", word: "結構", icon: "🏛️", pinyin: "git3 gau3", mandarinPinyin: "jié gòu", type: "write", en: "structure / construction",
          meaning: "事物各個部分互相配合、組成整體的方式。",
          sentences: [
            "艙內宇航服一共有五層，____設計得十分精密。",
            "這座跨海大橋的____非常堅固，能抵禦強風。"
          ],
          wrongUsage: { sentence: "她唱了一首動聽的歌，歌聲十分____，大家都拍手。", reason: "「結構」指各部分組成的構造，形容歌聲應用「甜美」或「動聽」。" }
        },
        {
          id: "c6_13", word: "貼身", icon: "👕", pinyin: "tip3 san1", mandarinPinyin: "tiē shēn", type: "write", en: "close-fitting / worn next to the skin",
          meaning: "緊貼着身體穿著；也指時刻跟在身邊。",
          sentences: [
            "宇航服的第一層是____穿着的舒適內衣層。",
            "冬天穿一件柔軟的____保暖內衣，就不容易著涼。"
          ],
          wrongUsage: { sentence: "這張寬大的餐桌可以坐下十個人，真是非常____。", reason: "「貼身」指緊貼身體穿著，餐桌寬大不能用貼身形容。" }
        },
        {
          id: "c6_14", word: "優質", icon: "💎", pinyin: "jau1 zat1", mandarinPinyin: "yōu zhì", type: "write", en: "high-quality / superior",
          meaning: "品質優良、上等的。",
          sentences: [
            "宇航服必須使用____的耐熱和抗壓材料製造。",
            "這家書店提供很多____的兒童讀物，深受家長歡迎。"
          ],
          wrongUsage: { sentence: "這顆蘋果又爛又酸，還長了蟲子，真是____的水果。", reason: "「優質」指品質優良，又爛又酸的水果應該是「劣質」。" }
        },
        {
          id: "c6_15", word: "微細", icon: "🔬", pinyin: "mei4 sai3", mandarinPinyin: "wēi xì", type: "write", en: "tiny / minute / very fine",
          meaning: "極其細小、精微。",
          sentences: [
            "通風散熱層通過衣服上的____管道，把熱能和水分排出。",
            "用放大鏡仔細觀察，才能看見葉片上____的脈絡。"
          ],
          wrongUsage: { sentence: "這頭成年大象體型____，比十輛小汽車加起來還要大。", reason: "「微細」指極其細小，龐大的大象應該用「龐大」或「巨大」。" }
        },
        {
          id: "c6_16", word: "危害", icon: "☠️", pinyin: "ngai4 hoi6", mandarinPinyin: "wēi hài", type: "write", en: "to harm / endanger / hazard",
          meaning: "使受到損害或威脅安全。",
          sentences: [
            "太空中有強烈的輻射，會嚴重____宇航員的健康。",
            "隨意把垃圾倒進大海，會____海洋生物的生存。"
          ],
          wrongUsage: { sentence: "多吃新鮮蔬果和每天做運動，會大大____我們的身體健康。", reason: "「危害」是損害或威脅，做運動吃蔬果應該是「有益」或「促進」健康。" }
        },
        {
          id: "c6_17", word: "額外", icon: "➕", pinyin: "ngaak6 ngoi6", mandarinPinyin: "é wài", type: "write", en: "extra / additional",
          meaning: "超出原本規定或數量之外的。",
          sentences: [
            "太空中氣壓極低，需要氣密限制層提供____的壓力保護。",
            "老師表揚了主動幫忙收拾課室的同學，還給他們____加了分。"
          ],
          wrongUsage: { sentence: "這個箱子裏空空如也，什麼東西也沒有，裝滿了____的玩具。", reason: "「額外」指超出原本之外的，空箱子不可能裝滿玩具。" }
        },
        {
          id: "c6_18", word: "危機四伏", icon: "🚨", pinyin: "ngai4 gei1 sei3 fuk6", mandarinPinyin: "wēi jí sì fú", type: "write", en: "full of hidden dangers / fraught with peril",
          meaning: "到處都潛伏着危險，處境非常險惡。",
          sentences: [
            "外太空沒有空氣且溫差極大，是一個____的環境。",
            "暴風雨夜裏走在沒有路燈的險峻山路上，真是____。"
          ],
          wrongUsage: { sentence: "週末我們一家人在安全的社區公園草地上曬太陽野餐，真是____。", reason: "「危機四伏」指到處潛伏危險，在安全公園曬太陽野餐應用「悠閒」或「寫意」。" }
        },
        {
          id: "c6_19", word: "研究", icon: "🧬", pinyin: "jin4 gau3", mandarinPinyin: "yán jiū", type: "write", en: "research / to study carefully",
          meaning: "深入鑽研、探討事物的原理或改進方法。",
          sentences: [
            "科學家仍在不斷____，改良宇航服的製作物料和技術。",
            "生物學家正在____蝴蝶翅膀上的花紋是如何形成的。"
          ],
          wrongUsage: { sentence: "他把書本丟在一旁，什麼都不想看，每天只顧著____電視動畫。", reason: "「研究」是深入鑽研探討，隨便看電視應用「觀看」或「欣賞」。" }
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
    autoRead: false,
    streak: 0,
    // Existing save keys preserved 100%:
    masteredMeaning: [],
    masteredCloze: [],
    masteredIcon: [],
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
    if (Array.isArray(saved.masteredIcon)) state.masteredIcon = saved.masteredIcon;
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
          masteredIcon: state.masteredIcon,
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

  function pickMandarinVoice() {
    if (!voices.length) loadVoices();
    const preferred = ["Tingting", "Ting-Ting", "Xiaoxiao", "Yunxi", "Meijia", "Sin-ji"];
    const cmnVoices = voices.filter(
      (v) =>
        /zh[-_]CN|zh[-_]TW|cmn/i.test(v.lang) &&
        !/zh[-_]HK|yue|cantonese/i.test(`${v.lang} ${v.name}`)
    );
    for (const name of preferred) {
      const found = cmnVoices.find((v) => v.name.includes(name));
      if (found) return found;
    }
    return cmnVoices[0] || null;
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

  function speakText(text, highlightEl, langMode) {
    if (!("speechSynthesis" in window) || !text) return;
    stopSpeaking();
    const seq = speakSeq;
    const isMandarin = langMode === "zh-CN";
    const utter = new SpeechSynthesisUtterance(text);
    const voice = isMandarin ? pickMandarinVoice() : pickCantoneseVoice();
    utter.lang = isMandarin ? (voice && voice.lang ? voice.lang : "zh-CN") : "zh-HK";
    utter.rate = 0.92;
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
    btn.setAttribute("aria-label", `粵語朗讀：${text}`);
    btn.textContent = label || "🗣️ 讀";
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      speakText(text, highlightEl || null, "zh-HK");
    });
    return btn;
  }

  function createMandarinSpeakBtn(text, label, highlightEl) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "speak-chip-btn mandarin-btn";
    btn.setAttribute("aria-label", `普通話朗讀：${text}`);
    btn.textContent = label || "🗣️ 普";
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      speakText(text, highlightEl || null, "zh-CN");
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
      state.mode === "dragmatch" || (state.mode === "challenge" && state.challengeAllChapters)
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
      modeKey === "meaning"
        ? state.masteredMeaning
        : modeKey === "icon"
        ? state.masteredIcon
        : state.masteredCloze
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

    if (state.mode === "icon") {
      const ordered = sortAdaptive(pool, "icon");
      state.deck = ordered.map((w) => ({
        wordObj: w,
        kind: "icon",
        sentence: pickFreshSentence(w, false),
        solved: false
      }));
      return;
    }

    if (state.mode === "dragmatch") {
      const candidates = shuffleArray(pool);
      const picked = [];
      const usedIcons = new Set();
      for (const w of candidates) {
        if (!usedIcons.has(w.icon)) {
          usedIcons.add(w.icon);
          picked.push(w);
          if (picked.length === 5) break;
        }
      }
      state.deck = [
        {
          wordObj: picked[0],
          kind: "dragmatch",
          items: picked,
          wordOrder: shuffleArray(picked),
          iconOrder: shuffleArray(picked),
          matchedIds: [],
          solved: false
        }
      ];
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
    return (
      state.masteredMeaning.includes(wordId) ||
      state.masteredCloze.includes(wordId) ||
      state.masteredIcon.includes(wordId)
    );
  }

  function isDoneInCurrentMode(item) {
    const id = item.wordObj.id;
    if (state.mode === "cards") return state.reviewedCards.includes(id);
    if (state.mode === "meaning") return state.masteredMeaning.includes(id);
    if (state.mode === "cloze") return state.masteredCloze.includes(id);
    if (state.mode === "icon") return state.masteredIcon.includes(id);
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
    const iCount = ch.words.filter((w) => state.masteredIcon.includes(w.id)).length;
    document.getElementById("count-meaning").textContent = `${mCount}/${ch.words.length}`;
    document.getElementById("count-cloze").textContent = `${cCount}/${ch.words.length}`;
    const iconCountEl = document.getElementById("count-icon");
    if (iconCountEl) iconCountEl.textContent = `${iCount}/${ch.words.length}`;

    renderChapterNav();
  }

  function renderChapterNav() {
    const nav = document.getElementById("tv-chapter-nav");
    nav.innerHTML = "";
    const inDragMatch = state.mode === "dragmatch";
    CHAPTERS.forEach((ch) => {
      const done = ch.words.filter((w) => isWordMasteredAny(w.id)).length;
      const isActive = !inDragMatch && ch.id === state.chapterId;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `chapter-tab${isActive ? " active" : ""}`;
      btn.setAttribute("aria-pressed", String(isActive));
      btn.innerHTML = `<span>${ch.shortTitle}</span><span class="chapter-count">${done}/${ch.words.length}</span>`;
      btn.addEventListener("click", () => {
        playTone("tap");
        state.chapterId = ch.id;
        state.index = 0;
        if (state.mode === "dragmatch") {
          state.mode = "cards";
          document.querySelectorAll(".mode-tab").forEach((t) => {
            const active = t.dataset.mode === "cards";
            t.classList.toggle("active", active);
            t.setAttribute("aria-pressed", String(active));
          });
        }
        buildDeck();
        renderAll();
      });
      nav.appendChild(btn);
    });

    const overallBtn = document.createElement("button");
    overallBtn.type = "button";
    overallBtn.className = `chapter-tab overall-tab${inDragMatch ? " active" : ""}`;
    overallBtn.setAttribute("aria-pressed", String(inDragMatch));
    overallBtn.innerHTML = `<span>🧲 全課圖詞拖放配對</span><span class="chapter-count">105詞</span>`;
    overallBtn.addEventListener("click", () => {
      playTone("tap");
      state.mode = "dragmatch";
      state.index = 0;
      buildDeck();
      renderAll();
    });
    nav.appendChild(overallBtn);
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
        : modeKey === "icon"
        ? state.masteredIcon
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
    if (item.kind === "icon") {
      return `請選出代表「${w.word}」的圖示。`;
    }
    if (item.kind === "dragmatch") {
      return "請把上方的生詞拖放到對應的圖示格仔。";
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
    const modeNav = document.querySelector(".mode-nav");
    if (modeNav) modeNav.hidden = state.mode === "dragmatch";
    const scopeBtn = document.getElementById("tv-scope-btn");
    const rerollBtn = document.getElementById("tv-reroll-btn");
    scopeBtn.hidden = state.mode !== "challenge";
    rerollBtn.hidden = state.mode === "cards";

    if (!state.deck.length) buildDeck();
    if (state.index >= state.deck.length) state.index = 0;

    const item = state.deck[state.index];
    const wordObj = item.wordObj;

    renderLevelStrip();

    document.getElementById("tv-chapter-tag").textContent =
      state.mode === "dragmatch" ? "🌐 全 6 課總複習（105 詞）" : wordObj.chapterTitle || getCurrentChapter().title;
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

    if (item.kind === "dragmatch") {
      let selectedWordId = null;
      const hint = document.createElement("p");
      hint.className = "drag-match-hint";
      hint.textContent = "💡 玩法：拖放生詞到下面圖示格仔，或者先點一下生詞、再點一下圖示格仔！（共 5 個隨機配對）";
      stage.appendChild(hint);

      const poolEl = document.createElement("div");
      poolEl.className = "drag-words-pool";
      poolEl.setAttribute("aria-label", "可配對生詞區");

      const gridEl = document.createElement("div");
      gridEl.className = "drag-drop-grid";

      function attemptMatch(wordId, targetWordObj) {
        if (!wordId || item.matchedIds.includes(targetWordObj.id)) return;
        const draggedWord = item.items.find((x) => x.id === wordId);
        if (!draggedWord) return;

        if (wordId === targetWordObj.id) {
          item.matchedIds.push(wordId);
          selectedWordId = null;
          playTone("correct");
          markMastered({ wordObj: targetWordObj }, "icon");
          if (item.matchedIds.length === item.items.length) {
            item.solved = true;
            statusEl.textContent = "⭐ 已過關";
            statusEl.className = "status-badge mastered";
            showFeedback(true, "🏆 太厲害啦！呢組 5 個圖詞全部配對成功！按「🔄 換一組新題目」再挑戰！");
          } else {
            showFeedback(
              true,
              `🎉 配對成功！${targetWordObj.icon} ${targetWordObj.word}（${targetWordObj.en}）：${targetWordObj.meaning}`
            );
          }
          renderDragBoard();
        } else {
          recordMistake(targetWordObj.id);
          playTone("wrong");
          const card = gridEl.querySelector(`[data-target-id="${targetWordObj.id}"]`);
          if (card) {
            card.classList.add("wrong-drop");
            setTimeout(() => card.classList.remove("wrong-drop"), 450);
          }
          showFeedback(
            false,
            `💡 唔係「${draggedWord.word}」喔！提示：這個圖示代表的意思是「${targetWordObj.meaning}」。`
          );
        }
      }

      function renderDragBoard() {
        poolEl.innerHTML = "";
        const remaining = item.wordOrder.filter((w) => !item.matchedIds.includes(w.id));
        if (!remaining.length) {
          const doneBanner = document.createElement("div");
          doneBanner.style.display = "flex";
          doneBanner.style.alignItems = "center";
          doneBanner.style.gap = "0.75rem";
          doneBanner.style.flexWrap = "wrap";
          const txt = document.createElement("strong");
          txt.style.color = "#15803d";
          txt.textContent = "✅ 全部 5 個生詞已經配對完成！";
          const nextRoundBtn = document.createElement("button");
          nextRoundBtn.type = "button";
          nextRoundBtn.className = "primary-btn";
          nextRoundBtn.textContent = "🔄 再玩新一組（隨機 5 詞）";
          nextRoundBtn.addEventListener("click", () => {
            playTone("tap");
            buildDeck();
            renderStage();
          });
          doneBanner.appendChild(txt);
          doneBanner.appendChild(nextRoundBtn);
          poolEl.appendChild(doneBanner);
        } else {
          remaining.forEach((w) => {
            const wrap = document.createElement("div");
            wrap.className = "drag-word-chip-wrap";
            const chip = document.createElement("button");
            chip.type = "button";
            chip.className = `drag-word-chip${selectedWordId === w.id ? " selected-chip" : ""}`;
            chip.draggable = true;
            chip.setAttribute("aria-pressed", String(selectedWordId === w.id));
            chip.textContent = `${w.word}（${w.pinyin}）`;

            chip.addEventListener("dragstart", (e) => {
              selectedWordId = w.id;
              chip.classList.add("dragging");
              if (e.dataTransfer) {
                e.dataTransfer.setData("text/plain", w.id);
                e.dataTransfer.effectAllowed = "move";
              }
            });
            chip.addEventListener("dragend", () => {
              chip.classList.remove("dragging");
            });
            chip.addEventListener("click", () => {
              playTone("tap");
              selectedWordId = selectedWordId === w.id ? null : w.id;
              renderDragBoard();
            });

            wrap.appendChild(chip);
            wrap.appendChild(createSpeakBtn(w.word, "🗣️ 粵", chip));
            wrap.appendChild(createMandarinSpeakBtn(w.word, "🗣️ 普", chip));
            poolEl.appendChild(wrap);
          });
        }

        gridEl.innerHTML = "";
        item.iconOrder.forEach((target) => {
          const isMatched = item.matchedIds.includes(target.id);
          const card = document.createElement("div");
          card.className = `drop-icon-card${isMatched ? " matched" : ""}`;
          card.dataset.targetId = target.id;

          const emoji = document.createElement("div");
          emoji.className = "drop-icon-emoji";
          emoji.setAttribute("aria-hidden", "true");
          emoji.textContent = target.icon;

          const slotBtn = document.createElement("button");
          slotBtn.type = "button";
          slotBtn.className = "drop-slot-btn";
          slotBtn.disabled = isMatched;
          slotBtn.textContent = isMatched
            ? `✅ ${target.word}`
            : selectedWordId
            ? "📥 點這裏放入生詞"
            : "把生詞拖到這裏";

          if (!isMatched) {
            card.addEventListener("dragover", (e) => {
              e.preventDefault();
              card.classList.add("drag-over");
            });
            card.addEventListener("dragleave", () => {
              card.classList.remove("drag-over");
            });
            card.addEventListener("drop", (e) => {
              e.preventDefault();
              card.classList.remove("drag-over");
              const droppedId = (e.dataTransfer && e.dataTransfer.getData("text/plain")) || selectedWordId;
              attemptMatch(droppedId, target);
            });
            slotBtn.addEventListener("click", () => {
              if (selectedWordId) {
                attemptMatch(selectedWordId, target);
              } else {
                showFeedback(false, "👆 請先在上方點選一個生詞，或者直接把生詞拖到圖示格仔！");
              }
            });
          }

          card.appendChild(emoji);
          card.appendChild(slotBtn);
          if (isMatched) {
            card.appendChild(createSpeakBtn(target.word, "🗣️ 讀", card));
          }
          gridEl.appendChild(card);
        });
      }

      renderDragBoard();
      stage.appendChild(poolEl);
      stage.appendChild(gridEl);
    } else if (item.kind === "cards") {
      const card = document.createElement("div");
      card.className = "vocab-flashcard";

      const wordRow = document.createElement("div");
      wordRow.className = "vocab-word-row";
      const wordMain = document.createElement("div");
      wordMain.className = "vocab-word-main";
      const wordIcon = document.createElement("span");
      wordIcon.className = "vocab-word-icon";
      wordIcon.setAttribute("aria-hidden", "true");
      wordIcon.textContent = wordObj.icon || "📘";
      const wordBig = document.createElement("span");
      wordBig.className = "vocab-word-big";
      wordBig.textContent = wordObj.word;
      const pinyin = document.createElement("span");
      pinyin.className = "vocab-pinyin";
      pinyin.textContent = `粵拼 ${wordObj.pinyin}`;
      const mPinyin = document.createElement("span");
      mPinyin.className = "vocab-mandarin-pinyin";
      mPinyin.textContent = `普拼 ${wordObj.mandarinPinyin || ""}`;
      wordMain.appendChild(wordIcon);
      wordMain.appendChild(wordBig);
      wordMain.appendChild(pinyin);
      wordMain.appendChild(mPinyin);
      wordRow.appendChild(wordMain);
      const wordSpeakGroup = document.createElement("div");
      wordSpeakGroup.style.display = "flex";
      wordSpeakGroup.style.gap = "0.4rem";
      wordSpeakGroup.style.flexWrap = "wrap";
      wordSpeakGroup.appendChild(createSpeakBtn(wordObj.word, "🗣️ 粵語讀", wordBig));
      wordSpeakGroup.appendChild(createMandarinSpeakBtn(wordObj.word, "🗣️ 普通話讀", wordBig));
      wordRow.appendChild(wordSpeakGroup);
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

      // True/False statement usage mini-game below 例句
      const jBox = document.createElement("div");
      jBox.className = "usage-judge-box";
      let judgeForceRight = Math.random() < 0.5;

      function populateJudgeBox() {
        jBox.innerHTML = "";
        const useRight = judgeForceRight || !wordObj.wrongUsage;
        const altSentences = (wordObj.sentences || []).filter((s) => s !== item.sentence);
        const rightPool = altSentences.length ? altSentences : wordObj.sentences || [];
        const rawTpl = useRight
          ? rightPool[Math.floor(Math.random() * rightPool.length)]
          : wordObj.wrongUsage.sentence;
        const fullJudgeSentence = rawTpl.replace(/____/g, wordObj.word);

        const jHead = document.createElement("div");
        jHead.className = "inline-read-head";
        const jLabel = document.createElement("span");
        jLabel.className = "vocab-detail-label";
        jLabel.textContent = "⚖️ 用法對不對？（判斷練習）";
        const jTopActions = document.createElement("div");
        jTopActions.style.display = "flex";
        jTopActions.style.gap = "0.4rem";

        const jSwapBtn = document.createElement("button");
        jSwapBtn.type = "button";
        jSwapBtn.className = "speak-chip-btn";
        jSwapBtn.textContent = "🔄 換一句";
        jSwapBtn.addEventListener("click", () => {
          playTone("tap");
          judgeForceRight = !judgeForceRight;
          populateJudgeBox();
        });
        jTopActions.appendChild(jSwapBtn);
        jTopActions.appendChild(createSpeakBtn(fullJudgeSentence, "🗣️ 讀句子", jBox));
        jHead.appendChild(jLabel);
        jHead.appendChild(jTopActions);
        jBox.appendChild(jHead);

        const jSent = document.createElement("div");
        jSent.className = "usage-judge-sentence";
        const jParts = rawTpl.split("____");
        jParts.forEach((part, idx) => {
          jSent.append(part);
          if (idx < jParts.length - 1) {
            const hl = document.createElement("strong");
            hl.style.color = "#7c3aed";
            hl.textContent = wordObj.word;
            jSent.append(hl);
          }
        });
        jBox.appendChild(jSent);

        const jActions = document.createElement("div");
        jActions.className = "usage-judge-actions";
        const jFeedback = document.createElement("div");
        jFeedback.className = "usage-judge-feedback";
        jFeedback.hidden = true;

        let jSolved = false;
        [
          { label: "⭕ 用法正確", isRightChoice: true },
          { label: "❌ 用法錯誤", isRightChoice: false }
        ].forEach((choice) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "tf-btn";
          btn.textContent = choice.label;
          btn.addEventListener("click", () => {
            if (jSolved) return;
            const correct = choice.isRightChoice === useRight;
            if (correct) {
              jSolved = true;
              playTone("correct");
              btn.classList.add("is-correct");
              jFeedback.hidden = false;
              jFeedback.className = "usage-judge-feedback ok";
              jFeedback.textContent = useRight
                ? `🎉 判斷正確！這句正確使用了「${wordObj.word}」（${wordObj.en}）。`
                : `🎉 眼力好勁！這句用錯了！${wordObj.wrongUsage.reason}`;
              markMastered(item, "cards");
              statusEl.textContent = "✅ 已溫習";
              statusEl.className = "status-badge mastered";
            } else {
              playTone("wrong");
              btn.classList.add("is-wrong");
              jFeedback.hidden = false;
              jFeedback.className = "usage-judge-feedback err";
              jFeedback.textContent = useRight
                ? `💡 再睇真啲！其實這句「${wordObj.word}」（${wordObj.meaning}）用得啱喔！`
                : `💡 唔啱喔！${wordObj.wrongUsage.reason}`;
            }
          });
          jActions.appendChild(wrapChoiceRow(btn, choice.label));
        });

        jBox.appendChild(jActions);
        jBox.appendChild(jFeedback);
      }

      populateJudgeBox();
      card.appendChild(jBox);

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
      const wSpeakGroup = document.createElement("div");
      wSpeakGroup.style.display = "flex";
      wSpeakGroup.style.gap = "0.4rem";
      wSpeakGroup.appendChild(createSpeakBtn(wordObj.word, "🗣️ 粵語", promptBox));
      wSpeakGroup.appendChild(createMandarinSpeakBtn(wordObj.word, "🗣️ 普通話", promptBox));
      pHead.appendChild(wSpeakGroup);
      promptBox.appendChild(pHead);

      const pWord = document.createElement("div");
      pWord.className = "prompt-word";
      pWord.textContent = `${wordObj.word}（粵 ${wordObj.pinyin}｜普 ${wordObj.mandarinPinyin || ""}）`;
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
    } else if (item.kind === "icon") {
      let solved = false;
      const promptBox = document.createElement("div");
      promptBox.className = "prompt-box";
      const pHead = document.createElement("div");
      pHead.className = "inline-read-head";
      const pLabel = document.createElement("p");
      pLabel.className = "passage-title";
      pLabel.innerHTML = `<span class="quiz-direction-badge">圖示配對</span> 選出最能代表這個生詞的圖示：`;
      pHead.appendChild(pLabel);
      const wSpeakGroup = document.createElement("div");
      wSpeakGroup.style.display = "flex";
      wSpeakGroup.style.gap = "0.4rem";
      wSpeakGroup.appendChild(createSpeakBtn(wordObj.word, "🗣️ 粵語", promptBox));
      wSpeakGroup.appendChild(createMandarinSpeakBtn(wordObj.word, "🗣️ 普通話", promptBox));
      pHead.appendChild(wSpeakGroup);
      promptBox.appendChild(pHead);

      const pWord = document.createElement("div");
      pWord.className = "prompt-word";
      pWord.textContent = `${wordObj.word}（粵 ${wordObj.pinyin}｜普 ${wordObj.mandarinPinyin || ""}）`;
      promptBox.appendChild(pWord);
      stage.appendChild(promptBox);

      const distractors = shuffleArray(
        getDistractorPool(wordObj).filter((d) => d.icon && d.icon !== wordObj.icon)
      ).slice(0, 3);
      const options = shuffleArray([
        { icon: wordObj.icon, word: wordObj.word, isCorrect: true },
        ...distractors.map((d) => ({ icon: d.icon, word: d.word, isCorrect: false }))
      ]);

      const grid = document.createElement("div");
      grid.className = "icon-options-grid";
      const letters = ["A", "B", "C", "D"];
      options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "icon-choice-btn";
        btn.setAttribute("aria-label", `圖示選項 ${letters[idx]}`);
        const emojiSpan = document.createElement("span");
        emojiSpan.className = "icon-choice-emoji";
        emojiSpan.setAttribute("aria-hidden", "true");
        emojiSpan.textContent = opt.icon;
        const tagSpan = document.createElement("span");
        tagSpan.style.fontWeight = "800";
        tagSpan.style.color = "#475569";
        tagSpan.textContent = `選項 ${letters[idx]}`;
        btn.appendChild(emojiSpan);
        btn.appendChild(tagSpan);

        btn.addEventListener("click", () => {
          if (solved) return;
          if (opt.isCorrect) {
            solved = true;
            playTone("correct");
            btn.classList.add("is-correct");
            markMastered(item, "icon");
            statusEl.textContent = "⭐ 已過關";
            statusEl.className = "status-badge mastered";
            showFeedback(true, `🎉 揀啱圖示啦！${wordObj.icon} 代表「${wordObj.word}」（${wordObj.en}）：${wordObj.meaning}`);
          } else {
            recordMistake(wordObj.id);
            playTone("wrong");
            btn.classList.add("is-wrong");
            showFeedback(false, `💡 呢個圖示代表「${opt.word}」喔！提示：「${wordObj.word}」意思是「${wordObj.meaning}」。`);
          }
        });
        grid.appendChild(wrapChoiceRow(btn, `選項 ${letters[idx]}`));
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
    } else if (item.kind === "icon") {
      let solved = false;
      const promptBox = document.createElement("div");
      promptBox.className = "prompt-box";
      const pHead = document.createElement("div");
      pHead.className = "inline-read-head";
      const pLabel = document.createElement("p");
      pLabel.className = "passage-title";
      pLabel.innerHTML = `<span class="quiz-direction-badge">圖示配對</span> 選出最能代表這個生詞的圖示：`;
      pHead.appendChild(pLabel);
      const wSpeakGroup = document.createElement("div");
      wSpeakGroup.style.display = "flex";
      wSpeakGroup.style.gap = "0.4rem";
      wSpeakGroup.appendChild(createSpeakBtn(wordObj.word, "🗣️ 粵語", promptBox));
      wSpeakGroup.appendChild(createMandarinSpeakBtn(wordObj.word, "🗣️ 普通話", promptBox));
      pHead.appendChild(wSpeakGroup);
      promptBox.appendChild(pHead);

      const pWord = document.createElement("div");
      pWord.className = "prompt-word";
      pWord.textContent = `${wordObj.word}（粵 ${wordObj.pinyin}｜普 ${wordObj.mandarinPinyin || ""}）`;
      promptBox.appendChild(pWord);
      stage.appendChild(promptBox);

      const distractors = shuffleArray(
        getDistractorPool(wordObj).filter((d) => d.icon && d.icon !== wordObj.icon)
      ).slice(0, 3);
      const options = shuffleArray([
        { icon: wordObj.icon, word: wordObj.word, isCorrect: true },
        ...distractors.map((d) => ({ icon: d.icon, word: d.word, isCorrect: false }))
      ]);

      const grid = document.createElement("div");
      grid.className = "icon-options-grid";
      const letters = ["A", "B", "C", "D"];
      options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "icon-choice-btn";
        btn.setAttribute("aria-label", `圖示選項 ${letters[idx]}`);
        const emojiSpan = document.createElement("span");
        emojiSpan.className = "icon-choice-emoji";
        emojiSpan.setAttribute("aria-hidden", "true");
        emojiSpan.textContent = opt.icon;
        const tagSpan = document.createElement("span");
        tagSpan.style.fontWeight = "800";
        tagSpan.style.color = "#475569";
        tagSpan.textContent = `選項 ${letters[idx]}`;
        btn.appendChild(emojiSpan);
        btn.appendChild(tagSpan);

        btn.addEventListener("click", () => {
          if (solved) return;
          if (opt.isCorrect) {
            solved = true;
            playTone("correct");
            btn.classList.add("is-correct");
            markMastered(item, "icon");
            statusEl.textContent = "⭐ 已過關";
            statusEl.className = "status-badge mastered";
            showFeedback(true, `🎉 揀啱圖示啦！${wordObj.icon} 代表「${wordObj.word}」（${wordObj.en}）：${wordObj.meaning}`);
          } else {
            recordMistake(wordObj.id);
            playTone("wrong");
            btn.classList.add("is-wrong");
            showFeedback(false, `💡 呢個圖示代表「${opt.word}」喔！提示：「${wordObj.word}」意思是「${wordObj.meaning}」。`);
          }
        });
        grid.appendChild(wrapChoiceRow(btn, `選項 ${letters[idx]}`));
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
      ? "🌐 範圍：六課 105 詞大混戰（點按只限本課）"
      : "🌐 範圍：只限本課（點按切換六課混戰）";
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
