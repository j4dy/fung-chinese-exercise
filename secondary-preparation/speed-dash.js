(() => {
  'use strict';

  const FALLBACK_ENGLISH = [
    { topic: 'Grammar', q: 'Every pupil in the two classes ______ required to bring a water bottle.', opts: ['is', 'are', 'were', 'have been'], ans: 0, exp: '"Every pupil" is singular → "is".' },
    { topic: 'Vocabulary', q: 'The thunderous applause was so ______ that the speaker paused.', opts: ['feeble', 'deafening', 'subtle', 'gradual'], ans: 1, exp: '"Deafening" means extremely loud.' }
  ];

  const bankCache = {};

  const state = {
    level: 'sec1-entry',
    mode: 'sprint',
    questions: [],
    idx: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    correct: 0,
    answered: 0,
    mistakes: [],
    soundOn: true,
    locked: false,
    qStartTime: 0,
    totalResponseMs: 0,
    speedBarTimer: null,
    blitzTimer: null,
    blitzSecondsLeft: 60,
    audioCtx: null,
    traditionalChinese: false
  };

  // DOM
  const startScreen = document.getElementById('start-screen');
  const gameScreen = document.getElementById('game-screen');
  const endScreen = document.getElementById('end-screen');
  const levelSelect = document.getElementById('level-select');

  const soundToggle = document.getElementById('sound-toggle');
  const soundIcon = document.getElementById('sound-icon');
  const soundLabel = document.getElementById('sound-label');

  const hudTitle = document.getElementById('game-mode-title');
  const hudTopic = document.getElementById('hud-topic');
  const hudScore = document.getElementById('hud-score');
  const hudStreak = document.getElementById('hud-streak');
  const streakPill = document.getElementById('streak-pill');
  const hudTimerPill = document.getElementById('hud-timer-pill');
  const hudTimer = document.getElementById('hud-timer');
  const zhToggleBtn = document.getElementById('zh-toggle-btn');
  const exitGameBtn = document.getElementById('exit-game-btn');
  const speedBarFill = document.getElementById('speed-bar-fill');

  const questionText = document.getElementById('question-text');
  const answerGrid = document.getElementById('answer-grid');
  const instantFeedback = document.getElementById('instant-feedback');

  const endHeading = document.getElementById('end-heading');
  const trophyBadge = document.getElementById('trophy-badge');
  const rankPill = document.getElementById('rank-pill');
  const endSummary = document.getElementById('end-summary');
  const resAccuracy = document.getElementById('res-accuracy');
  const resScore = document.getElementById('res-score');
  const resStreak = document.getElementById('res-streak');
  const resSpeed = document.getElementById('res-speed');
  const mistakeRecap = document.getElementById('mistake-recap');
  const mistakeList = document.getElementById('mistake-list');
  const playAgainBtn = document.getElementById('play-again-btn');
  const changeModeBtn = document.getElementById('change-mode-btn');

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function shuffleOptions(item) {
    const correctText = item.opts[item.ans];
    const opts = shuffle(item.opts);
    return {
      topic: item.topic,
      q: item.q,
      opts,
      ans: opts.indexOf(correctText),
      exp: item.exp
    };
  }

  async function loadBank(level) {
    if (bankCache[level]) return bankCache[level];
    try {
      const res = await fetch(`data/${level}.json`);
      if (!res.ok) throw new Error('Failed to load question bank');
      const data = await res.json();
      bankCache[level] = {
        english: Array.isArray(data.english) ? data.english : FALLBACK_ENGLISH,
        science: Array.isArray(data.science) ? data.science : [],
        chinese: Array.isArray(data.chinese) ? data.chinese : []
      };
    } catch (_) {
      bankCache[level] = { english: FALLBACK_ENGLISH, science: [], chinese: [] };
    }
    return bankCache[level];
  }

  function fmtZh(text) {
    if (state.mode === 'chinese' && state.traditionalChinese && window.SPERS_ZH) {
      return window.SPERS_ZH.toTraditional(text);
    }
    return text;
  }

  function speakMandarin(text) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'zh-SG';
    utter.rate = 0.9;
    window.speechSynthesis.speak(utter);
  }

  function generateMathBatch(level, count) {
    const gens = (window.SPERS_MATH_GENERATORS && window.SPERS_MATH_GENERATORS[level]) || [];
    if (gens.length === 0) return [];
    const shuffledGens = shuffle(gens);
    const out = [];
    for (let i = 0; i < count; i += 1) {
      const gen = shuffledGens[i % shuffledGens.length];
      out.push(gen());
    }
    return out;
  }

  function playTone(type) {
    if (!state.soundOn) return;
    try {
      if (!state.audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        state.audioCtx = new Ctx();
      }
      const ctx = state.audioCtx;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'correct') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.12);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.22);
      } else if (type === 'wrong') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(150, now + 0.16);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(587.33, now);
        osc.frequency.setValueAtTime(783.99, now + 0.1);
        osc.frequency.setValueAtTime(1046.5, now + 0.2);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        osc.start(now);
        osc.stop(now + 0.45);
      }
    } catch (_) {
      // Ignore audio errors
    }
  }

  function clearTimers() {
    if (state.speedBarTimer) {
      clearInterval(state.speedBarTimer);
      state.speedBarTimer = null;
    }
    if (state.blitzTimer) {
      clearInterval(state.blitzTimer);
      state.blitzTimer = null;
    }
  }

  async function buildQuestions(mode, level) {
    if (mode === 'blitz') {
      return generateMathBatch(level, 30);
    }
    const bank = await loadBank(level);
    if (mode === 'sniper') {
      return shuffle(bank.english).slice(0, 10).map(shuffleOptions);
    }
    if (mode === 'science') {
      return shuffle(bank.science).slice(0, 10).map(shuffleOptions);
    }
    if (mode === 'chinese') {
      return shuffle(bank.chinese).slice(0, 10).map((item) => ({
        ...shuffleOptions(item),
        isChinese: true
      }));
    }
    // sprint: 5 fresh English + 5 fresh dynamic Math
    const eng = shuffle(bank.english).slice(0, 5).map(shuffleOptions);
    const math = generateMathBatch(level, 5);
    const mixed = [];
    for (let i = 0; i < 5; i += 1) {
      if (eng[i]) mixed.push(eng[i]);
      if (math[i]) mixed.push(math[i]);
    }
    return mixed;
  }

  async function startMode(mode) {
    clearTimers();
    state.level = levelSelect ? levelSelect.value : 'sec1-entry';
    state.mode = mode;
    state.questions = await buildQuestions(mode, state.level);
    state.idx = 0;
    state.score = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.correct = 0;
    state.answered = 0;
    state.mistakes = [];
    state.totalResponseMs = 0;
    state.locked = false;

    const titles = {
      sprint: '10-Question Mixed Sprint',
      blitz: '60-Second Math Blitz',
      sniper: '10-Round Word Sniper',
      science: '10-Round Science Lab',
      chinese: '10-Round Chinese Dash'
    };
    hudTitle.textContent = titles[mode];
    if (zhToggleBtn) {
      zhToggleBtn.hidden = mode !== 'chinese';
      zhToggleBtn.setAttribute('aria-pressed', String(state.traditionalChinese));
      zhToggleBtn.textContent = state.traditionalChinese ? '简体中文' : '繁體中文';
    }
    updateHud();

    startScreen.hidden = true;
    endScreen.hidden = true;
    gameScreen.hidden = false;

    if (mode === 'blitz') {
      state.blitzSecondsLeft = 60;
      hudTimerPill.classList.remove('urgent');
      hudTimer.textContent = '60s';
      state.blitzTimer = setInterval(() => {
        state.blitzSecondsLeft -= 1;
        hudTimer.textContent = `${Math.max(0, state.blitzSecondsLeft)}s`;
        if (state.blitzSecondsLeft <= 10) hudTimerPill.classList.add('urgent');
        if (state.blitzSecondsLeft <= 0) {
          finishGame();
        }
      }, 1000);
    }

    renderQuestion();
  }

  function updateHud() {
    hudScore.textContent = String(state.score);
    hudStreak.textContent = String(state.streak);
    streakPill.classList.toggle('hot', state.streak >= 3);
    if (state.mode !== 'blitz') {
      hudTimerPill.classList.remove('urgent');
      hudTimer.textContent = `${Math.min(state.idx + 1, state.questions.length)}/${state.questions.length}`;
    }
  }

  function startSpeedBar() {
    if (state.speedBarTimer) clearInterval(state.speedBarTimer);
    const bonusWindowMs = 15000;
    speedBarFill.style.inlineSize = '100%';
    state.speedBarTimer = setInterval(() => {
      const elapsed = Date.now() - state.qStartTime;
      const pct = Math.max(0, 100 - (elapsed / bonusWindowMs) * 100);
      speedBarFill.style.inlineSize = `${pct}%`;
      if (pct <= 0) {
        clearInterval(state.speedBarTimer);
        state.speedBarTimer = null;
      }
    }, 100);
  }

  function renderQuestion() {
    if (state.idx >= state.questions.length) {
      if (state.mode === 'blitz' && state.blitzSecondsLeft > 0) {
        state.questions = state.questions.concat(generateMathBatch(state.level, 15));
      } else {
        finishGame();
        return;
      }
    }

    state.locked = false;
    state.qStartTime = Date.now();
    const q = state.questions[state.idx];

    hudTopic.textContent = fmtZh(q.topic);
    updateHud();
    questionText.textContent = fmtZh(q.q);
    const oldSpeak = document.getElementById('dash-speak-btn');
    if (oldSpeak) oldSpeak.remove();
    if (q.isChinese) {
      const speakBtn = document.createElement('button');
      speakBtn.type = 'button';
      speakBtn.id = 'dash-speak-btn';
      speakBtn.className = 'speak-btn';
      speakBtn.innerHTML = `<span aria-hidden="true">🔊</span> ${fmtZh('朗读题目')}`;
      speakBtn.addEventListener('click', () => speakMandarin(q.q.replace(/（\s*）/g, '什么')));
      questionText.insertAdjacentElement('afterend', speakBtn);
    }
    instantFeedback.hidden = true;
    instantFeedback.textContent = '';

    answerGrid.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    q.opts.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ans-btn';
      btn.innerHTML = `<span class="ans-letter">${letters[i]}</span><span>${fmtZh(opt)}</span>`;
      btn.addEventListener('click', () => handleAnswer(i, btn));
      answerGrid.appendChild(btn);
    });

    startSpeedBar();
  }

  function handleAnswer(chosenIdx, chosenBtn) {
    if (state.locked) return;
    state.locked = true;
    if (state.speedBarTimer) {
      clearInterval(state.speedBarTimer);
      state.speedBarTimer = null;
    }

    const elapsedMs = Date.now() - state.qStartTime;
    state.totalResponseMs += elapsedMs;
    state.answered += 1;

    const q = state.questions[state.idx];
    const isCorrect = chosenIdx === q.ans;
    const buttons = Array.from(answerGrid.querySelectorAll('.ans-btn'));
    buttons.forEach((b) => {
      b.disabled = true;
    });

    if (isCorrect) {
      chosenBtn.classList.add('correct');
      state.correct += 1;
      state.streak += 1;
      if (state.streak > state.bestStreak) state.bestStreak = state.streak;

      const speedBonus = elapsedMs <= 15000 ? 50 : 0;
      const multiplier = Math.min(4, Math.max(1, state.streak));
      const gained = (100 + speedBonus) * multiplier;
      state.score += gained;

      playTone('correct');
      instantFeedback.hidden = false;
      instantFeedback.className = 'instant-feedback is-correct';
      instantFeedback.textContent = `✓ Spot on! +${gained} pts${speedBonus ? ' (Speed Bonus!)' : ''}`;
    } else {
      chosenBtn.classList.add('incorrect');
      buttons[q.ans].classList.add('correct');
      state.streak = 0;
      state.mistakes.push({
        q: q.q,
        yours: q.opts[chosenIdx],
        correct: q.opts[q.ans],
        exp: q.exp
      });

      playTone('wrong');
      instantFeedback.hidden = false;
      instantFeedback.className = 'instant-feedback is-incorrect';
      instantFeedback.textContent = `✕ Not quite — ${fmtZh(q.exp)}`;
    }

    updateHud();

    const delay = isCorrect ? 850 : 1650;
    setTimeout(() => {
      if (gameScreen.hidden) return;
      state.idx += 1;
      renderQuestion();
    }, delay);
  }

  function finishGame() {
    clearTimers();
    playTone('finish');

    const acc = state.answered > 0 ? Math.round((state.correct / state.answered) * 100) : 0;
    const avgSec = state.answered > 0 ? (state.totalResponseMs / state.answered / 1000).toFixed(1) : '0.0';

    let rank = 'SPERS Explorer';
    let summary = 'Good warm-up! Play one more round to beat your best streak.';
    let trophy = '🌟';

    if (acc >= 85 && Number(avgSec) <= 10) {
      rank = 'SPERS Lightning Master';
      summary = 'Super fast and accurate! Great readiness for SPERS-Sec speed pressure.';
      trophy = '🏆';
    } else if (acc >= 75) {
      rank = 'Sharp Challenger';
      summary = 'Strong accuracy! Keep building speed without calculators.';
      trophy = '🥇';
    } else if (acc >= 50) {
      rank = 'Rising Contender';
      summary = 'Solid effort! Review the quick fixes below and try another sprint.';
      trophy = '🎯';
    }

    trophyBadge.textContent = trophy;
    rankPill.textContent = rank;
    endSummary.textContent = summary;

    resAccuracy.textContent = `${acc}% (${state.correct}/${state.answered})`;
    resScore.textContent = String(state.score);
    resStreak.textContent = `${state.bestStreak}x`;
    resSpeed.textContent = `${avgSec}s`;

    if (state.mistakes.length > 0) {
      mistakeRecap.hidden = false;
      mistakeList.innerHTML = '';
      state.mistakes.forEach((m) => {
        const div = document.createElement('div');
        div.className = 'mistake-item';
        div.innerHTML = `<div><strong>${fmtZh(m.q)}</strong></div><div>You chose: ${fmtZh(m.yours)} • Correct: <strong>${fmtZh(m.correct)}</strong></div><div>${fmtZh(m.exp)}</div>`;
        mistakeList.appendChild(div);
      });
    } else {
      mistakeRecap.hidden = true;
    }

    gameScreen.hidden = true;
    endScreen.hidden = false;
    endHeading.focus();
  }

  // Events
  document.querySelectorAll('.mode-card').forEach((btn) => {
    btn.addEventListener('click', () => startMode(btn.dataset.mode));
  });

  soundToggle.addEventListener('click', () => {
    state.soundOn = !state.soundOn;
    soundToggle.setAttribute('aria-pressed', String(state.soundOn));
    soundIcon.textContent = state.soundOn ? '🔊' : '🔇';
    soundLabel.textContent = state.soundOn ? 'Sound On' : 'Sound Off';
  });

  if (zhToggleBtn) {
    zhToggleBtn.addEventListener('click', () => {
      state.traditionalChinese = !state.traditionalChinese;
      zhToggleBtn.setAttribute('aria-pressed', String(state.traditionalChinese));
      zhToggleBtn.textContent = state.traditionalChinese ? '简体中文' : '繁體中文';
      const q = state.questions[state.idx];
      if (!q) return;
      hudTopic.textContent = fmtZh(q.topic);
      questionText.textContent = fmtZh(q.q);
      const speakBtn = document.getElementById('dash-speak-btn');
      if (speakBtn) {
        speakBtn.innerHTML = `<span aria-hidden="true">🔊</span> ${fmtZh('朗读题目')}`;
      }
      const optSpans = answerGrid.querySelectorAll('.ans-btn span:last-child');
      q.opts.forEach((opt, i) => {
        if (optSpans[i]) optSpans[i].textContent = fmtZh(opt);
      });
    });
  }

  exitGameBtn.addEventListener('click', () => {
    clearTimers();
    gameScreen.hidden = true;
    startScreen.hidden = false;
  });

  playAgainBtn.addEventListener('click', () => startMode(state.mode));

  changeModeBtn.addEventListener('click', () => {
    endScreen.hidden = true;
    startScreen.hidden = false;
  });
})();
