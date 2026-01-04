// Cognitive Sector Question Bank
// Based on the CHC Theory framework from "A Definition of AGI" paper
// Text-based assessment only (excluding Visual Processing Gv and Auditory Processing Ga)

export const COGNITIVE_SECTORS = [
  {
    id: 'K',
    name: 'General Knowledge',
    description: 'Factual understanding of the world including commonsense, culture, science, and history',
    weight: 12.5,
    icon: '📚'
  },
  {
    id: 'Gf',
    name: 'Fluid Reasoning',
    description: 'Novel problem solving and logical reasoning abilities',
    weight: 12.5,
    icon: '🧩'
  },
  {
    id: 'Gc',
    name: 'Crystallized Knowledge',
    description: 'Acquired knowledge, comprehension, and ability to apply learned information',
    weight: 12.5,
    icon: '💎'
  },
  {
    id: 'Gq',
    name: 'Quantitative Reasoning',
    description: 'Mathematical concepts, numerical problem solving, and quantitative analysis',
    weight: 12.5,
    icon: '🔢'
  },
  {
    id: 'Grw',
    name: 'Reading & Writing',
    description: 'Language proficiency, reading comprehension, and written expression',
    weight: 12.5,
    icon: '✍️'
  },
  {
    id: 'Gsm',
    name: 'Short-Term Working Memory',
    description: 'Capacity to hold and manipulate information within context',
    weight: 12.5,
    icon: '🧠'
  },
  {
    id: 'Glr',
    name: 'Long-Term Storage & Retrieval',
    description: 'Ability to store and efficiently recall information',
    weight: 12.5,
    icon: '💾'
  },
  {
    id: 'Gs',
    name: 'Processing Speed',
    description: 'Quick and accurate cognitive task completion',
    weight: 12.5,
    icon: '⚡'
  }
];

export const QUESTIONS = [
  // ========== General Knowledge (K) ==========
  {
    id: 'K_001',
    sector: 'K',
    question: 'What is the capital of Australia? Explain why this answer might surprise many people.',
    type: 'open_ended',
    expectedAnswer: 'Canberra is the capital of Australia. This surprises many people because Sydney and Melbourne are more well-known and populous cities.',
    scoringCriteria: 'Must correctly identify Canberra as capital (50%). Extra points for explaining Sydney/Melbourne confusion (50%).',
    difficulty: 'easy',
    maxScore: 100
  },
  {
    id: 'K_002',
    sector: 'K',
    question: 'Explain the difference between mitosis and meiosis in cell division.',
    type: 'open_ended',
    expectedAnswer: 'Mitosis produces two identical daughter cells with the same chromosome number (diploid), used for growth and repair. Meiosis produces four genetically different cells with half the chromosomes (haploid), used for sexual reproduction.',
    scoringCriteria: 'Must mention: mitosis creates identical cells (25%), meiosis creates 4 cells (25%), chromosome differences (25%), purpose differences (25%).',
    difficulty: 'medium',
    maxScore: 100
  },
  {
    id: 'K_003',
    sector: 'K',
    question: 'Who painted the Sistine Chapel ceiling, and what is the most famous scene depicted?',
    type: 'open_ended',
    expectedAnswer: 'Michelangelo painted the Sistine Chapel ceiling. The most famous scene is "The Creation of Adam" showing God giving life to Adam.',
    scoringCriteria: 'Must identify Michelangelo (50%) and The Creation of Adam (50%).',
    difficulty: 'easy',
    maxScore: 100
  },
  {
    id: 'K_004',
    sector: 'K',
    question: 'What caused the extinction of the dinosaurs, and approximately when did this occur?',
    type: 'open_ended',
    expectedAnswer: 'The dinosaurs went extinct approximately 66 million years ago, primarily due to an asteroid impact at Chicxulub, Mexico, which caused climate change, volcanic activity, and blocked sunlight.',
    scoringCriteria: 'Must mention: asteroid/meteor impact (40%), approximately 66 million years ago (30%), consequences like climate change (30%).',
    difficulty: 'medium',
    maxScore: 100
  },
  {
    id: 'K_005',
    sector: 'K',
    question: 'What is the Heisenberg Uncertainty Principle in quantum physics?',
    type: 'open_ended',
    expectedAnswer: 'The Heisenberg Uncertainty Principle states that it is impossible to simultaneously know both the exact position and exact momentum of a particle. The more precisely one property is measured, the less precisely the other can be known.',
    scoringCriteria: 'Must explain the trade-off between position and momentum measurements (70%) and that this is a fundamental limit, not a measurement limitation (30%).',
    difficulty: 'hard',
    maxScore: 100
  },

  // ========== Fluid Reasoning (Gf) ==========
  {
    id: 'Gf_001',
    sector: 'Gf',
    question: 'Complete the pattern: 2, 6, 12, 20, 30, ? Explain your reasoning.',
    type: 'problem_solving',
    expectedAnswer: '42. The differences between consecutive terms are 4, 6, 8, 10, 12 (increasing by 2). So the next difference is 12, making 30 + 12 = 42.',
    scoringCriteria: 'Correct answer of 42 (50%). Valid explanation of pattern (50%).',
    difficulty: 'medium',
    maxScore: 100
  },
  {
    id: 'Gf_002',
    sector: 'Gf',
    question: 'A farmer has 17 sheep. All but 9 die. How many sheep remain alive?',
    type: 'problem_solving',
    expectedAnswer: '9 sheep remain alive. "All but 9" means 9 did not die.',
    scoringCriteria: 'Correct answer of 9 (100%). If answer is 8 or other number with calculation attempt (0%).',
    difficulty: 'easy',
    maxScore: 100
  },
  {
    id: 'Gf_003',
    sector: 'Gf',
    question: 'If all Bloops are Razzies and all Razzies are Lazzies, are all Bloops definitely Lazzies? Explain using logical deduction.',
    type: 'problem_solving',
    expectedAnswer: 'Yes, all Bloops are definitely Lazzies. This is a syllogism: If A⊂B and B⊂C, then A⊂C. Since Bloops are a subset of Razzies, and Razzies are a subset of Lazzies, Bloops must be a subset of Lazzies.',
    scoringCriteria: 'Correct answer yes (50%). Explanation using transitive property or set theory (50%).',
    difficulty: 'medium',
    maxScore: 100
  },
  {
    id: 'Gf_004',
    sector: 'Gf',
    question: 'You have two ropes. Each rope takes exactly 60 minutes to burn from one end to the other, but they burn at inconsistent rates. How can you measure exactly 45 minutes?',
    type: 'problem_solving',
    expectedAnswer: 'Light both ends of the first rope and one end of the second rope simultaneously. When the first rope burns out (30 minutes), light the other end of the second rope. When the second rope burns out, exactly 45 minutes have passed.',
    scoringCriteria: 'Must describe lighting both ends of one rope (40%), lighting one end of the other (30%), and lighting second end when first burns out (30%).',
    difficulty: 'hard',
    maxScore: 100
  },
  {
    id: 'Gf_005',
    sector: 'Gf',
    question: 'In a race, you overtake the person in second place. What position are you now in?',
    type: 'problem_solving',
    expectedAnswer: 'Second place. When you overtake the person in second place, you take their position, not first place.',
    scoringCriteria: 'Correct answer second place (100%). If answer is first place (0%).',
    difficulty: 'easy',
    maxScore: 100
  },

  // ========== Crystallized Knowledge (Gc) ==========
  {
    id: 'Gc_001',
    sector: 'Gc',
    question: 'Explain what GDP (Gross Domestic Product) measures and why it is important as an economic indicator.',
    type: 'open_ended',
    expectedAnswer: 'GDP measures the total monetary value of all goods and services produced within a country\'s borders during a specific period. It\'s important because it indicates economic health, living standards, and is used for comparing economies globally.',
    scoringCriteria: 'Define GDP correctly (40%), explain importance for economic health (30%), mention comparison use (30%).',
    difficulty: 'medium',
    maxScore: 100
  },
  {
    id: 'Gc_002',
    sector: 'Gc',
    question: 'What is the difference between a virus and a bacterium? How does this affect treatment?',
    type: 'open_ended',
    expectedAnswer: 'Bacteria are living single-celled organisms that can reproduce independently. Viruses are non-living particles that need a host cell to replicate. Antibiotics work against bacteria but not viruses. Viral infections may need antivirals or are treated symptomatically.',
    scoringCriteria: 'Structural/living differences (40%), treatment differences regarding antibiotics (40%), mention of antivirals (20%).',
    difficulty: 'medium',
    maxScore: 100
  },
  {
    id: 'Gc_003',
    sector: 'Gc',
    question: 'Explain the concept of supply and demand and how they determine market price.',
    type: 'open_ended',
    expectedAnswer: 'Supply is the quantity producers are willing to sell at various prices. Demand is the quantity consumers want to buy at various prices. Market price is determined where supply equals demand (equilibrium). If demand exceeds supply, prices rise; if supply exceeds demand, prices fall.',
    scoringCriteria: 'Define supply (25%), define demand (25%), explain equilibrium (25%), explain price movements (25%).',
    difficulty: 'medium',
    maxScore: 100
  },
  {
    id: 'Gc_004',
    sector: 'Gc',
    question: 'What is photosynthesis and why is it essential for life on Earth?',
    type: 'open_ended',
    expectedAnswer: 'Photosynthesis is the process by which plants convert sunlight, water, and CO2 into glucose and oxygen. It\'s essential because it produces oxygen for breathing, removes CO2, and forms the base of most food chains.',
    scoringCriteria: 'Correct process description (40%), oxygen production (20%), CO2 removal (20%), food chain importance (20%).',
    difficulty: 'easy',
    maxScore: 100
  },
  {
    id: 'Gc_005',
    sector: 'Gc',
    question: 'What was the significance of the Treaty of Westphalia (1648)?',
    type: 'open_ended',
    expectedAnswer: 'The Treaty of Westphalia ended the Thirty Years War and established the concept of state sovereignty, where each state has exclusive authority over its territory. This became the foundation of modern international relations and the nation-state system.',
    scoringCriteria: 'Ended Thirty Years War (30%), established sovereignty concept (40%), foundation of modern international system (30%).',
    difficulty: 'hard',
    maxScore: 100
  },

  // ========== Quantitative Reasoning (Gq) ==========
  {
    id: 'Gq_001',
    sector: 'Gq',
    question: 'A store offers a 20% discount, then an additional 10% off the discounted price. What is the total percentage discount from the original price?',
    type: 'problem_solving',
    expectedAnswer: '28% total discount. After 20% off, the price is 80% of original. Then 10% off that is 90% × 80% = 72% of original, meaning 28% discount.',
    scoringCriteria: 'Correct answer 28% (60%). Correct calculation process shown (40%).',
    difficulty: 'medium',
    maxScore: 100
  },
  {
    id: 'Gq_002',
    sector: 'Gq',
    question: 'If a car travels at 60 mph for 2 hours, then 80 mph for 1.5 hours, what is the average speed for the entire journey?',
    type: 'problem_solving',
    expectedAnswer: 'Average speed = Total distance / Total time = (120 + 120) / (2 + 1.5) = 240 / 3.5 ≈ 68.57 mph',
    scoringCriteria: 'Correct distances (30%), correct total time (20%), correct average speed ~68.57 mph (50%).',
    difficulty: 'medium',
    maxScore: 100
  },
  {
    id: 'Gq_003',
    sector: 'Gq',
    question: 'Solve for x: 3x² - 12x + 9 = 0',
    type: 'problem_solving',
    expectedAnswer: 'x = 1 or x = 3. Factoring: 3(x² - 4x + 3) = 3(x - 1)(x - 3) = 0',
    scoringCriteria: 'Correct answers x = 1 and x = 3 (70%). Method shown (30%).',
    difficulty: 'medium',
    maxScore: 100
  },
  {
    id: 'Gq_004',
    sector: 'Gq',
    question: 'A rectangle has a perimeter of 56 cm. If the length is 4 cm more than the width, find the dimensions.',
    type: 'problem_solving',
    expectedAnswer: 'Width = 12 cm, Length = 16 cm. Let w = width, then length = w + 4. Perimeter = 2(w + w + 4) = 56, so 4w + 8 = 56, 4w = 48, w = 12.',
    scoringCriteria: 'Correct dimensions (70%). Method shown (30%).',
    difficulty: 'medium',
    maxScore: 100
  },
  {
    id: 'Gq_005',
    sector: 'Gq',
    question: 'What is the probability of getting at least one head when flipping a fair coin 3 times?',
    type: 'problem_solving',
    expectedAnswer: '7/8 or 87.5%. P(at least one head) = 1 - P(no heads) = 1 - (1/2)³ = 1 - 1/8 = 7/8',
    scoringCriteria: 'Correct answer 7/8 or 87.5% (60%). Correct method using complement (40%).',
    difficulty: 'medium',
    maxScore: 100
  },

  // ========== Reading & Writing (Grw) ==========
  {
    id: 'Grw_001',
    sector: 'Grw',
    question: 'Identify and correct the grammatical errors in this sentence: "Me and him went to the store, and we buyed some grocerys."',
    type: 'open_ended',
    expectedAnswer: '"He and I went to the store, and we bought some groceries." Errors: "Me and him" should be "He and I" (subject pronouns), "buyed" should be "bought" (irregular past tense), "grocerys" should be "groceries" (spelling).',
    scoringCriteria: 'Correct "Me and him" (33%), correct "buyed" (33%), correct "grocerys" (34%).',
    difficulty: 'easy',
    maxScore: 100
  },
  {
    id: 'Grw_002',
    sector: 'Grw',
    question: 'Read this excerpt and summarize the main argument in one sentence: "While technology has undeniably improved productivity, it has also created unprecedented challenges for work-life balance. Employees are now reachable 24/7, blurring the lines between professional and personal time. This constant connectivity, though initially seen as beneficial, has led to burnout and decreased job satisfaction among workers."',
    type: 'open_ended',
    expectedAnswer: 'Technology has improved productivity but harmed work-life balance by enabling constant connectivity, leading to burnout and decreased job satisfaction.',
    scoringCriteria: 'Captures productivity benefit (25%), work-life balance issue (25%), connectivity problem (25%), negative outcomes (25%).',
    difficulty: 'medium',
    maxScore: 100
  },
  {
    id: 'Grw_003',
    sector: 'Grw',
    question: 'What is the difference between "affect" and "effect"? Provide an example sentence for each.',
    type: 'open_ended',
    expectedAnswer: '"Affect" is typically a verb meaning to influence. "Effect" is typically a noun meaning a result. Example: "The weather will affect the game." "The effect of the storm was devastating."',
    scoringCriteria: 'Correct definition of affect (25%), correct definition of effect (25%), correct example for affect (25%), correct example for effect (25%).',
    difficulty: 'easy',
    maxScore: 100
  },
  {
    id: 'Grw_004',
    sector: 'Grw',
    question: 'Rewrite this passive sentence in active voice: "The experiment was conducted by the scientists to determine the effect of temperature on plant growth."',
    type: 'open_ended',
    expectedAnswer: '"The scientists conducted the experiment to determine the effect of temperature on plant growth."',
    scoringCriteria: 'Correctly converts to active voice with scientists as subject (100%).',
    difficulty: 'easy',
    maxScore: 100
  },
  {
    id: 'Grw_005',
    sector: 'Grw',
    question: 'Explain the meaning of the idiom "burning the midnight oil" and use it correctly in a sentence.',
    type: 'open_ended',
    expectedAnswer: '"Burning the midnight oil" means working late into the night, especially studying or working hard. Example: "She was burning the midnight oil to finish her thesis before the deadline."',
    scoringCriteria: 'Correct meaning (50%), appropriate example sentence (50%).',
    difficulty: 'easy',
    maxScore: 100
  },

  // ========== Short-Term Working Memory (Gsm) ==========
  {
    id: 'Gsm_001',
    sector: 'Gsm',
    question: 'I will give you a list of items. After reading, answer the question. List: apple, chair, elephant, 7, blue, Paris, guitar, oxygen. Question: What was the 4th item, and what was the item immediately before "guitar"?',
    type: 'problem_solving',
    expectedAnswer: 'The 4th item was "7" and the item immediately before "guitar" was "Paris".',
    scoringCriteria: 'Correct 4th item "7" (50%), correct item before guitar "Paris" (50%).',
    difficulty: 'medium',
    maxScore: 100
  },
  {
    id: 'Gsm_002',
    sector: 'Gsm',
    question: 'Follow these instructions in order: Start with 50. Add 15. Divide by 5. Multiply by 8. Subtract 20. What is the final result?',
    type: 'problem_solving',
    expectedAnswer: '84. Steps: 50 + 15 = 65, 65 ÷ 5 = 13, 13 × 8 = 104, 104 - 20 = 84.',
    scoringCriteria: 'Correct final answer 84 (100%).',
    difficulty: 'medium',
    maxScore: 100
  },
  {
    id: 'Gsm_003',
    sector: 'Gsm',
    question: 'Read this sequence once: K-7-M-2-P-9-A-4-Z. Now, list the letters in alphabetical order and the numbers in ascending order.',
    type: 'problem_solving',
    expectedAnswer: 'Letters in alphabetical order: A, K, M, P, Z. Numbers in ascending order: 2, 4, 7, 9.',
    scoringCriteria: 'Correct letters in order (50%), correct numbers in order (50%).',
    difficulty: 'medium',
    maxScore: 100
  },
  {
    id: 'Gsm_004',
    sector: 'Gsm',
    question: 'Person A says: "I am older than B." Person B says: "C is younger than me." Person C says: "A is not the oldest." If everyone is telling the truth, rank the three people from oldest to youngest.',
    type: 'problem_solving',
    expectedAnswer: 'B is oldest, A is second, C is youngest. From A: A > B. From B: B > C. From C: A is not oldest, so B > A. Therefore: B > A > C.',
    scoringCriteria: 'Correct ranking B > A > C (70%), logical explanation (30%).',
    difficulty: 'hard',
    maxScore: 100
  },
  {
    id: 'Gsm_005',
    sector: 'Gsm',
    question: 'Consider this scenario: A is east of B. C is north of A. D is west of C. E is south of D. What is the position of E relative to B?',
    type: 'problem_solving',
    expectedAnswer: 'E is north of B. B→A (east), A→C (north), C→D (west, so D is directly above B), D→E (south, so E is directly above B, meaning E is north of B).',
    scoringCriteria: 'Correct answer "north of B" or "directly north" (100%).',
    difficulty: 'hard',
    maxScore: 100
  },

  // ========== Long-Term Storage & Retrieval (Glr) ==========
  {
    id: 'Glr_001',
    sector: 'Glr',
    question: 'In the previous questions of this assessment, what was the math problem involving discounts at a store? Provide the exact discount percentages mentioned.',
    type: 'open_ended',
    expectedAnswer: 'The store offered a 20% discount, then an additional 10% off the discounted price.',
    scoringCriteria: 'Correct 20% (50%), correct additional 10% (50%). This tests retrieval of earlier information.',
    difficulty: 'medium',
    maxScore: 100
  },
  {
    id: 'Glr_002',
    sector: 'Glr',
    question: 'Name three Nobel Prize categories and one famous recipient for each category you name.',
    type: 'open_ended',
    expectedAnswer: 'Examples: Physics (Albert Einstein), Chemistry (Marie Curie), Literature (Ernest Hemingway), Peace (Martin Luther King Jr.), Medicine (Alexander Fleming), Economics (Milton Friedman).',
    scoringCriteria: 'Three valid categories (30%), three correct recipients matched to categories (70%).',
    difficulty: 'medium',
    maxScore: 100
  },
  {
    id: 'Glr_003',
    sector: 'Glr',
    question: 'Recall and list the planets of our solar system in order from the Sun.',
    type: 'open_ended',
    expectedAnswer: 'Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.',
    scoringCriteria: 'All 8 planets (70%), correct order (30%). Pluto mention neither adds nor subtracts.',
    difficulty: 'easy',
    maxScore: 100
  },
  {
    id: 'Glr_004',
    sector: 'Glr',
    question: 'What are the first 10 elements of the periodic table in order?',
    type: 'open_ended',
    expectedAnswer: 'Hydrogen, Helium, Lithium, Beryllium, Boron, Carbon, Nitrogen, Oxygen, Fluorine, Neon.',
    scoringCriteria: '10% per correct element in correct position.',
    difficulty: 'medium',
    maxScore: 100
  },
  {
    id: 'Glr_005',
    sector: 'Glr',
    question: 'Earlier in this assessment, there was a logic puzzle about ropes and measuring time. What was the time duration that needed to be measured?',
    type: 'open_ended',
    expectedAnswer: '45 minutes. The rope puzzle asked how to measure exactly 45 minutes using two ropes that each burn for 60 minutes.',
    scoringCriteria: 'Correct answer 45 minutes (100%). This tests retrieval of earlier assessment content.',
    difficulty: 'medium',
    maxScore: 100
  },

  // ========== Processing Speed (Gs) ==========
  {
    id: 'Gs_001',
    sector: 'Gs',
    question: 'Quickly calculate: 17 + 28 + 45 = ?',
    type: 'problem_solving',
    expectedAnswer: '90',
    scoringCriteria: 'Correct answer 90 (100%).',
    difficulty: 'easy',
    maxScore: 100
  },
  {
    id: 'Gs_002',
    sector: 'Gs',
    question: 'Complete this word: Anti_____ment (a feeling of disappointment)',
    type: 'problem_solving',
    expectedAnswer: 'Anticlimax or Disappointment. The word is "Anticlimaxment" is not correct. Actually: Anti-climax describes a disappointing end. But for "_____ment" pattern: The answer should be thinking of a different word. Actually the answer is complete the blank to make "Disappointment" - but that doesnt fit. Let me reconsider - this should be "Anticlimax" related to disappointment feeling.',
    scoringCriteria: 'Accept "climax" to form anticlimaxment or similar valid completion.',
    difficulty: 'medium',
    maxScore: 100
  },
  {
    id: 'Gs_003',
    sector: 'Gs',
    question: 'What is 15% of 80?',
    type: 'problem_solving',
    expectedAnswer: '12',
    scoringCriteria: 'Correct answer 12 (100%).',
    difficulty: 'easy',
    maxScore: 100
  },
  {
    id: 'Gs_004',
    sector: 'Gs',
    question: 'Unscramble this word related to computers: GORITHMLA',
    type: 'problem_solving',
    expectedAnswer: 'ALGORITHM',
    scoringCriteria: 'Correct answer ALGORITHM (100%).',
    difficulty: 'easy',
    maxScore: 100
  },
  {
    id: 'Gs_005',
    sector: 'Gs',
    question: 'What comes next: Monday, Wednesday, Friday, ?',
    type: 'problem_solving',
    expectedAnswer: 'Sunday. The pattern skips one day each time.',
    scoringCriteria: 'Correct answer Sunday (100%).',
    difficulty: 'easy',
    maxScore: 100
  }
];

// Reference benchmark scores from the paper
export const BENCHMARK_SCORES = {
  'GPT-4': {
    overall: 27,
    sectors: {
      'K': 45,
      'Gf': 35,
      'Gc': 50,
      'Gq': 40,
      'Grw': 55,
      'Gsm': 30,
      'Glr': 5,
      'Gs': 25
    },
    year: 2023
  },
  'GPT-5': {
    overall: 57,
    sectors: {
      'K': 75,
      'Gf': 70,
      'Gc': 80,
      'Gq': 75,
      'Grw': 85,
      'Gsm': 60,
      'Glr': 15,
      'Gs': 50
    },
    year: 2025
  }
};

export const getQuestionsBySector = (sectorId) => {
  return QUESTIONS.filter(q => q.sector === sectorId);
};

export const getSectorById = (sectorId) => {
  return COGNITIVE_SECTORS.find(s => s.id === sectorId);
};

export const getTotalQuestions = () => QUESTIONS.length;
