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

  const SCIENCE_QUESTIONS = [
    {
      id: 'S1',
      section: 'Diversity',
      prompt: 'Which property explains why copper is used to make electrical wires while plastic is used to coat them?',
      options: [
        'Copper is flexible and plastic is magnetic.',
        'Copper is a good conductor of electricity and plastic is an electrical insulator.',
        'Copper is lighter than plastic.',
        'Plastic conducts electricity faster than copper.'
      ],
      answer: 1,
      explanation: 'Copper conducts electricity well, while plastic is an insulator that prevents electric shocks.'
    },
    {
      id: 'S2',
      section: 'Diversity',
      prompt: 'A student groups Organism X with fungi instead of plants. Which observation best supports this?',
      options: [
        'Organism X grows on damp bread and does not make its own food.',
        'Organism X has green leaves.',
        'Organism X needs sunlight to survive.',
        'Organism X produces seeds inside fruits.'
      ],
      answer: 0,
      explanation: 'Fungi do not have chlorophyll, cannot photosynthesise, and reproduce by spores.'
    },
    {
      id: 'S3',
      section: 'Cycles',
      prompt: 'Which of the following correctly shows the 4-stage life cycle of a butterfly?',
      options: [
        'Egg → Nymph → Pupa → Adult',
        'Egg → Larva → Pupa → Adult',
        'Egg → Pupa → Larva → Adult',
        'Egg → Tadpole → Nymph → Adult'
      ],
      answer: 1,
      explanation: 'A butterfly undergoes complete metamorphosis: Egg → Larva (caterpillar) → Pupa → Adult.'
    },
    {
      id: 'S4',
      section: 'Cycles',
      prompt: 'On a humid day, wet clothes take longer to dry because:',
      options: [
        'the air already contains a large amount of water vapour',
        'water freezes inside the cloth',
        'wind speed is always zero',
        'clothes absorb heat from water vapour'
      ],
      answer: 0,
      explanation: 'Higher humidity means the surrounding air holds more water vapour, slowing down evaporation.'
    },
    {
      id: 'S5',
      section: 'Cycles',
      prompt: 'When ice melts into water at 0 °C, what happens to its temperature while it is melting?',
      options: [
        'It rises steadily to 100 °C.',
        'It drops below 0 °C.',
        'It remains constant at 0 °C until all the ice has melted.',
        'It fluctuates up and down.'
      ],
      answer: 2,
      explanation: 'During a change of state (melting), heat absorbed is used to melt the ice while temperature stays at 0 °C.'
    },
    {
      id: 'S6',
      section: 'Cycles',
      prompt: 'A seed needs water, warmth, and ______ to germinate.',
      options: ['sunlight', 'soil', 'oxygen (air)', 'fertiliser'],
      answer: 2,
      explanation: 'Germination requires water, warmth, and oxygen; seedlings only need sunlight after leaves grow.'
    },
    {
      id: 'S7',
      section: 'Systems',
      prompt: 'A ring of bark (containing the food-carrying tubes) is removed from a stem. What happens above the cut after a few weeks?',
      options: [
        'The stem above the cut swells because food cannot travel downwards.',
        'The leaves wither immediately because water cannot reach them.',
        'The roots grow faster.',
        'Nothing changes.'
      ],
      answer: 0,
      explanation: 'Removing food-carrying tubes (phloem) stops sugar made in the leaves from moving down, causing swelling above the cut.'
    },
    {
      id: 'S8',
      section: 'Systems',
      prompt: 'Which human organ system breaks down food into simpler substances that can be absorbed into the blood?',
      options: ['Respiratory system', 'Circulatory system', 'Digestive system', 'Skeletal system'],
      answer: 2,
      explanation: 'The digestive system breaks down food into simpler substances absorbed mainly in the small intestine.'
    },
    {
      id: 'S9',
      section: 'Systems',
      prompt: 'Compared to inhaled air, exhaled air contains:',
      options: [
        'more oxygen and less carbon dioxide',
        'less oxygen and more carbon dioxide',
        'no nitrogen at all',
        'less water vapour'
      ],
      answer: 1,
      explanation: 'Body cells use oxygen and produce carbon dioxide, so exhaled air has less oxygen and more carbon dioxide.'
    },
    {
      id: 'S10',
      section: 'Systems',
      prompt: 'In a circuit with one battery and two bulbs connected in SERIES, what happens if a third identical bulb is added in series?',
      options: [
        'All three bulbs become brighter.',
        'All three bulbs become dimmer.',
        'Only the new bulb lights up.',
        'The battery lasts forever.'
      ],
      answer: 1,
      explanation: 'Adding more bulbs in series increases resistance and shares the battery’s electrical energy, making bulbs dimmer.'
    },
    {
      id: 'S11',
      section: 'Systems',
      prompt: 'Which part of the human heart pumps oxygen-rich blood to the rest of the body?',
      options: ['Right side of the heart', 'Left side of the heart', 'Windpipe', 'Diaphragm'],
      answer: 1,
      explanation: 'The left side of the heart receives oxygen-rich blood from the lungs and pumps it to the rest of the body.'
    },
    {
      id: 'S12',
      section: 'Interactions',
      prompt: 'Which of the following is a non-contact force?',
      options: ['Friction', 'Magnetic force', 'Push from a hand', 'Air resistance'],
      answer: 1,
      explanation: 'Magnetic force (and gravity) can act at a distance without physical contact.'
    },
    {
      id: 'S13',
      section: 'Interactions',
      prompt: 'A wooden block is pulled across sandpaper and then across smooth glass using a spring balance. Why is the reading smaller on glass?',
      options: [
        'Glass has less friction than sandpaper.',
        'Gravity disappears on glass.',
        'The block has less mass on glass.',
        'Glass attracts wood.'
      ],
      answer: 0,
      explanation: 'Smooth glass produces less friction, so less pulling force is needed.'
    },
    {
      id: 'S14',
      section: 'Interactions',
      prompt: 'Which adaptation helps water hyacinth plants float on the surface of a pond?',
      options: [
        'Deep taproots',
        'Swollen leaf stalks filled with air spaces',
        'Needle-like leaves',
        'Thick waxy stems'
      ],
      answer: 1,
      explanation: 'Air spaces in the swollen leaf stalks trap air, keeping the plant buoyant.'
    },
    {
      id: 'S15',
      section: 'Interactions',
      prompt: 'Which organism in a food web is a producer?',
      options: ['Caterpillar', 'Sparrow', 'Green fern', 'Mushroom'],
      answer: 2,
      explanation: 'Green plants like ferns make their own food via photosynthesis and are producers.'
    },
    {
      id: 'S16',
      section: 'Interactions',
      prompt: 'Excessive burning of fossil fuels increases carbon dioxide in the atmosphere, which mainly leads to:',
      options: ['global warming', 'soil erosion', 'more oxygen in the air', 'faster seed dispersal'],
      answer: 0,
      explanation: 'Carbon dioxide traps heat in the atmosphere, contributing to global warming.'
    },
    {
      id: 'S17',
      section: 'Energy',
      prompt: 'A ball is held at the top of a ramp and released. As it rolls down, what energy conversion occurs?',
      options: [
        'Kinetic energy → Gravitational potential energy',
        'Gravitational potential energy → Kinetic energy (and some heat/sound)',
        'Chemical energy → Light energy',
        'Electrical energy → Potential energy'
      ],
      answer: 1,
      explanation: 'As height decreases and speed increases, gravitational potential energy converts into kinetic energy.'
    },
    {
      id: 'S18',
      section: 'Energy',
      prompt: 'Why can we see a book lying on a desk in a lit room?',
      options: [
        'The book produces its own light.',
        'Light from the lamp reflects off the book into our eyes.',
        'Our eyes shoot light rays onto the book.',
        'Heat from the lamp turns into a shadow.'
      ],
      answer: 1,
      explanation: 'We see non-luminous objects when light reflects off their surfaces into our eyes.'
    },
    {
      id: 'S19',
      section: 'Energy',
      prompt: 'Which experiment proves that light travels in straight lines?',
      options: [
        'Shining a torch through three cards with holes aligned in a straight row',
        'Stirring sugar into hot water',
        'Bringing two magnets together',
        'Placing a plant in a dark cupboard'
      ],
      answer: 0,
      explanation: 'Light passes through all three holes only when they are aligned in a straight line.'
    },
    {
      id: 'S20',
      section: 'Energy',
      prompt: 'A potted plant is kept in the dark for 48 hours before a leaf is tested with iodine solution. Why?',
      options: [
        'To destarch the leaf so any starch found later was made during the experiment',
        'To make the leaf grow faster',
        'To remove all water from the roots',
        'To turn the chlorophyll blue'
      ],
      answer: 0,
      explanation: 'Keeping the plant in the dark uses up existing starch (destarching) before testing photosynthesis.'
    }
  ];

  const CHINESE_COMP_PASSAGE = {
    title: '阅读理解短文：诚实的报酬',
    paragraphs: [
      '放学回家的路上，小杰在巴士站的长椅上发现了一个黑色的钱包。他打开一看，里面不仅有几张钞票，还有一张身份证和几张银行卡。小杰心想：失主一定非常着急。',
      '他在原地等了二十分钟，可是没有人回来找。天色渐渐暗了，小杰想起妈妈常说的话：“不是自己的东西，一分钱也不能拿。”于是，他决定把钱包送到附近的邻里警局。',
      '警察叔叔表扬了小杰的诚实，并很快联系上了失主陈先生。第二天，陈先生特意写了一封感谢信送到小杰的学校。校长在周会上表扬了小杰，全校同学都为他鼓掌。'
    ]
  };

  const CHINESE_QUESTIONS = [
    {
      id: 'C1',
      section: '汉语拼音',
      prompt: '选出「鼓励」的正确汉语拼音：',
      options: ['gǔ lì', 'kǔ lì', 'gū lì', 'gǔ lǐ'],
      answer: 0,
      explanation: '「鼓励」读作 gǔ lì。'
    },
    {
      id: 'C2',
      section: '汉语拼音',
      prompt: '选出「清楚」的正确汉语拼音：',
      options: ['qīn chǔ', 'qīng chu', 'chīng chǔ', 'qīng zhǔ'],
      answer: 1,
      explanation: '「清楚」读作 qīng chu（前鼻音/后鼻音注意：qīng 为后鼻音）。'
    },
    {
      id: 'C3',
      section: '汉语拼音',
      prompt: '选出「负责」的正确汉语拼音：',
      options: ['fù zhé', 'fú zé', 'fù zé', 'hù zé'],
      answer: 2,
      explanation: '「负责」读作 fù zé（zé 为平舌音）。'
    },
    {
      id: 'C4',
      section: '汉语拼音',
      prompt: '选出「温暖」的正确汉语拼音：',
      options: ['wēn nuǎn', 'wēn luǎn', 'wěn nuǎn', 'yūn nuǎn'],
      answer: 0,
      explanation: '「温暖」读作 wēn nuǎn。'
    },
    {
      id: 'C5',
      section: '辨字与词语',
      prompt: '我们要养成良好的卫生习惯，饭前便后要（ ）洗手。',
      options: ['勤快', '记得', '忘记', '随便'],
      answer: 1,
      explanation: '「记得洗手」符合日常提醒与句意。'
    },
    {
      id: 'C6',
      section: '辨字与词语',
      prompt: '经过几个月的刻苦训练，他的游泳（ ）提高了很多。',
      options: ['水平', '和平', '公平', '平常'],
      answer: 0,
      explanation: '「提高水平」是常用搭配。'
    },
    {
      id: 'C7',
      section: '辨字与词语',
      prompt: '公园里种满了五颜六色的花朵，真是（ ）极了！',
      options: ["美丽", "丑陋", "无聊", "吵闹"],
      answer: 0,
      explanation: '形容花朵好看用「美丽」。'
    },
    {
      id: 'C8',
      section: '辨字与词语',
      prompt: '哪一个字填入括号最合适？「大家一起（ ）量，看看怎样解决这个问题。」',
      options: ['商', '伤', '赏', '上'],
      answer: 0,
      explanation: '「商量」表示一起讨论。'
    },
    {
      id: 'C9',
      section: '辨字与词语',
      prompt: '哪一个字填入括号最合适？「请把你的名字（ ）写在答题纸上。」',
      options: ['清', '青', '晴', '请'],
      answer: 0,
      explanation: '「清楚地写」或「写清」使用三点水的「清」。'
    },
    {
      id: 'C10',
      section: '辨字与词语',
      prompt: '遇到不懂的生词时，我们可以（ ）词典。',
      options: ['查', '看', '写', '听'],
      answer: 0,
      explanation: '「查词典」是标准搭配。'
    },
    {
      id: 'C11',
      section: '关联词与句式',
      prompt: '（ ）今天风很大，（ ）同学们还是准时到操场集合。',
      options: ['因为……所以……', '虽然……但是……', '如果……就……', '不仅……而且……'],
      answer: 1,
      explanation: '前后句意转折，应选「虽然……但是……」。'
    },
    {
      id: 'C12',
      section: '关联词与句式',
      prompt: '（ ）平时多阅读，作文水平（ ）会进步。',
      options: ['只要……就……', '虽然……但是……', '即使……也……', '不是……而是……'],
      answer: 0,
      explanation: '「只要……就……」表示充分条件。'
    },
    {
      id: 'C13',
      section: '关联词与句式',
      prompt: '（ ）他生病发烧了，（ ）今天没来上课。',
      options: ['因为……所以……', '虽然……但是……', '如果……就……', '不但……而且……'],
      answer: 0,
      explanation: '前因后果，应使用「因为……所以……」。'
    },
    {
      id: 'C14',
      section: '关联词与句式',
      prompt: '下列哪一句没有语病？',
      options: [
        '我们要爱护校园里的一草一木。',
        '校园里的一草一木我们要爱护它非常。',
        '爱护校园里的一草一木是我们要。',
        '我们一草一木要爱护在校园里。'
      ],
      answer: 0,
      explanation: '第一句主谓宾完整、语序正确。'
    },
    {
      id: 'C15',
      section: '成语与俗语',
      prompt: '他做事总是（ ），所以常常出错。',
      options: ['马马虎虎', '一丝不苟', '聚精会神', '全神贯注'],
      answer: 0,
      explanation: '「马马虎虎」形容做事不认真、粗心大意。'
    },
    {
      id: 'C16',
      section: '成语与俗语',
      prompt: '同学之间应该（ ），共同进步。',
      options: ['互相帮助', '斤斤计较', '自以为是', '冷嘲热讽'],
      answer: 0,
      explanation: '「互相帮助」符合同学相处的正面语境。'
    },
    {
      id: 'C17',
      section: '阅读理解',
      passage: CHINESE_COMP_PASSAGE,
      prompt: '小杰在哪里发现了黑色的钱包？',
      options: ['在教室里', '在巴士站的长椅上', '在邻里警局门口', '在家里'],
      answer: 1,
      explanation: '第一段提到「小杰在巴士站的长椅上发现了一个黑色的钱包」。'
    },
    {
      id: 'C18',
      section: '阅读理解',
      passage: CHINESE_COMP_PASSAGE,
      prompt: '小杰在原地等了二十分钟后，为什么把钱包送到警局？',
      options: [
        '因为天色渐暗且没人回来找，他想起妈妈的话决定交公',
        '因为他想拿钱包去买东西',
        '因为陈先生打电话叫他送去警局',
        '因为长椅坏了'
      ],
      answer: 0,
      explanation: '第二段说明等了二十分钟没人来找，天色渐暗，他记住妈妈的话「不是自己的东西，一分钱也不能拿」，于是送到警局。'
    },
    {
      id: 'C19',
      section: '阅读理解',
      passage: CHINESE_COMP_PASSAGE,
      prompt: '失主陈先生后来做了什么来感谢小杰？',
      options: [
        '送了他很多钱',
        '写了一封感谢信送到小杰的学校',
        '请他吃了一顿大餐',
        '送了他一辆新脚踏车'
      ],
      answer: 1,
      explanation: '第三段提到「陈先生特意写了一封感谢信送到小杰的学校」。'
    },
    {
      id: 'C20',
      section: '阅读理解',
      passage: CHINESE_COMP_PASSAGE,
      prompt: '这个故事主要赞扬小杰的什么品质？',
      options: ['勇敢', '拾金不昧、诚实', '聪明', '幽默'],
      answer: 1,
      explanation: '故事标题与内容都赞扬了小杰拾金不昧、诚实的品质。'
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
    finished: false,
    traditionalChinese: false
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
  const zhToggleBtn = document.getElementById('zh-toggle-btn');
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

  function fmtZh(text) {
    if (state.paper === 'chinese' && state.traditionalChinese && window.SPERS_ZH) {
      return window.SPERS_ZH.toTraditional(text);
    }
    return text;
  }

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
    const banks = {
      english: ENGLISH_QUESTIONS,
      math: MATH_QUESTIONS,
      science: SCIENCE_QUESTIONS,
      chinese: CHINESE_QUESTIONS
    };
    const durations = {
      english: 25 * 60,
      math: 18 * 60,
      science: 20 * 60,
      chinese: 20 * 60
    };
    const titles = {
      english: 'SPERS-Sec / PSLE English Mock (30 MCQs)',
      math: 'SPERS-Sec / PSLE Math Mock — No Calculator (20 MCQs)',
      science: 'PSLE Science Mock (20 MCQs)',
      chinese: 'PSLE Chinese / 小六华文 Mock (20 MCQs)'
    };

    state.questions = banks[paper] || ENGLISH_QUESTIONS;
    state.answers = new Array(state.questions.length).fill(null);
    state.checked = new Array(state.questions.length).fill(false);
    state.currentIndex = 0;
    state.finished = false;

    state.totalSeconds = durations[paper] || 20 * 60;
    state.secondsLeft = state.totalSeconds;

    quizPaperTitle.textContent = titles[paper] || titles.english;
    quizModeBadge.textContent = mode === 'exam' ? 'Exam Mode (Timed)' : 'Practice Mode';
    if (zhToggleBtn) {
      zhToggleBtn.hidden = paper !== 'chinese';
      zhToggleBtn.setAttribute('aria-pressed', String(state.traditionalChinese));
      zhToggleBtn.textContent = state.traditionalChinese ? '简体中文' : '繁體中文';
    }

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
    passageTitle.textContent = fmtZh(q.passage.title);
    passageContent.innerHTML = '';

    q.passage.paragraphs.forEach((rawText) => {
      const text = fmtZh(rawText);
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

    quizSectionBadge.textContent = fmtZh(q.section);
    progressText.textContent = `Question ${idx + 1} of ${total}`;
    progressFill.style.inlineSize = `${((idx + 1) / total) * 100}%`;

    renderPassage(q);

    questionLegend.textContent = `Q${idx + 1}. ${fmtZh(q.prompt)}`;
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
      label.textContent = `(${letters[optIdx]}) ${fmtZh(optText)}`;

      item.appendChild(input);
      item.appendChild(label);
      optionsContainer.appendChild(item);
    });

    // Practice feedback
    if (isChecked) {
      const correct = selected === q.answer;
      practiceFeedback.hidden = false;
      practiceFeedback.className = `feedback-box ${correct ? 'is-correct' : 'is-incorrect'}`;
      practiceFeedback.textContent = `${correct ? '✓ Correct! ' : `✕ Incorrect (Answer: ${letters[q.answer]}). `}${fmtZh(q.explanation)}`;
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
      meta.innerHTML = `<span>Q${i + 1} • ${fmtZh(q.section)}</span><span class="review-status ${isCorrect ? 'correct' : 'incorrect'}">${isCorrect ? '✓ Correct' : '✕ Incorrect'}</span>`;

      const qText = document.createElement('p');
      qText.className = 'review-q';
      qText.textContent = fmtZh(q.prompt);

      const ansText = document.createElement('p');
      ansText.className = 'review-answers';
      const userLabel = userAns !== null ? `(${letters[userAns]}) ${fmtZh(q.options[userAns])}` : 'Not answered';
      const corrLabel = `(${letters[q.answer]}) ${fmtZh(q.options[q.answer])}`;
      ansText.innerHTML = `<strong>Your answer:</strong> ${userLabel} &nbsp;|&nbsp; <strong>Correct answer:</strong> ${corrLabel}`;

      const expText = document.createElement('p');
      expText.className = 'review-exp';
      expText.textContent = `Explanation: ${fmtZh(q.explanation)}`;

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

  if (zhToggleBtn) {
    zhToggleBtn.addEventListener('click', () => {
      state.traditionalChinese = !state.traditionalChinese;
      zhToggleBtn.setAttribute('aria-pressed', String(state.traditionalChinese));
      zhToggleBtn.textContent = state.traditionalChinese ? '简体中文' : '繁體中文';
      renderQuestion();
    });
  }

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
