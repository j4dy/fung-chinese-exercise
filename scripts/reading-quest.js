(function () {
  "use strict";

  const STORAGE_KEY = "fung_p6_reading_quest_v1";
  const SOUND_KEY = "fung_chinese_sound_enabled";

  const MODES = {
    evidence: {
      heading: "🔍 第一招：審題搵證據",
      desc: "先睇問題關鍵字，再在短文點出「證據句子」，不用靠估！"
    },
    pronoun: {
      heading: "🔗 第二招：代詞追蹤器",
      desc: "搞清「他、她、它、這件事、其、此」究竟代表誰，再長嘅句子都唔會睇錯！"
    },
    logic: {
      heading: "🌉 第三招：關聯詞邏輯橋",
      desc: "分清「雖然…但是」、「之所以…是因為」、「除非…否則」，避開轉折陷阱！"
    },
    summary: {
      heading: "🧩 第四招：段意與排順序",
      desc: "排好故事順序（起因→經過→結果），再捉出真正段意同作者感受！"
    }
  };

  const DATA = {
    evidence: [
      {
        id: "ev1",
        genre: "記敘文",
        title: "暴雨下的雨傘",
        sentences: [
          "放學時突然下起滂沱大雨，操場上積滿了水窪。",
          "志明正發愁沒有帶雨傘，好朋友家豪卻主動把自己的雨傘遞給他。",
          "原來家豪的爸爸已經開車到校門口接他，所以他不需要用傘。",
          "志明接過雨傘時，心裏感到一陣溫暖。"
        ],
        questionHtml: "志明<span class=\"kw-badge\">為什麼</span>能借到家豪的雨傘？",
        questionPlain: "志明為什麼能借到家豪的雨傘？",
        evidenceIndex: 2,
        options: [
          "因為家豪的爸爸開車來接他，他不需要用傘。",
          "因為志明用零用錢向家豪買了那把雨傘。",
          "因為家豪忘記了帶書包，要留在學校。",
          "因為老師要求家豪把雨傘借給志明。"
        ],
        correct: 0,
        explain: "審題關鍵字是「為什麼」。第 3 句寫明「原來家豪的爸爸已經開車到校門口接他，所以他不需要用傘」。"
      },
      {
        id: "ev2",
        genre: "說明文",
        title: "香港的郊野公園",
        sentences: [
          "香港雖然高樓大廈林立，但其實約有四成的土地屬於郊野公園。",
          "郊野公園不僅為市民提供遠足和野餐的好去處，更是許多野生動物的家園。",
          "為了保護大自然，遊人必須遵守「自己垃圾自己帶走」的守則。",
          "只要大家愛護環境，郊野的綠意就能一直保存下去。"
        ],
        questionHtml: "根據短文，遊人在郊野公園<span class=\"kw-badge\">必須遵守什麼守則</span>？",
        questionPlain: "根據短文，遊人在郊野公園必須遵守什麼守則？",
        evidenceIndex: 2,
        options: [
          "必須自己垃圾自己帶走。",
          "不能在郊野公園內遠足或野餐。",
          "必須帶同野生動物一起回家。",
          "每天都要去郊野公園種樹。"
        ],
        correct: 0,
        explain: "關鍵字是「必須遵守什麼守則」，第 3 句直接寫明「自己垃圾自己帶走」。"
      },
      {
        id: "ev3",
        genre: "實用文（通告）",
        title: "圖書館閱讀週通告",
        sentences: [
          "本校將於下星期一至五舉辦「書海漫遊閱讀週」，鼓勵同學多讀好書。",
          "活動期間，圖書館每日午息都會舉行「好書分享會」，歡迎自由參加。",
          "凡於星期五前借閱滿三本圖書的同學，均可獲贈精美書籤一張。",
          "請各班同學保持安靜，並愛護借閱的圖書。"
        ],
        questionHtml: "同學要<span class=\"kw-badge\">怎樣做</span>才能獲得精美書籤？",
        questionPlain: "同學要怎樣做才能獲得精美書籤？",
        evidenceIndex: 2,
        options: [
          "在星期五前借閱滿三本圖書。",
          "在好書分享會上大聲朗讀。",
          "每日午息都留在課室睡覺。",
          "捐贈三本圖書給學校圖書館。"
        ],
        correct: 0,
        explain: "看到「獲得精美書籤」，第 3 句清楚寫著「凡於星期五前借閱滿三本圖書的同學，均可獲贈精美書籤一張」。"
      },
      {
        id: "ev4",
        genre: "說明文",
        title: "仙人掌的秘密",
        sentences: [
          "沙漠氣候乾燥炎熱，一般植物很難在這種環境下生存。",
          "仙人掌為了減少水分蒸發，把葉片演化成細小的針刺。",
          "同時，它肥厚的綠色莖部能像海綿一樣儲存大量水分。",
          "這些特別的構造，讓仙人掌成為沙漠中的生命奇蹟。"
        ],
        questionHtml: "仙人掌把葉片變成針刺有<span class=\"kw-badge\">什麼作用</span>？",
        questionPlain: "仙人掌把葉片變成針刺有什麼作用？",
        evidenceIndex: 1,
        options: [
          "為了減少水分蒸發。",
          "為了吸引小鳥來築巢。",
          "為了讓沙漠變得更綠。",
          "為了像海綿一樣吸收陽光。"
        ],
        correct: 0,
        explain: "第 2 句指出「為了減少水分蒸發，把葉片演化成細小的針刺」。不要跟第 3 句莖部「儲存水分」混淆！"
      },
      {
        id: "ev5",
        genre: "說明文",
        title: "睡眠與記憶",
        sentences: [
          "不少小六同學為了溫習默書和測驗，常常熬夜到深夜才睡覺。",
          "其實，大腦在我們熟睡時，會把白天學到的知識整理並儲存在長期記憶中。",
          "如果睡眠不足，大腦便無法好好整理資料，第二天上課時反而更容易忘記。",
          "因此，保持充足睡眠才是提升學習效率的好方法。"
        ],
        questionHtml: "大腦在我們熟睡時<span class=\"kw-badge\">會做什麼</span>？",
        questionPlain: "大腦在我們熟睡時會做什麼？",
        evidenceIndex: 1,
        options: [
          "會把白天學到的知識整理並儲存在長期記憶中。",
          "會把所有默書內容全部刪除。",
          "會令我們第二天上課完全睡著。",
          "會停止運作，直到天亮才醒來。"
        ],
        correct: 0,
        explain: "第 2 句直接回答了「大腦在我們熟睡時」的工作：整理知識並儲存在長期記憶中。"
      },
      {
        id: "ev6",
        genre: "說明文",
        title: "八達通的小知識",
        sentences: [
          "八達通於一九九七年正式推出，最初主要用於乘搭港鐵、巴士等公共交通工具。",
          "由於使用方便，只需要輕輕一拍就能完成付款，很快便普及到全港。",
          "時至今日，市民在便利店購物、學校點名甚至屋苑拍卡開門都會用到它。",
          "這張小小的卡片，已經成為香港人日常生活中不可或缺的幫手。"
        ],
        questionHtml: "八達通在<span class=\"kw-badge\">剛推出時</span>主要用於什麼？",
        questionPlain: "八達通在剛推出時主要用於什麼？",
        evidenceIndex: 0,
        options: [
          "乘搭港鐵、巴士等公共交通工具。",
          "在學校點名和借書。",
          "在便利店購買零食。",
          "屋苑拍卡開門。"
        ],
        correct: 0,
        explain: "審題要看清時間關鍵字「剛推出時（最初）」！第 1 句寫「最初主要用於乘搭港鐵、巴士等公共交通工具」。"
      }
    ],
    pronoun: [
      {
        id: "pr1",
        genre: "動物／物件（它）",
        before: "妹妹在公園撿到一隻受傷的小麻雀，便用小紙盒裝好帶回家。媽媽幫小麻雀包紮好翅膀後，妹妹每天都細心餵食，希望",
        target: "它",
        after: "能早日康復飛回藍天。",
        question: "藍框中的「它」是指什麼？",
        options: ["受傷的小麻雀", "小紙盒", "妹妹的翅膀", "藍天"],
        correct: 0,
        explain: "把「受傷的小麻雀」代進去：「希望受傷的小麻雀能早日康復飛回藍天」，完全通順！"
      },
      {
        id: "pr2",
        genre: "事件（這件事）",
        before: "上星期學校舉辦了「無膠樽日」，鼓勵同學自備水壺。雖然一開始有些同學覺得重，但大家慢慢習慣了。",
        target: "這件事",
        after: "令全校一星期內減少了超過五百個膠樽垃圾。",
        question: "藍框中的「這件事」是指什麼？",
        options: [
          "學校舉辦「無膠樽日」並自備水壺",
          "同學覺得水壺太重",
          "同學把膠樽帶回家",
          "學校派發了五百個水壺"
        ],
        correct: 0,
        explain: "「這件事」通常指前面整件行動——舉辦「無膠樽日」鼓勵同學自備水壺。"
      },
      {
        id: "pr3",
        genre: "物件線索（那份禮物）",
        before: "爺爺七十大壽那天，爸爸買了一隻名貴手錶，而小明則親手畫了一張全家福賀卡。爺爺收到後，把",
        target: "那份特別的禮物",
        after: "小心翼翼地貼在客廳最當眼的位置。",
        question: "藍框中的「那份特別的禮物」是指什麼？",
        options: ["小明親手畫的全家福賀卡", "爸爸買的名貴手錶", "七十大壽的蛋糕", "客廳的相框"],
        correct: 0,
        explain: "留意動詞線索「貼在客廳最當眼的位置」！手錶不能貼在牆上，只有「全家福賀卡」才可以貼！"
      },
      {
        id: "pr4",
        genre: "書面代詞（其）",
        before: "這座古老的鐘樓已有過百年歷史，雖然外牆有些斑駁，但",
        target: "其",
        after: "頂部的銅鐘至今仍能準時響起清脆的鐘聲。",
        question: "藍框中的「其」是指什麼？",
        options: ["這座古老的鐘樓", "過百年歷史", "外牆的油漆", "清脆的鐘聲"],
        correct: 0,
        explain: "「其」在書面語常解作「它的」，代進去就是「這座古老鐘樓頂部的銅鐘」。"
      },
      {
        id: "pr5",
        genre: "對比代詞（後者）",
        before: "圖書館裏有故事書和百科全書兩類書籍。故事書能帶我們進入奇幻世界，百科全書則能解答生活疑問。小軒比較喜歡",
        target: "後者",
        after: "，因為他最愛研究恐龍和太空的知識。",
        question: "藍框中的「後者」是指什麼？",
        options: ["百科全書", "故事書", "奇幻世界", "圖書館"],
        correct: 0,
        explain: "先提「故事書」（前者），後提「百科全書」（後者）。而且後面提到恐龍和太空知識，正是百科全書！"
      },
      {
        id: "pr6",
        genre: "書面代詞（此）",
        before: "科學家發現，每天堅持做三十分鐘帶氧運動，能有效增強心肺功能。正因如",
        target: "此",
        after: "，醫生經常建議小朋友少坐多動。",
        question: "「正因如此」中的「此」是指什麼？",
        options: [
          "每天做三十分鐘帶氧運動能增強心肺功能",
          "小朋友每天都坐在沙發上",
          "醫生的身體很健康",
          "科學家喜歡做運動"
        ],
        correct: 0,
        explain: "「正因如此」＝「正因為前面說的這個原因」，即運動能增強心肺功能。"
      }
    ],
    logic: [
      {
        id: "lg1",
        genre: "轉折關係",
        left: "（　　）外面刮着大風、下着大雨，",
        right: "（　　）消防員依然堅守崗位，協助市民疏散。",
        options: ["雖然……但是……", "因為……所以……", "不但……而且……", "只要……就……"],
        correct: 0,
        explain: "「大風大雨」和「依然堅守崗位」意思相反／出乎意料，屬於轉折關係，要用「雖然……但是……」。"
      },
      {
        id: "lg2",
        genre: "因果倒裝",
        left: "（　　）家軒能獲得朗誦比賽冠軍，",
        right: "（　　）他每天都對着鏡子苦練發音和表情。",
        options: ["之所以……是因為……", "雖然……但是……", "即使……也……", "寧可……也不……"],
        correct: 0,
        explain: "前半句講「結果（奪冠）」，後半句講「原因（每天苦練）」，先果後因要用「之所以……是因為……」。"
      },
      {
        id: "lg3",
        genre: "遞進關係",
        left: "這本百科全書（　　）插圖精美，",
        right: "（　　）內容淺白易懂，非常適合小學生閱讀。",
        options: ["不但……而且……", "雖然……但是……", "除非……否則……", "不是……而是……"],
        correct: 0,
        explain: "「插圖精美」加上更進一步的優點「內容淺白易懂」，屬於遞進關係，用「不但……而且……」。"
      },
      {
        id: "lg4",
        genre: "必要條件",
        left: "（　　）每天堅持閲讀並多做筆記，",
        right: "（　　）能真正提升寫作和理解能力。",
        options: ["只有……才……", "雖然……但是……", "因為……所以……", "無論……都……"],
        correct: 0,
        explain: "強調「必須具備這個重要條件」才能達成結果，要用「只有……才……」。"
      },
      {
        id: "lg5",
        genre: "條件警告",
        left: "（　　）我們現在開始珍惜水資源，",
        right: "（　　）將來地球可能會面臨嚴重缺水危機。",
        options: ["除非……否則……", "雖然……但是……", "不但……而且……", "之所以……是因為……"],
        correct: 0,
        explain: "「除非（做這件事），否則（會有壞後果）」，這組關聯詞在說明文和議論文非常常見！"
      },
      {
        id: "lg6",
        genre: "並列取捨",
        left: "他今次測驗失利，（　　）因為題目太難，",
        right: "（　　）因為審題時太心急看漏了關鍵字。",
        options: ["不是……而是……", "不但……而且……", "如果……就……", "既然……就……"],
        correct: 0,
        explain: "否定第一個原因「題目太難」，肯定真正原因「看漏關鍵字」，要用「不是……而是……」。"
      }
    ],
    summary: [
      {
        id: "sm1",
        kind: "sequence",
        genre: "段落排順序（記敘文）",
        sentencesInOrder: [
          "星期天早上，子朗發現家裏的盆栽葉子都垂了下來。",
          "他想起自己已經三天忘記澆水，心裏十分內疚。",
          "於是他連忙裝了一壺清水，細心地淋在泥土上。",
          "到了傍晚，盆栽終於重新挺直了腰桿，恢復生氣。"
        ],
        explain: "先發現問題（葉子垂下）➜ 找出原因（忘記澆水）➜ 採取行動（淋水）➜ 看到結果（恢復生氣）。"
      },
      {
        id: "sm2",
        kind: "idea",
        genre: "段意概括（說明文）",
        passage: "香港的濕地公園不僅有大片紅樹林，還棲息着彈塗魚、招潮蟹和各種候鳥。每年冬天，許多珍貴的黑臉琵鷺都會飛來這裏過冬。為了讓市民認識自然生態，公園內更設有觀鳥屋和展覽館。",
        question: "這一段主要說明什麼？",
        options: [
          "香港濕地公園擁有豐富的生態環境，並提供認識自然的設施。",
          "黑臉琵鷺是香港唯一一種候鳥。",
          "彈塗魚喜歡在展覽館裏游泳。",
          "香港市民冬天只會去濕地公園。"
        ],
        correct: 0,
        explain: "選項 A 包容了全段重點：豐富動植物（紅樹林、彈塗魚、候鳥）＋ 設施（觀鳥屋、展覽館）。"
      },
      {
        id: "sm3",
        kind: "sequence",
        genre: "段落排順序（說明文）",
        sentencesInOrder: [
          "製作環保酵素其實非常簡單，只需準備果皮、黑糖和清水。",
          "首先，把切碎的果皮與黑糖、清水按比例放進膠樽內。",
          "接着，把瓶蓋扭緊，並在最初一個月每天打開一次放氣。",
          "三個月後，果皮發酵完成，便成為天然的清潔劑了。"
        ],
        explain: "步驟類文章線索很明顯：「準備材料」➜「首先」➜「接着」➜「三個月後（完成）」。"
      },
      {
        id: "sm4",
        kind: "idea",
        genre: "作者主旨（記敘抒情）",
        passage: "搬家前最後一晚，我撫摸着書桌上一道道舊刮痕。那是小學一年級寫錯字時用力擦出來的，也是三年級做手工時留下的印記。雖然明天我就要換一張全新的大書桌，但這張舊書桌陪我長大的點滴，我永遠不會忘記。",
        question: "作者寫這段話，主要想表達什麼感情？",
        options: [
          "對陪伴自己成長的舊書桌充滿懷念與不捨之情。",
          "嫌棄舊書桌太多刮痕，急不及待想丟掉它。",
          "後悔一年級時寫錯太多字。",
          "炫耀家裏明天要買一張很貴的新書桌。"
        ],
        correct: 0,
        explain: "留意最後一句點題：「陪我長大的點滴，我永遠不會忘記」，表達的是懷念與不捨。"
      },
      {
        id: "sm5",
        kind: "idea",
        genre: "合理推論（必考題型）",
        passage: "這間老字號茶樓每天清晨五點半就開門，許多街坊都會來「一盅兩件」。老闆陳伯堅持所有點心都是人手即叫即蒸，絕不用機器代替，所以高峰時段客人往往要等二十分鐘以上，但店外依然天天大排長龍。",
        question: "從這段話可以合理推論出什麼？",
        options: [
          "客人覺得點心味道好、值得等待，所以願意排隊。",
          "陳伯的茶樓人手不足，經常忘記開門。",
          "街坊只是喜歡在清晨五點半站在店外聊天。",
          "機器蒸的點心比人手做的更受歡迎。"
        ],
        correct: 0,
        explain: "要等二十分鐘以上卻依然「天天大排長龍」，合理推論就是點心質素高，客人覺得值得等！"
      },
      {
        id: "sm6",
        kind: "idea",
        genre: "分辨事實與意見",
        passage: "【甲】香港太空館的蛋形天象廳於一九八〇年啟用，是香港著名的地標之一。【乙】我認為太空館的展覽設計得十分有趣，是全香港最值得參觀的博物館！",
        question: "關於【甲】和【乙】兩句，哪一項描述正確？",
        options: [
          "【甲】是客觀事實，【乙】是作者的個人意見。",
          "【甲】是個人意見，【乙】是客觀事實。",
          "【甲】和【乙】都是無法查證的假消息。",
          "作者認為太空館一點都不有趣。"
        ],
        correct: 0,
        explain: "「一九八〇年啟用」是可以查證的事實；「我認為……十分有趣、最值得參觀」帶有個人感受，屬於個人意見！"
      }
    ]
  };

  let state = {
    mode: "evidence",
    index: 0,
    streak: 0,
    rulerOn: false,
    autoRead: true,
    focusedLine: 0,
    mastered: loadProgress()
  };

  let speechToken = 0;

  let audioCtx = null;

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.mastered));
    } catch {
      // ignore
    }
  }

  function isSoundOn() {
    try {
      const raw = localStorage.getItem(SOUND_KEY);
      return raw === null ? true : raw === "true";
    } catch {
      return true;
    }
  }

  function setSoundOn(val) {
    try {
      localStorage.setItem(SOUND_KEY, String(Boolean(val)));
    } catch {
      // ignore
    }
  }

  function playTone(type) {
    if (!isSoundOn()) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    const now = audioCtx.currentTime;

    if (type === "correct") {
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        gain.gain.setValueAtTime(0.001, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.14, now + i * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.22);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.24);
      });
    } else if (type === "wrong") {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(280, now);
      osc.frequency.exponentialRampToValueAtTime(210, now + 0.18);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.22);
    } else {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(440, now);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
    }
  }

  function getCantoneseVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const norm = (s) => (s || "").toLowerCase();
    return (
      voices.find((v) => norm(v.lang) === "zh-hk" || norm(v.lang) === "zh_hk" || norm(v.lang) === "yue-hk") ||
      voices.find((v) => norm(v.lang).includes("hk") || norm(v.lang).includes("yue")) ||
      voices.find((v) => /cantonese|粵語|sinji|tracy|danny|hiugaai|hiumaan|wanlung|hong kong/i.test(v.name)) ||
      voices.find((v) => norm(v.lang).startsWith("zh-tw")) ||
      voices.find((v) => norm(v.lang).startsWith("zh")) ||
      null
    );
  }

  if ("speechSynthesis" in window && typeof window.speechSynthesis.addEventListener === "function") {
    window.speechSynthesis.addEventListener("voiceschanged", () => {
      getCantoneseVoice();
    });
  }

  function setSpeakingUI(isSpeaking) {
    const stopBtn = document.getElementById("rq-stop-speak-btn");
    if (stopBtn) stopBtn.hidden = !isSpeaking;
    if (!isSpeaking) {
      document.querySelectorAll(".sentence-line.reading-now").forEach((el) => {
        el.classList.remove("reading-now");
      });
    }
  }

  function stopSpeaking() {
    speechToken += 1;
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingUI(false);
  }

  function speakQueue(segments) {
    if (!("speechSynthesis" in window) || !segments || !segments.length) return;
    stopSpeaking();
    const myToken = speechToken;
    const hkVoice = getCantoneseVoice();
    let idx = 0;

    function next() {
      if (myToken !== speechToken || idx >= segments.length) {
        if (myToken === speechToken) setSpeakingUI(false);
        return;
      }
      const seg = segments[idx];
      idx += 1;

      document.querySelectorAll(".sentence-line.reading-now").forEach((el) => {
        el.classList.remove("reading-now");
      });
      if (typeof seg.lineIndex === "number") {
        const lines = document.querySelectorAll(".sentence-line");
        if (lines[seg.lineIndex]) {
          lines[seg.lineIndex].classList.add("reading-now");
        }
      }

      const utter = new SpeechSynthesisUtterance(seg.text);
      if (hkVoice) utter.voice = hkVoice;
      utter.lang = "zh-HK";
      utter.rate = 0.9;
      utter.onend = () => next();
      utter.onerror = () => next();
      setSpeakingUI(true);
      window.speechSynthesis.speak(utter);
    }

    next();
  }

  function speakText(text) {
    if (!text) return;
    speakQueue([{ text }]);
  }

  function buildCurrentReadalongSegments() {
    const item = DATA[state.mode][state.index];
    if (state.mode === "evidence") {
      const segs = [{ text: `${item.title}。` }];
      item.sentences.forEach((s, idx) => segs.push({ text: s, lineIndex: idx }));
      segs.push({ text: `問題：${item.questionPlain}` });
      return segs;
    }
    if (state.mode === "pronoun") {
      return [{ text: `${item.before}${item.target}${item.after} 問題：${item.question}` }];
    }
    if (state.mode === "logic") {
      const clean = (s) => s.replace(/（\s*）/g, "……");
      return [{ text: `${clean(item.left)}${clean(item.right)} 請選出正確的關聯詞。` }];
    }
    if (item.kind === "sequence") {
      return [{ text: "請按順序排列以下句子：" + item.sentencesInOrder.join(" ") }];
    }
    return [{ text: `${item.passage} 問題：${item.question}` }];
  }

  function readCurrentQuest() {
    speakQueue(buildCurrentReadalongSegments());
  }

  function spawnConfetti() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layer = document.getElementById("confetti-layer");
    const icons = ["⭐", "🎉", "✨", "🌟", "👏"];
    for (let i = 0; i < 14; i++) {
      const span = document.createElement("span");
      span.className = "confetti-piece";
      span.textContent = icons[i % icons.length];
      span.style.left = `${Math.random() * 92 + 4}%`;
      span.style.animationDelay = `${Math.random() * 0.25}s`;
      layer.appendChild(span);
      setTimeout(() => span.remove(), 1600);
    }
  }

  function trackGA(eventName, params) {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params);
    }
  }

  function shuffleOptions(options, correctIdx) {
    const arr = options.map((text, idx) => ({ text, isCorrect: idx === correctIdx }));
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function markMastered(id) {
    if (!state.mastered.includes(id)) {
      state.mastered.push(id);
      saveProgress();
      spawnConfetti();
      trackGA("reading_quest_mastered", {
        quest_id: id,
        mode: state.mode,
        total_mastered: state.mastered.length
      });
    }
    state.streak += 1;
    updateStats();
    renderLevelStrip();
  }

  function updateStats() {
    const total = 24;
    const count = state.mastered.length;
    document.getElementById("rq-mastered-count").textContent = count;
    document.getElementById("rq-mastered-bar").style.width = `${Math.round((count / total) * 100)}%`;
    document.getElementById("rq-streak").textContent = state.streak;

    Object.keys(DATA).forEach((m) => {
      const doneInMode = DATA[m].filter((item) => state.mastered.includes(item.id)).length;
      const el = document.getElementById(`count-${m}`);
      if (el) el.textContent = `${doneInMode}/${DATA[m].length}`;
    });
  }

  function renderLevelStrip() {
    const list = DATA[state.mode];
    const strip = document.getElementById("rq-level-strip");
    strip.innerHTML = "";
    list.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const done = state.mastered.includes(item.id);
      btn.className = "level-pill" + (idx === state.index ? " active" : "") + (done ? " done" : "");
      btn.textContent = `${done ? "⭐ " : ""}${idx + 1}`;
      btn.setAttribute("aria-label", `第 ${idx + 1} 關${done ? "（已破關）" : ""}`);
      btn.addEventListener("click", () => {
        playTone("tap");
        state.index = idx;
        renderQuest();
      });
      strip.appendChild(btn);
    });
  }

  function showFeedback(ok, text) {
    const fb = document.getElementById("rq-feedback");
    fb.className = "feedback-box " + (ok ? "ok" : "err");
    fb.textContent = text;
    fb.hidden = false;
    if (ok && state.autoRead) {
      setTimeout(() => speakText(text), 260);
    }
  }

  function hideFeedback() {
    const fb = document.getElementById("rq-feedback");
    fb.hidden = true;
    fb.textContent = "";
  }

  function renderQuest() {
    const list = DATA[state.mode];
    const item = list[state.index];
    const done = state.mastered.includes(item.id);

    document.getElementById("rq-mode-heading").textContent = MODES[state.mode].heading;
    document.getElementById("rq-mode-desc").textContent = MODES[state.mode].desc;
    document.getElementById("rq-ruler-btn").hidden = state.mode !== "evidence";

    document.getElementById("rq-genre").textContent = item.genre;
    document.getElementById("rq-num").textContent = `#${state.index + 1} / ${list.length}`;
    const statusEl = document.getElementById("rq-status");
    statusEl.textContent = done ? "⭐ 已破關" : "待挑戰";
    statusEl.className = "status-badge" + (done ? " mastered" : "");

    hideFeedback();

    const stage = document.getElementById("rq-stage");
    stage.innerHTML = "";

    if (state.mode === "evidence") {
      renderEvidenceStage(stage, item, statusEl);
    } else if (state.mode === "pronoun") {
      renderPronounStage(stage, item, statusEl);
    } else if (state.mode === "logic") {
      renderLogicStage(stage, item, statusEl);
    } else if (state.mode === "summary") {
      renderSummaryStage(stage, item, statusEl);
    }

    document.getElementById("rq-prev-btn").disabled = state.index === 0;
    document.getElementById("rq-next-btn").textContent =
      state.index === list.length - 1 ? "進入下一招 ➡️" : "下一關 ➡️";

    renderLevelStrip();
    updateStats();

    stopSpeaking();
    if (state.autoRead) {
      readCurrentQuest();
    }
  }

  function createSpeakBtn(textToSpeak, shortLabel) {
    const sBtn = document.createElement("button");
    sBtn.type = "button";
    sBtn.className = "speak-chip-btn";
    sBtn.textContent = shortLabel || "🗣️ 讀";
    sBtn.setAttribute("aria-label", `粵語朗讀：${textToSpeak}`);
    sBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      speakText(textToSpeak);
    });
    return sBtn;
  }

  function wrapChoiceRow(mainBtn, textToSpeak) {
    const row = document.createElement("div");
    row.className = "choice-row";
    row.appendChild(mainBtn);
    row.appendChild(createSpeakBtn(textToSpeak));
    return row;
  }

  function renderEvidenceStage(stage, item, statusEl) {
    let step1Done = false;
    let step2Done = false;
    state.focusedLine = 0;

    const qBox = document.createElement("div");
    qBox.className = "question-box";
    const qHead = document.createElement("div");
    qHead.className = "inline-read-head";
    const qH3 = document.createElement("h3");
    qH3.innerHTML = item.questionHtml;
    qHead.appendChild(qH3);
    qHead.appendChild(createSpeakBtn(item.questionPlain));
    qBox.appendChild(qHead);
    const qHint = document.createElement("p");
    qHint.className = "hint-text";
    qHint.id = "ev-hint";
    qHint.textContent = "第一步：請直接在下面短文中，點出能回答問題的「證據句子」！";
    qBox.appendChild(qHint);
    stage.appendChild(qBox);

    const pBox = document.createElement("div");
    pBox.className = "passage-box";
    const titleHead = document.createElement("div");
    titleHead.className = "inline-read-head";
    const titleEl = document.createElement("p");
    titleEl.className = "passage-title";
    titleEl.textContent = `《${item.title}》`;
    titleHead.appendChild(titleEl);
    titleHead.appendChild(createSpeakBtn(item.title));
    pBox.appendChild(titleHead);

    const step2Box = document.createElement("div");
    step2Box.className = "question-box";
    step2Box.hidden = true;
    step2Box.innerHTML = `<h3>第二步：搵啱證據啦！根據這句，哪個才是正確答案？</h3><div class="options-grid" id="ev-opts"></div>`;

    item.sentences.forEach((sent, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sentence-line" + (state.rulerOn && idx === state.focusedLine ? " focused-line" : "");
      btn.textContent = `${idx + 1}. ${sent}`;
      btn.addEventListener("click", () => {
        if (state.rulerOn) {
          state.focusedLine = idx;
          pBox.querySelectorAll(".sentence-line").forEach((el, i) => {
            el.classList.toggle("focused-line", i === idx);
          });
        }
        if (step1Done) return;
        if (idx === item.evidenceIndex) {
          step1Done = true;
          playTone("correct");
          btn.classList.add("evidence-correct");
          document.getElementById("ev-hint").textContent = "已鎖定證據句！請看下面第二步選出答案。";
          showFeedback(true, "✅ 搵啱證據句啦！現在完成第二步選出答案！");
          step2Box.hidden = false;

          const optsGrid = step2Box.querySelector("#ev-opts");
          shuffleOptions(item.options, item.correct).forEach((opt) => {
            const optBtn = document.createElement("button");
            optBtn.type = "button";
            optBtn.className = "option-btn";
            optBtn.textContent = opt.text;
            optBtn.addEventListener("click", () => {
              if (step2Done) return;
              if (opt.isCorrect) {
                step2Done = true;
                playTone("correct");
                optBtn.classList.add("is-correct");
                markMastered(item.id);
                statusEl.textContent = "⭐ 已破關";
                statusEl.className = "status-badge mastered";
                showFeedback(true, `🎉 破關成功！${item.explain}`);
              } else {
                state.streak = 0;
                updateStats();
                playTone("wrong");
                optBtn.classList.add("is-wrong");
                showFeedback(false, "💡 差少少！再對照一下上面綠色highlight的證據句喔。");
              }
            });
            optsGrid.appendChild(wrapChoiceRow(optBtn, opt.text));
          });
        } else {
          state.streak = 0;
          updateStats();
          playTone("wrong");
          btn.classList.add("evidence-wrong");
          setTimeout(() => btn.classList.remove("evidence-wrong"), 650);
          showFeedback(false, "🔎 這句還沒有直接回答問題喔，再睇清楚黃色關鍵字試試！");
        }
      });
      pBox.appendChild(wrapChoiceRow(btn, sent));
    });

    stage.appendChild(pBox);
    stage.appendChild(step2Box);
  }

  function renderPronounStage(stage, item, statusEl) {
    let solved = false;
    const pBox = document.createElement("div");
    pBox.className = "passage-box";
    const pHead = document.createElement("div");
    pHead.className = "inline-read-head";
    const pTitle = document.createElement("p");
    pTitle.className = "passage-title";
    pTitle.textContent = "閱讀短文";
    pHead.appendChild(pTitle);
    const readTools = document.createElement("div");
    readTools.style.display = "flex";
    readTools.style.gap = "0.4rem";
    readTools.appendChild(createSpeakBtn(item.target, `🗣️ 讀「${item.target}」`));
    readTools.appendChild(createSpeakBtn(`${item.before}${item.target}${item.after}`, "🗣️ 讀整段"));
    pHead.appendChild(readTools);
    pBox.appendChild(pHead);

    const pBody = document.createElement("div");
    pBody.innerHTML = `${item.before}<span id="pr-slot" class="pronoun-pill">${item.target}</span>${item.after}`;
    pBox.appendChild(pBody);
    stage.appendChild(pBox);

    const qBox = document.createElement("div");
    qBox.className = "question-box";
    const qHead = document.createElement("div");
    qHead.className = "inline-read-head";
    const qH3 = document.createElement("h3");
    qH3.textContent = item.question;
    qHead.appendChild(qH3);
    qHead.appendChild(createSpeakBtn(item.question));
    qBox.appendChild(qHead);
    const optsGrid = document.createElement("div");
    optsGrid.className = "options-grid";
    qBox.appendChild(optsGrid);
    stage.appendChild(qBox);

    shuffleOptions(item.options, item.correct).forEach((opt) => {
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
          const slot = document.getElementById("pr-slot");
          slot.classList.add("resolved");
          slot.textContent = `${item.target}（＝${opt.text}）`;
          markMastered(item.id);
          statusEl.textContent = "⭐ 已破關";
          statusEl.className = "status-badge mastered";
          showFeedback(true, `🎉 追蹤成功！${item.explain}`);
        } else {
          state.streak = 0;
          updateStats();
          playTone("wrong");
          btn.classList.add("is-wrong");
          showFeedback(false, `🤔 把「${opt.text}」代入去讀一次，好像唔太合理喔，再揀過！`);
        }
      });
      optsGrid.appendChild(wrapChoiceRow(btn, opt.text));
    });
  }

  function renderLogicStage(stage, item, statusEl) {
    let solved = false;
    const clean = (s) => s.replace(/（\s*）/g, "……");

    const bridgeWrap = document.createElement("div");
    bridgeWrap.className = "bridge-wrap";

    const leftIsland = document.createElement("div");
    leftIsland.className = "bridge-island";
    const leftHead = document.createElement("div");
    leftHead.className = "inline-read-head";
    const leftText = document.createElement("span");
    leftText.textContent = item.left;
    leftHead.appendChild(leftText);
    leftHead.appendChild(createSpeakBtn(clean(item.left)));
    leftIsland.appendChild(leftHead);

    const bridgeSlot = document.createElement("div");
    bridgeSlot.className = "bridge-slot";
    bridgeSlot.id = "lg-bridge";
    bridgeSlot.textContent = "❓ 選關聯詞";

    const rightIsland = document.createElement("div");
    rightIsland.className = "bridge-island";
    const rightHead = document.createElement("div");
    rightHead.className = "inline-read-head";
    const rightText = document.createElement("span");
    rightText.textContent = item.right;
    rightHead.appendChild(rightText);
    rightHead.appendChild(createSpeakBtn(clean(item.right)));
    rightIsland.appendChild(rightHead);

    bridgeWrap.appendChild(leftIsland);
    bridgeWrap.appendChild(bridgeSlot);
    bridgeWrap.appendChild(rightIsland);
    stage.appendChild(bridgeWrap);

    const qBox = document.createElement("div");
    qBox.className = "question-box";
    const qHead = document.createElement("div");
    qHead.className = "inline-read-head";
    const qH3 = document.createElement("h3");
    qH3.textContent = "哪一組關聯詞能合理連接這兩半句？";
    qHead.appendChild(qH3);
    qHead.appendChild(createSpeakBtn("哪一組關聯詞能合理連接這兩半句？"));
    qBox.appendChild(qHead);
    const optsGrid = document.createElement("div");
    optsGrid.className = "options-grid";
    qBox.appendChild(optsGrid);
    stage.appendChild(qBox);

    shuffleOptions(item.options, item.correct).forEach((opt) => {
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
          document.getElementById("lg-bridge").textContent = `✅ ${opt.text}`;
          markMastered(item.id);
          statusEl.textContent = "⭐ 已破關";
          statusEl.className = "status-badge mastered";
          showFeedback(true, `🎉 搭橋成功！${item.explain}`);
        } else {
          state.streak = 0;
          updateStats();
          playTone("wrong");
          btn.classList.add("is-wrong");
          showFeedback(false, `🤔 用「${opt.text}」連接左右兩邊好像唔順喔，再想想是因果、轉折還是條件？`);
        }
      });
      optsGrid.appendChild(wrapChoiceRow(btn, opt.text.replace(/……/g, "，")));
    });
  }

  function renderSummaryStage(stage, item, statusEl) {
    let solved = false;

    if (item.kind === "sequence") {
      const qBox = document.createElement("div");
      qBox.className = "question-box";
      qBox.innerHTML = `
        <div class="inline-read-head">
          <h3>請按正確順序，依次點選下列句子（1 ➜ 2 ➜ 3 ➜ 4）：</h3>
          <div style="display:flex;gap:0.4rem;">
            <button type="button" id="sm-read-q-btn" class="speak-chip-btn">🗣️ 讀題</button>
            <button type="button" id="sm-reset-btn" class="secondary-btn" style="min-height:44px;">🔄 重排</button>
          </div>
        </div>
        <div class="seq-list" id="sm-seq-list"></div>
      `;
      stage.appendChild(qBox);
      qBox.querySelector("#sm-read-q-btn").addEventListener("click", () => {
        speakText("請按正確順序，依次點選下列句子。");
      });

      const shuffled = item.sentencesInOrder.map((text, origIdx) => ({ text, origIdx }));
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      if (shuffled.every((e, i) => e.origIdx === i) && shuffled.length > 1) {
        [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
      }

      let picked = [];
      const listEl = qBox.querySelector("#sm-seq-list");

      function drawSeq() {
        listEl.innerHTML = "";
        shuffled.forEach((entry, idx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          const pos = picked.indexOf(idx);
          const isPicked = pos !== -1;
          btn.className = "seq-btn" + (isPicked ? " picked" : "");
          btn.disabled = isPicked || solved;

          const num = document.createElement("span");
          num.className = "seq-num";
          num.textContent = isPicked ? String(pos + 1) : "?";
          btn.appendChild(num);

          const txt = document.createElement("span");
          txt.textContent = entry.text;
          btn.appendChild(txt);

          btn.addEventListener("click", () => {
            if (solved || picked.includes(idx)) return;
            playTone("tap");
            picked.push(idx);
            drawSeq();
            if (picked.length === shuffled.length) {
              const allOk = picked.every((pIdx, step) => shuffled[pIdx].origIdx === step);
              if (allOk) {
                solved = true;
                playTone("correct");
                markMastered(item.id);
                statusEl.textContent = "⭐ 已破關";
                statusEl.className = "status-badge mastered";
                showFeedback(true, `🎉 排順序完全正確！${item.explain}`);
              } else {
                state.streak = 0;
                updateStats();
                playTone("wrong");
                showFeedback(false, "🤔 順序仲差少少喔！按「🔄 重排」，留意時間詞或「起因 ➜ 經過 ➜ 結果」。");
              }
            }
          });
          listEl.appendChild(wrapChoiceRow(btn, entry.text));
        });
      }

      qBox.querySelector("#sm-reset-btn").addEventListener("click", () => {
        playTone("tap");
        picked = [];
        solved = false;
        hideFeedback();
        drawSeq();
      });

      drawSeq();
    } else {
      const pBox = document.createElement("div");
      pBox.className = "passage-box";
      const pHead = document.createElement("div");
      pHead.className = "inline-read-head";
      const pTitle = document.createElement("p");
      pTitle.className = "passage-title";
      pTitle.textContent = "閱讀短文";
      pHead.appendChild(pTitle);
      pHead.appendChild(createSpeakBtn(item.passage, "🗣️ 讀短文"));
      pBox.appendChild(pHead);
      const pBody = document.createElement("div");
      pBody.textContent = item.passage;
      pBox.appendChild(pBody);
      stage.appendChild(pBox);

      const qBox = document.createElement("div");
      qBox.className = "question-box";
      const qHead = document.createElement("div");
      qHead.className = "inline-read-head";
      const qH3 = document.createElement("h3");
      qH3.textContent = item.question;
      qHead.appendChild(qH3);
      qHead.appendChild(createSpeakBtn(item.question));
      qBox.appendChild(qHead);
      const optsGrid = document.createElement("div");
      optsGrid.className = "options-grid";
      qBox.appendChild(optsGrid);
      stage.appendChild(qBox);

      shuffleOptions(item.options, item.correct).forEach((opt) => {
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
            markMastered(item.id);
            statusEl.textContent = "⭐ 已破關";
            statusEl.className = "status-badge mastered";
            showFeedback(true, `🎉 捉到重點啦！${item.explain}`);
          } else {
            state.streak = 0;
            updateStats();
            playTone("wrong");
            btn.classList.add("is-wrong");
            showFeedback(false, "💡 這個選項太片面或不是作者想講的重點喔，再讀一次短文試試！");
          }
        });
        optsGrid.appendChild(wrapChoiceRow(btn, opt.text));
      });
    }
  }

  // Event wiring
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
      renderQuest();
    });
  });

  const soundBtn = document.getElementById("rq-sound-toggle");
  const soundIcon = document.getElementById("rq-sound-icon");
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

  document.getElementById("rq-ruler-btn").addEventListener("click", (e) => {
    state.rulerOn = !state.rulerOn;
    e.currentTarget.setAttribute("aria-pressed", String(state.rulerOn));
    e.currentTarget.textContent = state.rulerOn ? "📏 逐句專注尺：開" : "📏 逐句專注尺：關";
    document.querySelectorAll(".sentence-line").forEach((el, i) => {
      el.classList.toggle("focused-line", state.rulerOn && i === state.focusedLine);
    });
  });

  document.getElementById("rq-auto-read-btn").addEventListener("click", (e) => {
    state.autoRead = !state.autoRead;
    e.currentTarget.setAttribute("aria-pressed", String(state.autoRead));
    e.currentTarget.textContent = state.autoRead ? "🎧 自動粵語伴讀：開" : "🎧 自動粵語伴讀：關";
    if (state.autoRead) {
      readCurrentQuest();
    } else {
      stopSpeaking();
    }
  });

  document.getElementById("rq-speak-btn").addEventListener("click", () => {
    readCurrentQuest();
  });

  document.getElementById("rq-stop-speak-btn").addEventListener("click", () => {
    stopSpeaking();
  });

  document.getElementById("rq-prev-btn").addEventListener("click", () => {
    if (state.index > 0) {
      playTone("tap");
      state.index -= 1;
      renderQuest();
    }
  });

  document.getElementById("rq-next-btn").addEventListener("click", () => {
    playTone("tap");
    const list = DATA[state.mode];
    if (state.index < list.length - 1) {
      state.index += 1;
      renderQuest();
    } else {
      const modeOrder = ["evidence", "pronoun", "logic", "summary"];
      const nextMode = modeOrder[(modeOrder.indexOf(state.mode) + 1) % modeOrder.length];
      document.querySelector(`.mode-tab[data-mode="${nextMode}"]`).click();
    }
  });

  document.getElementById("rq-next-todo-btn").addEventListener("click", () => {
    const list = DATA[state.mode];
    const idx = list.findIndex((item) => !state.mastered.includes(item.id));
    if (idx !== -1) {
      playTone("tap");
      state.index = idx;
      renderQuest();
    } else {
      showFeedback(true, "🏆 這一招已經全部破關啦！試下切換去下一招吧！");
    }
  });

  renderQuest();
})();
