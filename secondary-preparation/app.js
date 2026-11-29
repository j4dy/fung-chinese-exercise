(() => {
  'use strict';

  const CLOZE_PASSAGE = {
    title: 'Part 2C: Comprehension Cloze — Saving the Mangrove Swamp',
    paragraphs: [
      'Last Saturday, our school Eco-Club visited Sungei Buloh Wetland Reserve to learn why mangrove swamps are vital to Singapore. Before we stepped onto the boardwalk, our guide warned us to stay quiet so that we would not (17) ______ the shy wildlife.',
      'Mangroves look like ordinary trees, yet they thrive in salty, muddy water where most plants would quickly (18) ______. Their tangled roots trap mud and prevent coastal erosion during heavy storms. In addition, these roots act as a safe (19) ______ for young fish and crabs hiding from larger predators.',
      'As we walked further, we spotted a monitor lizard basking on a log and several mudskippers (20) ______ across the wet mud. Our guide explained that decades ago, many mangrove areas were cleared to make (21) ______ for factories and housing. Fortunately, conservation efforts have helped (22) ______ what remains.',
      'Before leaving, we pledged to reduce plastic waste, knowing that litter washed into drains can easily (23) ______ up in our coastal wetlands.'
    ]
  };

  const COMP_PASSAGE = {
    title: 'Part 2D: Reading Comprehension — The Midnight Violinist',
    paragraphs: [
      'Every evening at nine o’clock, just as the bustle of Jalan Merpati faded into a gentle hum, Mrs Tan would open her third-floor window to water her orchids. Without fail, a thin, sweet melody would drift up from the void deck below. It was Daniel, the quiet teenager from Unit 02-14, practising his violin under the yellow stairwell lamp.',
      'At first, a few neighbours grumbled. Daniel’s family had moved into the block three months earlier, and his mother worked late shifts at a nearby bakery. Because their flat was tiny and his younger twin sisters went to bed at eight-thirty, Daniel had nowhere else to practise without waking them. Every note he played was careful and restrained, as though he were afraid of disturbing the sleeping block.',
      'One rainy Tuesday, the music stopped abruptly. Mrs Tan peered down and saw Daniel hastily packing his case, his shoulders slumped. A group of older boys had been kicking a football near the stairwell, and an errant shot had knocked his music stand over, soaking his sheet music in a puddle.',
      'The next evening, Daniel did not appear. The void deck felt strangely hollow. After dinner, Mrs Tan walked down to Unit 02-14 carrying a laminated folder of dry sheet music she had copied from her late husband’s collection, along with a folded note signed by six neighbours on the third floor: "We look forward to your music every night. Please keep playing—just before ten!"'
    ]
  };

  const ENGLISH_QUESTIONS = [
    // Grammar (1-8)
    {
      id: 'E1',
      section: 'Grammar',
      prompt: 'Neither Wei Ming nor his sisters ______ going to the Science Centre this afternoon.',
      options: ['is', 'are', 'was', 'has'],
      answer: 1,
      explanation: 'With "neither... nor...", the verb agrees with the nearer subject ("his sisters", which is plural), so "are" is correct.'
    },
    {
      id: 'E2',
      section: 'Grammar',
      prompt: 'If Sarah ______ earlier, she would not have missed the school bus.',
      options: ['wakes up', 'woke up', 'had woken up', 'would wake up'],
      answer: 2,
      explanation: 'This is a third conditional sentence describing an unreal past situation: "If + past perfect (had woken up), ... would not have + past participle".'
    },
    {
      id: 'E3',
      section: 'Grammar',
      prompt: 'The prefects, together with their teacher-in-charge, ______ organising the charity carnival.',
      options: ['is', 'are', 'was', 'has been'],
      answer: 1,
      explanation: 'Phrases like "together with..." do not change the number of the main subject ("The prefects", plural), so the plural verb "are" is required.'
    },
    {
      id: 'E4',
      section: 'Grammar',
      prompt: 'We watched the little boy ______ across the finishing line with a huge grin.',
      options: ['sprints', 'sprint', 'sprinted', 'to sprint'],
      answer: 1,
      explanation: 'Verbs of perception like "watch" take a bare infinitive ("sprint") when describing a complete action.'
    },
    {
      id: 'E5',
      section: 'Grammar',
      prompt: 'Hardly ______ the classroom when the fire alarm rang loudly.',
      options: ['had we entered', 'we had entered', 'did we entered', 'we entered'],
      answer: 0,
      explanation: 'Negative adverbs at the start of a sentence ("Hardly") require subject-auxiliary inversion: "Hardly had we entered... when...".'
    },
    {
      id: 'E6',
      section: 'Grammar',
      prompt: 'The new community library is much closer to our flat ______ the old one.',
      options: ['as', 'from', 'than', 'to'],
      answer: 2,
      explanation: 'Comparative adjectives ("closer") are followed by "than".'
    },
    {
      id: 'E7',
      section: 'Grammar',
      prompt: 'You have never visited Macau before, ______?',
      options: ['haven’t you', 'have you', 'did you', 'didn’t you'],
      answer: 1,
      explanation: '"Never" makes the main clause negative, so it takes a positive question tag ("have you?").'
    },
    {
      id: 'E8',
      section: 'Grammar',
      prompt: 'She insisted ______ paying for the broken vase even though it was an accident.',
      options: ['in', 'for', 'at', 'on'],
      answer: 3,
      explanation: 'The correct preposition collocation is "insist on" + gerund.'
    },

    // Vocabulary (9-16)
    {
      id: 'E9',
      section: 'Vocabulary',
      prompt: 'Despite facing several setbacks, the young inventor remained ______ and eventually built a working prototype.',
      options: ['persevering', 'hesitant', 'indifferent', 'reckless'],
      answer: 0,
      explanation: '"Persevering" means continuing steadily despite difficulties.'
    },
    {
      id: 'E10',
      section: 'Vocabulary',
      prompt: 'The witness gave a ______ account of the accident, helping the police locate the driver quickly.',
      options: ['vague', 'precise', 'trivial', 'reluctant'],
      answer: 1,
      explanation: '"Precise" means exact and accurate, which explains how it helped the police.'
    },
    {
      id: 'E11',
      section: 'Vocabulary',
      prompt: 'Please ______ your voice; other students are still taking their examination in the hall.',
      options: ['amplify', 'echo', 'lower', 'project'],
      answer: 2,
      explanation: '"Lower your voice" means to speak more quietly.'
    },
    {
      id: 'E12',
      section: 'Vocabulary',
      prompt: 'The museum guide’s ______ explanation brought the ancient artefacts to life for the pupils.',
      options: ['monotonous', 'vivid', 'obscure', 'hostile'],
      answer: 1,
      explanation: '"Vivid" means producing clear, lively images in the mind.'
    },
    {
      id: 'E13',
      section: 'Vocabulary',
      prompt: 'Because the instructions were ______, half the class misunderstood what to do for the project.',
      options: ['ambiguous', 'explicit', 'thorough', 'concise'],
      answer: 0,
      explanation: '"Ambiguous" means unclear or open to more than one interpretation.'
    },
    {
      id: 'E14',
      section: 'Vocabulary',
      prompt: 'Ravi decided to ______ his pocket money instead of spending it all on trading cards.',
      options: ['squander', 'conserve', 'donate', 'neglect'],
      answer: 1,
      explanation: '"Conserve" means to save or use carefully, contrasting with "spending it all".'
    },
    {
      id: 'E15',
      section: 'Vocabulary',
      prompt: 'The hikers were advised to turn back because the weather was ______ rapidly.',
      options: ['improving', 'deteriorating', 'stabilising', 'flourishing'],
      answer: 1,
      explanation: '"Deteriorating" means getting worse.'
    },
    {
      id: 'E16',
      section: 'Vocabulary',
      prompt: 'Mrs Lim was ______ when her son won the Best All-Rounder Award at Prize-Giving Day.',
      options: ['appalled', 'elated', 'dismayed', 'perplexed'],
      answer: 1,
      explanation: '"Elated" means extremely happy and proud.'
    },

    // Cloze (17-23)
    {
      id: 'E17',
      section: 'Comprehension Cloze',
      passage: CLOZE_PASSAGE,
      blankNumber: 17,
      prompt: 'Choose the best word for blank (17).',
      options: ['startle', 'attract', 'feed', 'rescue'],
      answer: 0,
      explanation: 'Staying quiet prevents you from frightening or "startling" shy wildlife.'
    },
    {
      id: 'E18',
      section: 'Comprehension Cloze',
      passage: CLOZE_PASSAGE,
      blankNumber: 18,
      prompt: 'Choose the best word for blank (18).',
      options: ['bloom', 'perish', 'multiply', 'migrate'],
      answer: 1,
      explanation: '"Perish" (die) contrasts with "thrive" in salty, muddy water.'
    },
    {
      id: 'E19',
      section: 'Comprehension Cloze',
      passage: CLOZE_PASSAGE,
      blankNumber: 19,
      prompt: 'Choose the best word for blank (19).',
      options: ['trap', 'haven', 'obstacle', 'market'],
      answer: 1,
      explanation: 'A "safe haven" is a place of safety or shelter for young fish and crabs.'
    },
    {
      id: 'E20',
      section: 'Comprehension Cloze',
      passage: CLOZE_PASSAGE,
      blankNumber: 20,
      prompt: 'Choose the best word for blank (20).',
      options: ['darting', 'hovering', 'soaring', 'sinking'],
      answer: 0,
      explanation: 'Mudskippers move in quick bursts across mudflats, so "darting" fits best.'
    },
    {
      id: 'E21',
      section: 'Comprehension Cloze',
      passage: CLOZE_PASSAGE,
      blankNumber: 21,
      prompt: 'Choose the best word for blank (21).',
      options: ['sense', 'way', 'time', 'fun'],
      answer: 1,
      explanation: 'The idiom "make way for" means to clear space for something else.'
    },
    {
      id: 'E22',
      section: 'Comprehension Cloze',
      passage: CLOZE_PASSAGE,
      blankNumber: 22,
      prompt: 'Choose the best word for blank (22).',
      options: ['preserve', 'pollute', 'ignore', 'demolish'],
      answer: 0,
      explanation: 'Conservation efforts aim to "preserve" (protect) remaining wetlands.'
    },
    {
      id: 'E23',
      section: 'Comprehension Cloze',
      passage: CLOZE_PASSAGE,
      blankNumber: 23,
      prompt: 'Choose the best word for blank (23).',
      options: ['wake', 'give', 'end', 'turn'],
      answer: 2,
      explanation: '"End up in" means to eventually arrive or finish in a place.'
    },

    // Reading Comprehension (24-30)
    {
      id: 'E24',
      section: 'Reading Comprehension',
      passage: COMP_PASSAGE,
      prompt: 'Why did Daniel practise his violin at the void deck instead of inside his flat?',
      options: [
        'The lighting inside his flat was too dim.',
        'His mother did not allow musical instruments at home.',
        'He did not want to wake his younger twin sisters.',
        'He wanted to perform for his neighbours every night.'
      ],
      answer: 2,
      explanation: 'Paragraph 2 states their flat was tiny and his twin sisters went to bed at 8:30, so he had nowhere else to practise without waking them.'
    },
    {
      id: 'E25',
      section: 'Reading Comprehension',
      passage: COMP_PASSAGE,
      prompt: 'What does the word "restrained" in Paragraph 2 suggest about the way Daniel played?',
      options: [
        'He played angrily and loudly.',
        'He played softly and carefully.',
        'He played too quickly without feeling.',
        'He played out of tune on purpose.'
      ],
      answer: 1,
      explanation: 'The passage explains he played carefully and softly "as though he were afraid of disturbing the sleeping block".'
    },
    {
      id: 'E26',
      section: 'Reading Comprehension',
      passage: COMP_PASSAGE,
      prompt: 'Why did Daniel stop playing abruptly on Tuesday evening?',
      options: [
        'His violin strings snapped in the rain.',
        'Mrs Tan told him to stop making noise.',
        'A football hit his music stand and soaked his sheet music.',
        'His mother called him upstairs for dinner.'
      ],
      answer: 2,
      explanation: 'Paragraph 3 states an errant football shot knocked his music stand over, soaking his sheet music in a puddle.'
    },
    {
      id: 'E27',
      section: 'Reading Comprehension',
      passage: COMP_PASSAGE,
      prompt: 'How did Mrs Tan feel when Daniel did not appear the next evening?',
      options: [
        'Relieved that the block was finally quiet.',
        'Annoyed that he had left his stand behind.',
        'She missed his music and felt the void deck was empty.',
        'Worried that his family had moved away.'
      ],
      answer: 2,
      explanation: 'Paragraph 4 says "The void deck felt strangely hollow" and she brought him dry music and a note asking him to keep playing.'
    },
    {
      id: 'E28',
      section: 'Reading Comprehension',
      passage: COMP_PASSAGE,
      prompt: 'Why did Mrs Tan laminate the sheet music she gave Daniel?',
      options: [
        'So it would not get ruined by water again.',
        'Because her late husband asked her to.',
        'To make the pages easier to fold into his pocket.',
        'Because the bakery required laminated papers.'
      ],
      answer: 0,
      explanation: 'Daniel’s music had just been soaked in a puddle on a rainy evening, so laminating the copies protected them.'
    },
    {
      id: 'E29',
      section: 'Reading Comprehension',
      passage: COMP_PASSAGE,
      prompt: 'What does the note signed by the six neighbours show?',
      options: [
        'They wanted Daniel to practise only on weekends.',
        'They had grown to appreciate his evening music.',
        'They were complaining about the boys playing football.',
        'They wanted Daniel to teach their children violin.'
      ],
      answer: 1,
      explanation: 'The note explicitly says: "We look forward to your music every night. Please keep playing—just before ten!"'
    },
    {
      id: 'E30',
      section: 'Reading Comprehension',
      passage: COMP_PASSAGE,
      prompt: 'Which word best describes Mrs Tan’s action at the end of the story?',
      options: ['Thoughtful', 'Strict', 'Boastful', 'Careless'],
      answer: 0,
      explanation: 'Preparing dry laminated sheet music and gathering neighbours to encourage Daniel shows thoughtfulness and kindness.'
    }
  ];

  const MATH_QUESTIONS = [
    {
      id: 'M1',
      section: 'Arithmetic & Operations',
      prompt: 'Find the value of 48 ÷ (6 + 2) × 3 − 5.',
      options: ['1', '13', '19', '37'],
      answer: 1,
      explanation: 'Follow order of operations: 6 + 2 = 8; 48 ÷ 8 = 6; 6 × 3 = 18; 18 − 5 = 13.'
    },
    {
      id: 'M2',
      section: 'Fractions & Decimals',
      prompt: 'Express 3 5/8 as a decimal.',
      options: ['3.58', '3.625', '3.65', '3.85'],
      answer: 1,
      explanation: '5 ÷ 8 = 0.625, so 3 5/8 = 3.625.'
    },
    {
      id: 'M3',
      section: 'Fractions & Decimals',
      prompt: '2/3 of a number is 24. What is 3/4 of the number?',
      options: ['18', '27', '32', '36'],
      answer: 1,
      explanation: '2 units = 24 → 1 unit = 12 → Whole number = 36. Then 3/4 × 36 = 27.'
    },
    {
      id: 'M4',
      section: 'Ratio & Proportion',
      prompt: 'The ratio of boys to girls in a hall is 3 : 5. There are 18 more girls than boys. How many pupils are there altogether?',
      options: ['45', '54', '72', '90'],
      answer: 2,
      explanation: 'Difference = 5 − 3 = 2 units = 18 → 1 unit = 9. Total = 8 units = 8 × 9 = 72.'
    },
    {
      id: 'M5',
      section: 'Percentage',
      prompt: 'A shirt originally costs $80. During a sale, a 15% discount is given. What is the sale price?',
      options: ['$65', '$68', '$72', '$92'],
      answer: 1,
      explanation: '15% of $80 = (15/100) × 80 = $12. Sale price = $80 − $12 = $68.'
    },
    {
      id: 'M6',
      section: 'Percentage',
      prompt: 'A school bag costs $120 before 9% GST. How much does it cost including GST?',
      options: ['$129.00', '$130.80', '$131.20', '$132.00'],
      answer: 1,
      explanation: '9% of $120 = 0.09 × 120 = $10.80. Total = $120 + $10.80 = $130.80.'
    },
    {
      id: 'M7',
      section: 'Average & Rate',
      prompt: 'The average of 4 numbers is 25. Three of the numbers are 18, 27, and 31. What is the fourth number?',
      options: ['22', '24', '26', '28'],
      answer: 1,
      explanation: 'Total of 4 numbers = 25 × 4 = 100. Sum of three = 18 + 27 + 31 = 76. Fourth = 100 − 76 = 24.'
    },
    {
      id: 'M8',
      section: 'Average & Rate',
      prompt: 'A car travels 135 km in 1.5 hours. What is its average speed?',
      options: ['80 km/h', '85 km/h', '90 km/h', '95 km/h'],
      answer: 2,
      explanation: 'Speed = Distance ÷ Time = 135 ÷ 1.5 = 270 ÷ 3 = 90 km/h.'
    },
    {
      id: 'M9',
      section: 'Average & Rate',
      prompt: 'John left home at 7:45 a.m. and reached school at 9:20 a.m. How long was his journey?',
      options: ['1 h 25 min', '1 h 35 min', '1 h 45 min', '2 h 25 min'],
      answer: 1,
      explanation: 'From 7:45 a.m. to 8:45 a.m. is 1 h. From 8:45 a.m. to 9:20 a.m. is 35 min. Total = 1 h 35 min.'
    },
    {
      id: 'M10',
      section: 'Algebra',
      prompt: 'Find the value of 4y − 7 when y = 6.',
      options: ['15', '17', '21', '31'],
      answer: 1,
      explanation: '4(6) − 7 = 24 − 7 = 17.'
    },
    {
      id: 'M11',
      section: 'Algebra',
      prompt: 'Simplify the expression: 5a + 3 − 2a + 7.',
      options: ['3a + 4', '3a + 10', '7a + 10', '13a'],
      answer: 1,
      explanation: 'Combine like terms: (5a − 2a) + (3 + 7) = 3a + 10.'
    },
    {
      id: 'M12',
      section: 'Geometry & Measurement',
      prompt: 'Three angles on a straight line are x°, 2x°, and 45°. Find the value of x.',
      options: ['35', '45', '55', '60'],
      answer: 1,
      explanation: 'Angles on a straight line sum to 180°: x + 2x + 45 = 180 → 3x = 135 → x = 45.'
    },
    {
      id: 'M13',
      section: 'Geometry & Measurement',
      prompt: 'In triangle ABC, AB = AC and ∠BAC = 54°. Find ∠ABC.',
      options: ['54°', '63°', '68°', '72°'],
      answer: 1,
      explanation: 'Since AB = AC, ∠ABC = ∠ACB. (180° − 54°) ÷ 2 = 126° ÷ 2 = 63°.'
    },
    {
      id: 'M14',
      section: 'Geometry & Measurement',
      prompt: 'The perimeter of a rectangle is 52 cm. Its length is 16 cm. What is its area?',
      options: ['128 cm²', '160 cm²', '192 cm²', '320 cm²'],
      answer: 1,
      explanation: 'Length + Breadth = 52 ÷ 2 = 26 cm. Breadth = 26 − 16 = 10 cm. Area = 16 × 10 = 160 cm².'
    },
    {
      id: 'M15',
      section: 'Geometry & Measurement',
      prompt: 'A circle has a radius of 7 cm. Find its area. (Take π = 22/7)',
      options: ['44 cm²', '88 cm²', '154 cm²', '616 cm²'],
      answer: 2,
      explanation: 'Area = πr² = (22/7) × 7 × 7 = 22 × 7 = 154 cm².'
    },
    {
      id: 'M16',
      section: 'Geometry & Measurement',
      prompt: 'A rectangular tank measuring 30 cm by 20 cm by 15 cm is 2/3 filled with water. How many litres of water are in the tank? (1 litre = 1000 cm³)',
      options: ['3 litres', '4.5 litres', '6 litres', '9 litres'],
      answer: 2,
      explanation: 'Total volume = 30 × 20 × 15 = 9000 cm³. Water = 2/3 × 9000 = 6000 cm³ = 6 litres.'
    },
    {
      id: 'M17',
      section: 'Fractions & Decimals',
      prompt: 'When a container is 3/5 full, it holds 18 litres of water. How many more litres of water are needed to fill it completely?',
      options: ['10 litres', '12 litres', '24 litres', '30 litres'],
      answer: 1,
      explanation: '3/5 = 18 L → 1/5 = 6 L. Remaining 2/5 = 2 × 6 = 12 litres.'
    },
    {
      id: 'M18',
      section: 'Ratio & Proportion',
      prompt: 'Ali had $60 and Ben had $40. After Ali gave some money to Ben, Ben had 3 times as much money as Ali. How much money did Ali give to Ben?',
      options: ['$20', '$25', '$30', '$35'],
      answer: 3,
      explanation: 'Total = $100 (unchanged). At the end, 4 units = $100 → Ali (1 unit) = $25. Ali gave $60 − $25 = $35.'
    },
    {
      id: 'M19',
      section: 'Average & Rate',
      prompt: 'Machine A prints 40 pages in 2 minutes. Machine B prints 60 pages in 4 minutes. Working together, how many pages can they print in 6 minutes?',
      options: ['180', '200', '210', '240'],
      answer: 2,
      explanation: 'Rate A = 20 pages/min; Rate B = 15 pages/min. Combined = 35 pages/min. In 6 mins: 35 × 6 = 210 pages.'
    },
    {
      id: 'M20',
      section: 'Arithmetic & Operations',
      prompt: 'What is the next number in the pattern: 3, 7, 13, 21, 31, ___ ?',
      options: ['41', '42', '43', '45'],
      answer: 2,
      explanation: 'The differences increase by 2 each time: +4, +6, +8, +10, +12. So 31 + 12 = 43.'
    }
  ];

  // State
  const state = {
    paper: 'english',
    mode: 'exam',
    questions: [],
    answers: [],
    checked: [],
    currentIndex: 0,
    secondsLeft: 0,
    totalSeconds: 0,
    timerId: null,
    finished: false
  };

  // Elements
  const setupScreen = document.getElementById('setup-screen');
  const quizScreen = document.getElementById('quiz-screen');
  const resultsScreen = document.getElementById('results-screen');
  const setupForm = document.getElementById('setup-form');

  const quizPaperTitle = document.getElementById('quiz-paper-title');
  const quizModeBadge = document.getElementById('quiz-mode-badge');
  const quizSectionBadge = document.getElementById('quiz-section-badge');
  const timerPill = document.getElementById('timer-pill');
  const timerDisplay = document.getElementById('timer-display');
  const progressText = document.getElementById('progress-text');
  const progressFill = document.getElementById('progress-fill');
  const quitBtn = document.getElementById('quit-btn');

  const quizBody = document.querySelector('.quiz-body');
  const passagePanel = document.getElementById('passage-panel');
  const passageTitle = document.getElementById('passage-title');
  const passageContent = document.getElementById('passage-content');

  const questionForm = document.getElementById('question-form');
  const questionLegend = document.getElementById('question-legend');
  const optionsContainer = document.getElementById('options-container');
  const practiceFeedback = document.getElementById('practice-feedback');

  const prevBtn = document.getElementById('prev-btn');
  const checkBtn = document.getElementById('check-btn');
  const nextBtn = document.getElementById('next-btn');
  const submitPaperBtn = document.getElementById('submit-paper-btn');

  const questionMap = document.getElementById('question-map');
  const answeredCount = document.getElementById('answered-count');

  const scoreValue = document.getElementById('score-value');
  const scoreFraction = document.getElementById('score-fraction');
  const resultsHeading = document.getElementById('results-heading');
  const levelBadge = document.getElementById('level-badge');
  const levelSummary = document.getElementById('level-summary');
  const timeSummary = document.getElementById('time-summary');
  const topicBreakdown = document.getElementById('topic-breakdown');
  const reviewList = document.getElementById('review-list');
  const retakeBtn = document.getElementById('retake-btn');
  const retryWrongBtn = document.getElementById('retry-wrong-btn');
  const showAllReviewBtn = document.getElementById('show-all-review-btn');
  const liveAnnouncer = document.getElementById('live-announcer');

  function announce(msg) {
    liveAnnouncer.textContent = '';
    requestAnimationFrame(() => {
      liveAnnouncer.textContent = msg;
    });
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function startTest(paper, mode) {
    state.paper = paper;
    state.mode = mode;
    state.questions = paper === 'english' ? ENGLISH_QUESTIONS : MATH_QUESTIONS;
    state.answers = new Array(state.questions.length).fill(null);
    state.checked = new Array(state.questions.length).fill(false);
    state.currentIndex = 0;
    state.finished = false;

    state.totalSeconds = paper === 'english' ? 25 * 60 : 18 * 60;
    state.secondsLeft = state.totalSeconds;

    quizPaperTitle.textContent =
      paper === 'english'
        ? 'SPERS-Sec / PSLE English Mock (30 MCQs)'
        : 'SPERS-Sec / PSLE Math Mock — No Calculator (20 MCQs)';
    quizModeBadge.textContent = mode === 'exam' ? 'Exam Mode (Timed)' : 'Practice Mode';

    if (mode === 'exam') {
      timerPill.hidden = false;
      timerPill.classList.remove('warning');
      timerDisplay.textContent = formatTime(state.secondsLeft);
      startTimer();
    } else {
      timerPill.hidden = true;
      stopTimer();
    }

    setupScreen.hidden = true;
    resultsScreen.hidden = true;
    quizScreen.hidden = false;

    document.title = `${paper === 'english' ? 'English' : 'Math'} Mock | SPERS-Sec`;
    renderQuestion();
    renderMap();
  }

  function startTimer() {
    stopTimer();
    state.timerId = setInterval(() => {
      state.secondsLeft -= 1;
      timerDisplay.textContent = formatTime(Math.max(0, state.secondsLeft));
      if (state.secondsLeft <= 120) {
        timerPill.classList.add('warning');
      }
      if (state.secondsLeft <= 0) {
        stopTimer();
        announce('Time is up. Submitting your mock test.');
        finishTest(true);
      }
    }, 1000);
  }

  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function renderPassage(q) {
    if (!q.passage) {
      passagePanel.hidden = true;
      quizBody.classList.remove('has-passage');
      passageContent.innerHTML = '';
      return;
    }

    passagePanel.hidden = false;
    quizBody.classList.add('has-passage');
    passageTitle.textContent = q.passage.title;
    passageContent.innerHTML = '';

    q.passage.paragraphs.forEach((text) => {
      const p = document.createElement('p');
      if (q.blankNumber) {
        const parts = text.split(/(\(\d+\) ______)/g);
        parts.forEach((part) => {
          const match = part.match(/^\((\d+)\) ______$/);
          if (match) {
            const num = Number(match[1]);
            const span = document.createElement('span');
            span.className = 'cloze-blank' + (num === q.blankNumber ? ' active-blank' : '');
            span.textContent = `(${num}) ______`;
            p.appendChild(span);
          } else {
            p.appendChild(document.createTextNode(part));
          }
        });
      } else {
        p.textContent = text;
      }
      passageContent.appendChild(p);
    });
  }

  function renderQuestion() {
    const idx = state.currentIndex;
    const total = state.questions.length;
    const q = state.questions[idx];
    const selected = state.answers[idx];
    const isChecked = state.mode === 'practice' && state.checked[idx];

    quizSectionBadge.textContent = q.section;
    progressText.textContent = `Question ${idx + 1} of ${total}`;
    progressFill.style.inlineSize = `${((idx + 1) / total) * 100}%`;

    renderPassage(q);

    questionLegend.textContent = `Q${idx + 1}. ${q.prompt}`;
    optionsContainer.innerHTML = '';

    const letters = ['A', 'B', 'C', 'D'];
    q.options.forEach((optText, optIdx) => {
      const item = document.createElement('div');
      item.className = 'option-item';
      if (selected === optIdx) item.classList.add('selected');

      if (isChecked) {
        if (optIdx === q.answer) item.classList.add('correct');
        else if (selected === optIdx && selected !== q.answer) item.classList.add('incorrect');
      }

      const inputId = `q-${q.id}-opt-${optIdx}`;
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = `q-${q.id}`;
      input.id = inputId;
      input.value = String(optIdx);
      input.checked = selected === optIdx;
      input.disabled = isChecked;

      input.addEventListener('change', () => {
        state.answers[idx] = optIdx;
        Array.from(optionsContainer.children).forEach((el, i) => {
          el.classList.toggle('selected', i === optIdx);
        });
        renderMap();
        if (state.mode === 'practice') {
          checkBtn.disabled = false;
        }
      });

      const label = document.createElement('label');
      label.htmlFor = inputId;
      label.textContent = `(${letters[optIdx]}) ${optText}`;

      item.appendChild(input);
      item.appendChild(label);
      optionsContainer.appendChild(item);
    });

    // Practice feedback
    if (isChecked) {
      const correct = selected === q.answer;
      practiceFeedback.hidden = false;
      practiceFeedback.className = `feedback-box ${correct ? 'is-correct' : 'is-incorrect'}`;
      practiceFeedback.textContent = `${correct ? '✓ Correct! ' : `✕ Incorrect (Answer: ${letters[q.answer]}). `}${q.explanation}`;
    } else {
      practiceFeedback.hidden = true;
      practiceFeedback.textContent = '';
    }

    // Navigation buttons
    prevBtn.disabled = idx === 0;
    const isLast = idx === total - 1;
    nextBtn.hidden = isLast;
    submitPaperBtn.hidden = !isLast;

    if (state.mode === 'practice') {
      checkBtn.hidden = isChecked;
      checkBtn.disabled = selected === null;
    } else {
      checkBtn.hidden = true;
    }

    renderMap();
  }

  function renderMap() {
    const answered = state.answers.filter((a) => a !== null).length;
    answeredCount.textContent = `${answered} / ${state.questions.length} answered`;
    questionMap.innerHTML = '';

    state.questions.forEach((q, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'map-btn';
      if (state.answers[i] !== null) btn.classList.add('answered');
      if (i === state.currentIndex) {
        btn.classList.add('current');
        btn.setAttribute('aria-current', 'step');
      }
      btn.textContent = String(i + 1);
      btn.setAttribute('aria-label', `Go to question ${i + 1}`);
      btn.addEventListener('click', () => {
        state.currentIndex = i;
        renderQuestion();
      });
      questionMap.appendChild(btn);
    });
  }

  function getDiagnosticBand(pct) {
    if (pct >= 85) {
      return {
        badge: 'Band 1: Independent / Top Autonomous Target (85%+)',
        summary: 'Strong command of Singapore-standard English/Math MCQs. Ready for top-tier SPERS-Sec choices.'
      };
    }
    if (pct >= 70) {
      return {
        badge: 'Band 2: Strong Autonomous / G3 Readiness (70%–84%)',
        summary: 'Solid foundation. Polishing speed and weaker sub-topics will push him into the top band.'
      };
    }
    if (pct >= 50) {
      return {
        badge: 'Band 3: Developing — Targeted Practice Needed (50%–69%)',
        summary: 'Understands core ideas, but needs focused drilling on Singapore-style phrasing, timing, and accuracy.'
      };
    }
    return {
      badge: 'Band 4: Foundation Building (<50%)',
      summary: 'Significant syllabus or format gaps detected. Start with topical P5/P6 Singapore workbooks before timed mocks.'
    };
  }

  function renderReview(onlyIncorrect) {
    const letters = ['A', 'B', 'C', 'D'];
    reviewList.innerHTML = '';

    state.questions.forEach((q, i) => {
      const userAns = state.answers[i];
      const isCorrect = userAns === q.answer;
      if (onlyIncorrect && isCorrect) return;

      const item = document.createElement('article');
      item.className = `review-item ${isCorrect ? 'correct' : 'incorrect'}`;

      const meta = document.createElement('div');
      meta.className = 'review-meta';
      meta.innerHTML = `<span>Q${i + 1} • ${q.section}</span><span class="review-status ${isCorrect ? 'correct' : 'incorrect'}">${isCorrect ? '✓ Correct' : '✕ Incorrect'}</span>`;

      const qText = document.createElement('p');
      qText.className = 'review-q';
      qText.textContent = q.prompt;

      const ansText = document.createElement('p');
      ansText.className = 'review-answers';
      const userLabel = userAns !== null ? `(${letters[userAns]}) ${q.options[userAns]}` : 'Not answered';
      const corrLabel = `(${letters[q.answer]}) ${q.options[q.answer]}`;
      ansText.innerHTML = `<strong>Your answer:</strong> ${userLabel} &nbsp;|&nbsp; <strong>Correct answer:</strong> ${corrLabel}`;

      const expText = document.createElement('p');
      expText.className = 'review-exp';
      expText.textContent = `Explanation: ${q.explanation}`;

      item.appendChild(meta);
      item.appendChild(qText);
      item.appendChild(ansText);
      item.appendChild(expText);
      reviewList.appendChild(item);
    });
  }

  function finishTest(autoSubmitted = false) {
    stopTimer();
    state.finished = true;

    const total = state.questions.length;
    let correctCount = 0;
    const topicStats = {};

    state.questions.forEach((q, i) => {
      if (!topicStats[q.section]) {
        topicStats[q.section] = { correct: 0, total: 0 };
      }
      topicStats[q.section].total += 1;
      if (state.answers[i] === q.answer) {
        correctCount += 1;
        topicStats[q.section].correct += 1;
      }
    });

    const pct = Math.round((correctCount / total) * 100);
    const band = getDiagnosticBand(pct);

    scoreValue.textContent = `${pct}%`;
    scoreFraction.textContent = `${correctCount} / ${total}`;
    levelBadge.textContent = band.badge;
    levelSummary.textContent = band.summary;

    if (state.mode === 'exam') {
      const used = state.totalSeconds - Math.max(0, state.secondsLeft);
      timeSummary.textContent = `${autoSubmitted ? 'Time expired • ' : ''}Time taken: ${formatTime(used)} of ${formatTime(state.totalSeconds)}`;
    } else {
      timeSummary.textContent = 'Completed in Untimed Practice Mode';
    }

    topicBreakdown.innerHTML = '';
    Object.entries(topicStats).forEach(([topic, stats]) => {
      const tile = document.createElement('div');
      tile.className = 'topic-tile';
      const topicPct = Math.round((stats.correct / stats.total) * 100);
      tile.innerHTML = `<div class="topic-name">${topic}</div><div class="topic-score">${stats.correct} / ${stats.total} (${topicPct}%)</div>`;
      topicBreakdown.appendChild(tile);
    });

    const hasWrong = correctCount < total;
    retryWrongBtn.hidden = !hasWrong;
    showAllReviewBtn.hidden = true;

    renderReview(false);

    quizScreen.hidden = true;
    resultsScreen.hidden = false;
    document.title = `Results (${pct}%) | SPERS-Sec Mock`;
    resultsHeading.focus();
  }

  // Event Listeners
  setupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(setupForm);
    startTest(formData.get('paper'), formData.get('mode'));
  });

  prevBtn.addEventListener('click', () => {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      renderQuestion();
    }
  });

  nextBtn.addEventListener('click', () => {
    if (state.currentIndex < state.questions.length - 1) {
      state.currentIndex += 1;
      renderQuestion();
    }
  });

  checkBtn.addEventListener('click', () => {
    const idx = state.currentIndex;
    if (state.answers[idx] === null) return;
    state.checked[idx] = true;
    renderQuestion();
  });

  questionForm.addEventListener('submit', (e) => {
    e.preventDefault();
    finishTest(false);
  });

  quitBtn.addEventListener('click', () => {
    stopTimer();
    quizScreen.hidden = true;
    resultsScreen.hidden = true;
    setupScreen.hidden = false;
    document.title = 'SPERS-Sec (Sec 1) & PSLE MCQ Mock Test | Secondary Preparation';
  });

  retakeBtn.addEventListener('click', () => {
    resultsScreen.hidden = true;
    setupScreen.hidden = false;
    document.title = 'SPERS-Sec (Sec 1) & PSLE MCQ Mock Test | Secondary Preparation';
  });

  retryWrongBtn.addEventListener('click', () => {
    renderReview(true);
    retryWrongBtn.hidden = true;
    showAllReviewBtn.hidden = false;
  });

  showAllReviewBtn.addEventListener('click', () => {
    renderReview(false);
    showAllReviewBtn.hidden = true;
    retryWrongBtn.hidden = false;
  });
})();
