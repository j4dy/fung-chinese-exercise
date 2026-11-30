(() => {
  'use strict';

  const MATH_POOL = [
    { topic: 'Mental Math', q: '125 × 8 − 250 = ?', opts: ['650', '750', '850', '950'], ans: 1, exp: '125 × 8 = 1000; 1000 − 250 = 750.' },
    { topic: 'Mental Math', q: '48 ÷ (6 + 2) × 3 = ?', opts: ['2', '12', '18', '24'], ans: 2, exp: '6 + 2 = 8; 48 ÷ 8 = 6; 6 × 3 = 18.' },
    { topic: 'Fractions', q: 'What is 3/4 + 1/8?', opts: ['4/12', '5/8', '7/8', '9/8'], ans: 2, exp: '3/4 = 6/8, so 6/8 + 1/8 = 7/8.' },
    { topic: 'Decimals', q: 'Express 3/5 as a decimal.', opts: ['0.35', '0.5', '0.6', '0.75'], ans: 2, exp: '3 ÷ 5 = 0.6.' },
    { topic: 'Percentage', q: 'What is 20% of 150?', opts: ['20', '25', '30', '35'], ans: 2, exp: '10% of 150 = 15, so 20% = 30.' },
    { topic: 'Percentage', q: 'A $60 bag is 25% off. What is the sale price?', opts: ['$40', '$45', '$48', '$50'], ans: 1, exp: '25% of $60 = $15; $60 − $15 = $45.' },
    { topic: 'Ratio', q: 'Boys : Girls = 2 : 3. If there are 12 boys, how many girls are there?', opts: ['15', '16', '18', '20'], ans: 2, exp: '2 units = 12 → 1 unit = 6 → 3 units = 18.' },
    { topic: 'Average', q: 'The average of 12, 18, and 24 is:', opts: ['16', '18', '20', '22'], ans: 1, exp: '(12 + 18 + 24) ÷ 3 = 54 ÷ 3 = 18.' },
    { topic: 'Speed', q: 'A cyclist rides 45 km in 1.5 hours. What is the speed?', opts: ['25 km/h', '30 km/h', '35 km/h', '40 km/h'], ans: 1, exp: '45 ÷ 1.5 = 30 km/h.' },
    { topic: 'Algebra', q: 'If 3x + 4 = 19, what is x?', opts: ['3', '4', '5', '6'], ans: 2, exp: '3x = 15, so x = 5.' },
    { topic: 'Geometry', q: 'Two angles on a straight line are 115° and x°. Find x.', opts: ['55°', '65°', '75°', '85°'], ans: 1, exp: '180° − 115° = 65°.' },
    { topic: 'Geometry', q: 'A square has a perimeter of 36 cm. What is its area?', opts: ['36 cm²', '64 cm²', '81 cm²', '144 cm²'], ans: 2, exp: 'Side = 36 ÷ 4 = 9 cm; Area = 9 × 9 = 81 cm².' },
    { topic: 'Time', q: 'From 8:40 a.m. to 10:15 a.m. is:', opts: ['1 h 25 min', '1 h 35 min', '1 h 45 min', '2 h 25 min'], ans: 1, exp: '8:40 to 9:40 is 1 h; 9:40 to 10:15 is 35 min.' },
    { topic: 'Fractions', q: '2/5 of a number is 16. What is the number?', opts: ['32', '36', '40', '48'], ans: 2, exp: '2 units = 16 → 1 unit = 8 → 5 units = 40.' },
    { topic: 'Pattern', q: 'Next number: 2, 6, 12, 20, 30, ___', opts: ['38', '40', '42', '44'], ans: 2, exp: 'Differences are +4, +6, +8, +10, +12 → 30 + 12 = 42.' }
  ];

  const ENG_POOL = [
    { topic: 'Grammar', q: 'Neither Tom nor his friends ______ coming to the party.', opts: ['is', 'are', 'was', 'has'], ans: 1, exp: 'Verb agrees with the nearer plural noun "his friends" → are.' },
    { topic: 'Grammar', q: 'If I ______ earlier, I would have caught the ferry.', opts: ['left', 'leave', 'had left', 'would leave'], ans: 2, exp: 'Unreal past condition uses "had + past participle" (had left).' },
    { topic: 'Grammar', q: 'She insisted ______ helping us carry the heavy boxes.', opts: ['in', 'for', 'at', 'on'], ans: 3, exp: 'Correct collocation: "insist on".' },
    { topic: 'Grammar', q: 'Hardly ______ the gate when it started to pour.', opts: ['had we reached', 'we had reached', 'did we reached', 'we reached'], ans: 0, exp: '"Hardly" at the start requires inversion: "Hardly had we reached...".' },
    { topic: 'Grammar', q: 'You haven’t finished your science project yet, ______?', opts: ['haven’t you', 'have you', 'did you', 'didn’t you'], ans: 1, exp: 'Negative statement ("haven’t") takes a positive tag ("have you?").' },
    { topic: 'Vocabulary', q: 'Because the map was ______, the hikers took the wrong trail.', opts: ['precise', 'ambiguous', 'vivid', 'helpful'], ans: 1, exp: '"Ambiguous" means unclear or confusing.' },
    { topic: 'Vocabulary', q: 'Despite failing twice, Mia remained ______ and tried again.', opts: ['persevering', 'indifferent', 'careless', 'reluctant'], ans: 0, exp: '"Persevering" means continuing despite difficulties.' },
    { topic: 'Vocabulary', q: 'The thunder was so ______ that the windows rattled.', opts: ['feeble', 'deafening', 'subtle', 'gradual'], ans: 1, exp: '"Deafening" means extremely loud.' },
    { topic: 'Vocabulary', q: 'Please ______ your litter instead of leaving it on the bench.', opts: ['scatter', 'discard', 'admire', 'hoard'], ans: 1, exp: '"Discard" means to throw away properly.' },
    { topic: 'Vocabulary', q: 'The crowd was ______ when the home team scored in the final second.', opts: ['elated', 'dismayed', 'bored', 'nervous'], ans: 0, exp: '"Elated" means overjoyed.' }
  ];

  const state = {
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
    audioCtx: null
  };

  // DOM
  const startScreen = document.getElementById('start-screen');
  const gameScreen = document.getElementById('game-screen');
  const endScreen = document.getElementById('end-screen');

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

  function buildQuestions(mode) {
    if (mode === 'sprint') {
      const m = shuffle(MATH_POOL).slice(0, 5);
      const e = shuffle(ENG_POOL).slice(0, 5);
      const mixed = [];
      for (let i = 0; i < 5; i += 1) {
        mixed.push(e[i], m[i]);
      }
      return mixed;
    }
    if (mode === 'blitz') {
      return shuffle(MATH_POOL);
    }
    return shuffle(ENG_POOL);
  }

  function startMode(mode) {
    clearTimers();
    state.mode = mode;
    state.questions = buildQuestions(mode);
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
      sniper: '10-Round Word Sniper'
    };
    hudTitle.textContent = titles[mode];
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
        state.questions = state.questions.concat(shuffle(MATH_POOL));
      } else {
        finishGame();
        return;
      }
    }

    state.locked = false;
    state.qStartTime = Date.now();
    const q = state.questions[state.idx];

    hudTopic.textContent = q.topic;
    updateHud();
    questionText.textContent = q.q;
    instantFeedback.hidden = true;
    instantFeedback.textContent = '';

    answerGrid.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    q.opts.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ans-btn';
      btn.innerHTML = `<span class="ans-letter">${letters[i]}</span><span>${opt}</span>`;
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
      instantFeedback.textContent = `✕ Not quite — ${q.exp}`;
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
        div.innerHTML = `<div><strong>${m.q}</strong></div><div>You chose: ${m.yours} • Correct: <strong>${m.correct}</strong></div><div>${m.exp}</div>`;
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
