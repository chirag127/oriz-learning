// Build-time study content, written by hand for each chapter (no AI in CI).
// Facts follow the rationalised NCERT textbooks. Each deck links to its chapter PDF on ncert.nic.in.
// Owner spot checks: see okf/decisions.md. Learners are told to check the textbook.

import type { Mcq } from '../quiz';
import type { KeyPoint } from '../rubric';

export interface Flashcard {
  readonly id: string;
  readonly front: string;
  readonly back: string;
}

export interface ShortQuestion {
  readonly id: string;
  readonly question: string;
  readonly modelAnswer: string;
  readonly points: readonly KeyPoint[];
}

export interface Deck {
  readonly slug: string;
  readonly title: string;
  readonly classNum: number;
  readonly subject: string;
  /** NCERT book code and chapter number for the official PDF link. */
  readonly book: string;
  readonly chapter: number;
  readonly summary: string;
  /** Step-by-step explainer paragraphs. */
  readonly explainer: readonly { readonly heading: string; readonly text: string }[];
  readonly cards: readonly Flashcard[];
  readonly mcqs: readonly Mcq[];
  readonly shortQuestions: readonly ShortQuestion[];
}

const card = (deck: string, n: number, front: string, back: string): Flashcard => ({
  id: `${deck}#${n}`,
  front,
  back,
});

export const DECKS: readonly Deck[] = [
  {
    slug: 'class-10-science-chemical-reactions',
    title: 'Chemical Reactions and Equations',
    classNum: 10,
    subject: 'Science',
    book: 'jesc1',
    chapter: 1,
    summary:
      'How to write and balance chemical equations, and the main reaction types: combination, decomposition, displacement, double displacement and redox. Also corrosion and rancidity.',
    explainer: [
      {
        heading: '1. What a chemical equation says',
        text: 'A chemical equation lists the reactants on the left, the products on the right and an arrow between them. Physical states are shown as (s), (l), (g) and (aq). A balanced equation has the same number of atoms of each element on both sides, because of the law of conservation of mass: mass is neither created nor destroyed in a chemical reaction.',
      },
      {
        heading: '2. Combination and decomposition',
        text: 'In a combination reaction two or more reactants form one product, for example calcium oxide and water forming calcium hydroxide (slaked lime), which also gives out heat. Decomposition is the reverse: one reactant breaks into simpler products. It needs energy as heat (thermal), electricity (electrolytic) or light (photolytic), as when silver chloride turns grey in sunlight.',
      },
      {
        heading: '3. Displacement and double displacement',
        text: 'A more reactive element pushes a less reactive one out of its compound. Iron nails in copper sulphate solution turn brown and the blue colour fades, because iron displaces copper. In double displacement two compounds swap ions; sodium sulphate and barium chloride give a white precipitate of barium sulphate.',
      },
      {
        heading: '4. Oxidation, reduction and everyday effects',
        text: 'Oxidation is the gain of oxygen or loss of hydrogen; reduction is the loss of oxygen or gain of hydrogen. When both happen together the reaction is a redox reaction, for example copper oxide heated with hydrogen. Slow oxidation causes corrosion, such as rusting of iron, and rancidity, the bad smell and taste of oxidised fats. Chips packets are flushed with nitrogen to slow rancidity.',
      },
    ],
    cards: [
      card(
        'c10-chem-rxn',
        1,
        'Why must a chemical equation be balanced?',
        'Because of the law of conservation of mass: atoms are neither created nor destroyed, so each element must have the same number of atoms on both sides.',
      ),
      card(
        'c10-chem-rxn',
        2,
        'What is a combination reaction? Give an example.',
        'Two or more reactants form a single product. Example: CaO + H₂O → Ca(OH)₂ (it also releases heat).',
      ),
      card(
        'c10-chem-rxn',
        3,
        'Name the three kinds of decomposition by energy source.',
        'Thermal (heat), electrolytic (electricity) and photolytic (light).',
      ),
      card(
        'c10-chem-rxn',
        4,
        'What happens when silver chloride is kept in sunlight?',
        'It decomposes into grey silver and chlorine gas: 2AgCl → 2Ag + Cl₂. This is photolytic decomposition.',
      ),
      card(
        'c10-chem-rxn',
        5,
        'Fe + CuSO₄ → FeSO₄ + Cu is which type of reaction?',
        'Displacement. Iron is more reactive than copper, so it displaces copper from its salt.',
      ),
      card(
        'c10-chem-rxn',
        6,
        'Give an example of a double displacement reaction.',
        'Na₂SO₄ + BaCl₂ → BaSO₄ + 2NaCl. Barium sulphate forms as a white precipitate.',
      ),
      card(
        'c10-chem-rxn',
        7,
        'Define oxidation and reduction.',
        'Oxidation: gain of oxygen or loss of hydrogen. Reduction: loss of oxygen or gain of hydrogen.',
      ),
      card(
        'c10-chem-rxn',
        8,
        'What is rancidity and how is it slowed?',
        'Oxidation of fats and oils in food that changes smell and taste. Slowed by antioxidants, airtight containers and flushing packets with nitrogen.',
      ),
      card(
        'c10-chem-rxn',
        9,
        'What is an exothermic reaction? Give two examples.',
        'A reaction that releases heat. Examples: respiration and burning of natural gas.',
      ),
    ],
    mcqs: [
      {
        q: 'Fe + CuSO₄ → FeSO₄ + Cu is an example of:',
        options: [
          'Combination reaction',
          'Displacement reaction',
          'Decomposition reaction',
          'Double displacement reaction',
        ],
        answer: 1,
        explanation: 'Iron displaces copper from copper sulphate because iron is more reactive.',
      },
      {
        q: 'Calcium oxide reacts with water to form slaked lime and gives out heat. The reaction is:',
        options: [
          'Combination and endothermic',
          'Decomposition and exothermic',
          'Combination and exothermic',
          'Displacement and endothermic',
        ],
        answer: 2,
        explanation: 'Two reactants form one product (combination) and heat is released (exothermic).',
      },
      {
        q: 'Silver chloride turns grey in sunlight. This is:',
        options: [
          'Thermal decomposition',
          'Photolytic decomposition',
          'Electrolytic decomposition',
          'Combination',
        ],
        answer: 1,
        explanation: 'Light provides the energy, so it is photolytic decomposition into silver and chlorine.',
      },
      {
        q: 'In CuO + H₂ → Cu + H₂O, the substance that is reduced is:',
        options: ['H₂', 'CuO', 'Cu', 'H₂O'],
        answer: 1,
        explanation: 'Copper oxide loses oxygen, so it is reduced; hydrogen gains oxygen and is oxidised.',
      },
      {
        q: 'Mixing sodium sulphate and barium chloride solutions gives a white precipitate of:',
        options: ['Sodium chloride', 'Barium chloride', 'Barium sulphate', 'Sodium sulphate'],
        answer: 2,
        explanation: 'Barium sulphate is insoluble in water and settles as a white precipitate.',
      },
      {
        q: 'Chips packets are flushed with nitrogen to prevent:',
        options: ['Corrosion', 'Rancidity', 'Neutralisation', 'Precipitation'],
        answer: 1,
        explanation: 'Nitrogen keeps oxygen away, so the fats in chips do not oxidise and turn rancid.',
      },
    ],
    shortQuestions: [
      {
        id: 'c10-chem-rxn-sq1',
        question: 'Why should a magnesium ribbon be cleaned before burning it in air?',
        modelAnswer:
          'Magnesium ribbon has a protective layer of basic magnesium carbonate (and oxide) on its surface. Cleaning removes this layer so that the magnesium can react directly with oxygen and burn.',
        points: [
          { label: 'Removes the layer on the surface', anyOf: ['layer', 'coating', 'carbonate', 'oxide'] },
          { label: 'Lets magnesium react with oxygen', anyOf: ['oxygen', 'burn', 'react'] },
        ],
      },
      {
        id: 'c10-chem-rxn-sq2',
        question: 'Why is respiration called an exothermic reaction?',
        modelAnswer:
          'During respiration, glucose combines with oxygen in our cells to form carbon dioxide and water. This reaction releases energy, so it is exothermic.',
        points: [
          { label: 'Glucose reacts with oxygen', anyOf: ['glucose', 'food'] },
          { label: 'Products are carbon dioxide and water', anyOf: ['carbon dioxide', 'co2', 'water'] },
          { label: 'Energy is released', anyOf: ['energy', 'heat', 'released'] },
        ],
      },
    ],
  },
  {
    slug: 'class-10-science-acids-bases-salts',
    title: 'Acids, Bases and Salts',
    classNum: 10,
    subject: 'Science',
    book: 'jesc1',
    chapter: 2,
    summary:
      'Indicators, the reactions of acids and bases, the pH scale, and common salts: baking soda, washing soda, bleaching powder and plaster of Paris.',
    explainer: [
      {
        heading: '1. Telling acids and bases apart',
        text: 'Acids taste sour and turn blue litmus red. Bases taste bitter, feel soapy and turn red litmus blue. Indicators such as litmus, phenolphthalein and methyl orange change colour to show which is present. Olfactory indicators like onion and vanilla change smell.',
      },
      {
        heading: '2. How acids and bases react',
        text: 'Acids react with many metals to give a salt and hydrogen gas, which burns with a pop sound. Acids react with metal carbonates and hydrogencarbonates to give a salt, water and carbon dioxide. An acid and a base neutralise each other to form a salt and water. Acids give H⁺ ions in water; bases that dissolve in water (alkalis) give OH⁻ ions.',
      },
      {
        heading: '3. The pH scale',
        text: 'pH runs from 0 to 14. A neutral solution has pH 7, acids are below 7 and bases above 7. Tooth decay starts when the pH in the mouth falls below 5.5. Antacids such as milk of magnesia (magnesium hydroxide) neutralise extra stomach acid.',
      },
      {
        heading: '4. Salts we use every day',
        text: 'Baking soda is sodium hydrogencarbonate (NaHCO₃). Washing soda is sodium carbonate decahydrate (Na₂CO₃·10H₂O). Bleaching powder is calcium oxychloride (CaOCl₂). Plaster of Paris is calcium sulphate hemihydrate (CaSO₄·½H₂O), which sets into hard gypsum when mixed with water.',
      },
    ],
    cards: [
      card('c10-abs', 1, 'What colour does an acid turn blue litmus?', 'Red.'),
      card('c10-abs', 2, 'What is the pH of a neutral solution?', '7. Acids are below 7, bases above 7.'),
      card(
        'c10-abs',
        3,
        'Acid + metal gives what?',
        'A salt and hydrogen gas. Hydrogen burns with a pop sound.',
      ),
      card('c10-abs', 4, 'What is a neutralisation reaction?', 'Acid + base → salt + water.'),
      card('c10-abs', 5, 'Chemical name and formula of baking soda?', 'Sodium hydrogencarbonate, NaHCO₃.'),
      card('c10-abs', 6, 'Formula of washing soda?', 'Na₂CO₃·10H₂O (sodium carbonate decahydrate).'),
      card('c10-abs', 7, 'Formula of plaster of Paris?', 'CaSO₄·½H₂O (calcium sulphate hemihydrate).'),
      card('c10-abs', 8, 'Below what pH does tooth decay start?', 'Below pH 5.5.'),
      card(
        'c10-abs',
        9,
        'Name a common antacid.',
        'Milk of magnesia, which is magnesium hydroxide, Mg(OH)₂.',
      ),
    ],
    mcqs: [
      {
        q: 'The pH of a neutral solution at room temperature is:',
        options: ['0', '5.5', '7', '14'],
        answer: 2,
        explanation: 'pH 7 is neutral; below 7 is acidic and above 7 is basic.',
      },
      {
        q: 'Zinc reacts with dilute sulphuric acid. The gas given off is:',
        options: ['Oxygen', 'Hydrogen', 'Carbon dioxide', 'Chlorine'],
        answer: 1,
        explanation: 'Metals and dilute acids give a salt and hydrogen gas.',
      },
      {
        q: 'The chemical formula of baking soda is:',
        options: ['Na₂CO₃', 'NaHCO₃', 'NaCl', 'NaOH'],
        answer: 1,
        explanation: 'Baking soda is sodium hydrogencarbonate, NaHCO₃.',
      },
      {
        q: 'Plaster of Paris is:',
        options: ['CaSO₄·2H₂O', 'CaSO₄·½H₂O', 'CaOCl₂', 'CaCO₃'],
        answer: 1,
        explanation: 'Plaster of Paris is calcium sulphate hemihydrate; gypsum is the dihydrate.',
      },
      {
        q: 'Tooth decay starts when the pH in the mouth is lower than:',
        options: ['7', '6.5', '5.5', '3'],
        answer: 2,
        explanation: 'Below pH 5.5 the enamel (calcium phosphate) starts to corrode.',
      },
      {
        q: 'Which of these is used as an antacid?',
        options: ['Sodium chloride', 'Milk of magnesia', 'Vinegar', 'Bleaching powder'],
        answer: 1,
        explanation: 'Milk of magnesia is a mild base that neutralises excess stomach acid.',
      },
    ],
    shortQuestions: [
      {
        id: 'c10-abs-sq1',
        question: 'Why does dry HCl gas not change the colour of dry litmus paper?',
        modelAnswer:
          'An acid shows acidic behaviour only when it gives H⁺ ions. Dry HCl gas does not form H⁺ ions without water, so it does not change dry litmus. In water it forms H⁺ (H₃O⁺) ions and turns blue litmus red.',
        points: [
          { label: 'Acids act through H⁺ ions', anyOf: ['h+', 'hydrogen ion', 'h3o+', 'hydronium', 'ions'] },
          { label: 'Water is needed to form the ions', anyOf: ['water', 'moisture', 'aqueous', 'dissolve'] },
        ],
      },
    ],
  },
  {
    slug: 'class-10-science-electricity',
    title: 'Electricity',
    classNum: 10,
    subject: 'Science',
    book: 'jesc1',
    chapter: 11,
    summary:
      'Electric current, potential difference, Ohm’s law, resistance and resistivity, resistors in series and parallel, heating effect and electric power.',
    explainer: [
      {
        heading: '1. Current and potential difference',
        text: 'Electric current is the rate of flow of charge, I = Q/t. Its SI unit is the ampere: 1 A is 1 coulomb per second. Potential difference is the work done to move a unit charge between two points, V = W/Q, measured in volts. An ammeter is connected in series and a voltmeter in parallel.',
      },
      {
        heading: '2. Ohm’s law and resistance',
        text: 'At constant temperature the current through a conductor is proportional to the potential difference: V = IR. Resistance R is measured in ohms. R is proportional to length and inversely proportional to the area of cross-section, R = ρl/A, where resistivity ρ depends on the material and temperature but not on the size of the wire.',
      },
      {
        heading: '3. Series and parallel',
        text: 'In series the same current flows through each resistor and R = R₁ + R₂ + R₃. In parallel each resistor gets the same potential difference and 1/R = 1/R₁ + 1/R₂ + 1/R₃, so the total is smaller than the smallest resistor. Home wiring uses parallel connections so each appliance gets the full voltage and can be switched on its own.',
      },
      {
        heading: '4. Heating effect and power',
        text: 'Heat produced in a resistor is H = I²Rt (Joule’s law of heating). Electric power is P = VI = I²R = V²/R, measured in watts. Energy bills use the kilowatt hour: 1 kWh = 3.6 × 10⁶ J.',
      },
    ],
    cards: [
      card(
        'c10-elec',
        1,
        'State Ohm’s law.',
        'At constant temperature, V = IR: current is proportional to the potential difference.',
      ),
      card(
        'c10-elec',
        2,
        'SI unit of current and its definition.',
        'Ampere. 1 A = 1 coulomb of charge flowing per second.',
      ),
      card(
        'c10-elec',
        3,
        'How does resistance depend on length and area?',
        'R = ρl/A: proportional to length, inversely proportional to cross-section area.',
      ),
      card(
        'c10-elec',
        4,
        'Does resistivity change if the wire is made longer?',
        'No. Resistivity depends only on the material and temperature.',
      ),
      card('c10-elec', 5, 'Equivalent resistance in series?', 'R = R₁ + R₂ + R₃ + …'),
      card('c10-elec', 6, 'Equivalent resistance in parallel?', '1/R = 1/R₁ + 1/R₂ + 1/R₃ + …'),
      card('c10-elec', 7, 'Three formulas for electric power.', 'P = VI = I²R = V²/R.'),
      card('c10-elec', 8, '1 kWh in joules?', '3.6 × 10⁶ J.'),
      card(
        'c10-elec',
        9,
        'How are an ammeter and a voltmeter connected?',
        'Ammeter in series; voltmeter in parallel.',
      ),
    ],
    mcqs: [
      {
        q: 'Three 2 Ω resistors are joined in series. The total resistance is:',
        options: ['2/3 Ω', '2 Ω', '4 Ω', '6 Ω'],
        answer: 3,
        explanation: 'In series, resistances add: 2 + 2 + 2 = 6 Ω.',
      },
      {
        q: 'Two 4 Ω resistors are joined in parallel. The total resistance is:',
        options: ['8 Ω', '4 Ω', '2 Ω', '1 Ω'],
        answer: 2,
        explanation: '1/R = 1/4 + 1/4 = 1/2, so R = 2 Ω.',
      },
      {
        q: '1 kWh is equal to:',
        options: ['3.6 × 10³ J', '3.6 × 10⁶ J', '1000 J', '3600 J'],
        answer: 1,
        explanation: '1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J.',
      },
      {
        q: 'If the length of a wire is doubled (same material and thickness), its resistance:',
        options: ['Halves', 'Stays the same', 'Doubles', 'Becomes four times'],
        answer: 2,
        explanation: 'R is proportional to length, so doubling the length doubles R.',
      },
      {
        q: 'A bulb draws 1 A from a 220 V supply. Its power is:',
        options: ['220 W', '110 W', '22 W', '0.22 W'],
        answer: 0,
        explanation: 'P = VI = 220 × 1 = 220 W.',
      },
      {
        q: 'An ammeter is connected in a circuit:',
        options: ['In parallel', 'In series', 'Across the battery only', 'It does not matter'],
        answer: 1,
        explanation: 'The ammeter must carry the whole current, so it goes in series.',
      },
    ],
    shortQuestions: [
      {
        id: 'c10-elec-sq1',
        question:
          'Why are the coils of electric toasters and irons made of an alloy rather than a pure metal?',
        modelAnswer:
          'Alloys such as nichrome have a higher resistivity than pure metals, so they produce more heat. They also do not oxidise (burn) readily at high temperatures.',
        points: [
          { label: 'Alloys have higher resistivity or resistance', anyOf: ['resistivity', 'resistance'] },
          {
            label: 'They do not oxidise or burn at high temperature',
            anyOf: ['oxidise', 'oxidize', 'burn', 'melt', 'high temperature'],
          },
        ],
      },
      {
        id: 'c10-elec-sq2',
        question: 'Why is a parallel connection used for household appliances?',
        modelAnswer:
          'In parallel each appliance gets the full mains voltage, each can be switched on or off on its own, and the total resistance is lower so each draws the current it needs. If one appliance fails, the others keep working.',
        points: [
          {
            label: 'Each appliance gets the full voltage',
            anyOf: ['same voltage', 'full voltage', 'same potential', 'voltage'],
          },
          {
            label: 'Appliances work independently',
            anyOf: ['independent', 'separately', 'own switch', 'others keep', 'others work'],
          },
        ],
      },
    ],
  },
  {
    slug: 'class-10-maths-real-numbers',
    title: 'Real Numbers',
    classNum: 10,
    subject: 'Mathematics',
    book: 'jemh1',
    chapter: 1,
    summary:
      'The Fundamental Theorem of Arithmetic, HCF and LCM by prime factorisation, and proofs that numbers such as √2 are irrational.',
    explainer: [
      {
        heading: '1. The Fundamental Theorem of Arithmetic',
        text: 'Every composite number can be written as a product of primes, and this factorisation is unique apart from the order of the factors. For example 140 = 2 × 2 × 5 × 7 = 2² × 5 × 7.',
      },
      {
        heading: '2. HCF and LCM by prime factors',
        text: 'The HCF is the product of the smallest power of each common prime factor. The LCM is the product of the greatest power of each prime factor that appears. For any two positive integers a and b, HCF(a, b) × LCM(a, b) = a × b. For 96 = 2⁵ × 3 and 404 = 2² × 101, the HCF is 4 and the LCM is 9696.',
      },
      {
        heading: '3. Irrational numbers',
        text: 'To prove √2 is irrational, assume √2 = a/b in lowest terms. Squaring gives 2b² = a², so a is even; write a = 2c, then b² = 2c², so b is even too. That contradicts lowest terms, so √2 is irrational. The sum or product of a non-zero rational and an irrational number is irrational.',
      },
      {
        heading: '4. A classic question',
        text: 'Can 6ⁿ end with the digit 0? A number ending in 0 is divisible by 10, so its prime factors include 2 and 5. The primes of 6ⁿ are only 2 and 3, and by uniqueness of prime factorisation 5 can never appear. So 6ⁿ never ends in 0.',
      },
    ],
    cards: [
      card(
        'c10-real',
        1,
        'State the Fundamental Theorem of Arithmetic.',
        'Every composite number can be written as a product of primes in exactly one way, apart from the order of the factors.',
      ),
      card('c10-real', 2, 'Prime factorisation of 140?', '2² × 5 × 7.'),
      card('c10-real', 3, 'Relation between HCF, LCM and the two numbers?', 'HCF(a, b) × LCM(a, b) = a × b.'),
      card('c10-real', 4, 'HCF and LCM of 96 and 404?', 'HCF = 4, LCM = 9696.'),
      card('c10-real', 5, 'LCM of 6 and 20?', '60.'),
      card(
        'c10-real',
        6,
        'Is the sum of a rational and an irrational number rational?',
        'No, it is always irrational.',
      ),
      card(
        'c10-real',
        7,
        'Key step in proving √2 irrational?',
        'Assume √2 = a/b in lowest terms; show a and b are both even, a contradiction.',
      ),
    ],
    mcqs: [
      {
        q: 'The HCF of 26 and 91 is:',
        options: ['7', '13', '26', '182'],
        answer: 1,
        explanation: '26 = 2 × 13 and 91 = 7 × 13, so the HCF is 13.',
      },
      {
        q: 'The LCM of 26 and 91 is:',
        options: ['91', '182', '364', '2366'],
        answer: 1,
        explanation: 'LCM = 2 × 7 × 13 = 182. Check: 13 × 182 = 2366 = 26 × 91.',
      },
      {
        q: 'Which of these is irrational?',
        options: ['0.75', '22/7', '√9', '√5'],
        answer: 3,
        explanation: '√9 = 3 is rational; √5 is not a perfect square root, so it is irrational.',
      },
      {
        q: 'For which natural number n does 6ⁿ end with the digit 0?',
        options: ['n = 5', 'n = 10', 'Every even n', 'No natural number'],
        answer: 3,
        explanation: '6ⁿ has only the primes 2 and 3; ending in 0 needs the prime 5.',
      },
      {
        q: 'The HCF and LCM of 12 and 18 are:',
        options: ['6 and 36', '3 and 72', '6 and 216', '2 and 36'],
        answer: 0,
        explanation: '12 = 2² × 3, 18 = 2 × 3², so HCF = 2 × 3 = 6 and LCM = 2² × 3² = 36.',
      },
    ],
    shortQuestions: [
      {
        id: 'c10-real-sq1',
        question: 'Check whether 6ⁿ can end with the digit 0 for any natural number n.',
        modelAnswer:
          'A number ending in 0 is divisible by 10 = 2 × 5, so 5 must be one of its prime factors. 6ⁿ = 2ⁿ × 3ⁿ has only the primes 2 and 3. By the uniqueness in the Fundamental Theorem of Arithmetic, 5 cannot appear, so 6ⁿ can never end with 0.',
        points: [
          { label: 'Ending in 0 needs the prime factor 5', anyOf: ['5', 'five', 'divisible by 10'] },
          { label: '6ⁿ has only the primes 2 and 3', anyOf: ['2 and 3', '2n 3n', '2 3', 'two and three'] },
          { label: 'Uses the uniqueness of prime factorisation', anyOf: ['unique', 'fundamental theorem'] },
        ],
      },
    ],
  },
  {
    slug: 'class-10-maths-arithmetic-progressions',
    title: 'Arithmetic Progressions',
    classNum: 10,
    subject: 'Mathematics',
    book: 'jemh1',
    chapter: 5,
    summary: 'What an AP is, the common difference, the nth term formula and the sum of the first n terms.',
    explainer: [
      {
        heading: '1. What makes a list an AP',
        text: 'An arithmetic progression is a list of numbers in which each term after the first is found by adding a fixed number, the common difference d. So a, a + d, a + 2d, … The difference d = a₂ − a₁ can be positive, negative or zero.',
      },
      {
        heading: '2. The nth term',
        text: 'The nth term is aₙ = a + (n − 1)d. For 2, 7, 12, … we have a = 2 and d = 5, so the 10th term is 2 + 9 × 5 = 47. To count terms, solve the same formula for n: two-digit multiples of 3 run from 12 to 99, so 99 = 12 + (n − 1)3 gives n = 30.',
      },
      {
        heading: '3. Sum of the first n terms',
        text: 'Sₙ = n/2 [2a + (n − 1)d]. If the last term l is known, Sₙ = n/2 (a + l). Gauss’s trick pairs the first and last terms: 1 + 2 + … + 20 = 20/2 × (1 + 20) = 210.',
      },
    ],
    cards: [
      card(
        'c10-ap',
        1,
        'What is an arithmetic progression?',
        'A list where each term is the previous term plus a fixed common difference d.',
      ),
      card('c10-ap', 2, 'Formula for the nth term of an AP?', 'aₙ = a + (n − 1)d.'),
      card(
        'c10-ap',
        3,
        'Formula for the sum of the first n terms?',
        'Sₙ = n/2 [2a + (n − 1)d], or n/2 (a + l) when the last term l is known.',
      ),
      card(
        'c10-ap',
        4,
        'How do you find the common difference?',
        'd = a₂ − a₁ (any term minus the one before it).',
      ),
      card('c10-ap', 5, 'Sum of the first 20 positive integers?', '210.'),
      card(
        'c10-ap',
        6,
        'Can the common difference be negative?',
        'Yes. For 3, 1, −1, … the common difference is −2.',
      ),
    ],
    mcqs: [
      {
        q: 'The 10th term of the AP 2, 7, 12, … is:',
        options: ['45', '47', '50', '52'],
        answer: 1,
        explanation: 'a₁₀ = 2 + 9 × 5 = 47.',
      },
      {
        q: 'The sum of the first 20 positive integers is:',
        options: ['200', '210', '220', '420'],
        answer: 1,
        explanation: 'S = 20/2 × (1 + 20) = 210.',
      },
      {
        q: 'The common difference of 3, 1, −1, −3, … is:',
        options: ['2', '−2', '3', '−3'],
        answer: 1,
        explanation: '1 − 3 = −2.',
      },
      {
        q: 'How many two-digit numbers are divisible by 3?',
        options: ['29', '30', '31', '33'],
        answer: 1,
        explanation: 'From 12 to 99 with d = 3: 99 = 12 + (n − 1)3, so n = 30.',
      },
      {
        q: 'The sum of the first 10 terms of 2, 4, 6, … is:',
        options: ['100', '110', '120', '220'],
        answer: 1,
        explanation: 'S₁₀ = 10/2 × (2 + 20) = 110.',
      },
    ],
    shortQuestions: [
      {
        id: 'c10-ap-sq1',
        question: 'Explain how to find the sum of the first n terms of an AP.',
        modelAnswer:
          'Write the sum forwards and backwards and add them: each pair of terms adds to the first term plus the last term. There are n pairs, so 2Sₙ = n(a + l) and Sₙ = n/2 (a + l). Using l = a + (n − 1)d gives Sₙ = n/2 [2a + (n − 1)d].',
        points: [
          {
            label: 'Pairs the first and last terms',
            anyOf: ['first and last', 'pair', 'a + l', 'a+l', 'reverse', 'backwards'],
          },
          { label: 'Gives Sₙ = n/2 (a + l) or n/2 [2a + (n − 1)d]', anyOf: ['n/2', 'n 2', '2a', 'half'] },
        ],
      },
    ],
  },
  {
    slug: 'class-12-physics-electric-charges-and-fields',
    title: 'Electric Charges and Fields',
    classNum: 12,
    subject: 'Physics',
    book: 'leph1',
    chapter: 1,
    summary:
      'Properties of charge, Coulomb’s law, electric field and field lines, electric dipoles, electric flux and Gauss’s law with its applications.',
    explainer: [
      {
        heading: '1. Properties of charge',
        text: 'Charge is quantised: any charge is q = ne, where e = 1.6 × 10⁻¹⁹ C and n is an integer. Charge is conserved in an isolated system and charges add like ordinary numbers (they are scalars).',
      },
      {
        heading: '2. Coulomb’s law',
        text: 'The force between two point charges is F = k q₁q₂ / r², with k = 1/(4πε₀) ≈ 9 × 10⁹ N m² C⁻². It acts along the line joining the charges; like charges repel and unlike charges attract. Doubling the distance makes the force one quarter.',
      },
      {
        heading: '3. Electric field and field lines',
        text: 'The electric field is the force per unit positive test charge, E = F/q, in N/C. Field lines start on positive charges and end on negative charges. Two field lines never cross, because at a crossing the field would have two directions at one point.',
      },
      {
        heading: '4. Dipoles, flux and Gauss’s law',
        text: 'An electric dipole has charges +q and −q a distance 2a apart; its dipole moment p = q × 2a points from −q to +q. Gauss’s law says the total flux through a closed surface is q/ε₀, where q is the charge enclosed. With no charge inside, the net flux is zero. It gives the field of an infinite line charge as E = λ/(2πε₀r).',
      },
    ],
    cards: [
      card(
        'c12-charges',
        1,
        'State Coulomb’s law.',
        'F = k q₁q₂ / r², with k = 1/(4πε₀) ≈ 9 × 10⁹ N m² C⁻²; the force acts along the line joining the charges.',
      ),
      card(
        'c12-charges',
        2,
        'What does quantisation of charge mean?',
        'Any charge is an integer multiple of e: q = ne, e = 1.6 × 10⁻¹⁹ C.',
      ),
      card(
        'c12-charges',
        3,
        'Define electric field.',
        'Force per unit positive test charge: E = F/q, unit N/C.',
      ),
      card(
        'c12-charges',
        4,
        'Why do field lines never cross?',
        'At a crossing the field would have two directions at one point, which is impossible.',
      ),
      card(
        'c12-charges',
        5,
        'State Gauss’s law.',
        'Total electric flux through a closed surface = q_enclosed / ε₀.',
      ),
      card('c12-charges', 6, 'Field of an infinite line charge?', 'E = λ / (2πε₀ r), directed radially.'),
      card(
        'c12-charges',
        7,
        'Direction of the dipole moment?',
        'From the negative charge to the positive charge; magnitude p = q × 2a.',
      ),
      card('c12-charges', 8, 'Flux through a closed surface with no charge inside?', 'Zero.'),
    ],
    mcqs: [
      {
        q: 'If the distance between two point charges is doubled, the force between them becomes:',
        options: ['Double', 'Half', 'One quarter', 'Four times'],
        answer: 2,
        explanation: 'F ∝ 1/r², so doubling r divides F by 4.',
      },
      {
        q: 'The SI unit of electric field is:',
        options: ['N C', 'N/C', 'C/N', 'J C'],
        answer: 1,
        explanation: 'E = F/q, so the unit is newton per coulomb.',
      },
      {
        q: 'The net electric flux through a closed surface that encloses no charge is:',
        options: ['Zero', 'q/ε₀', 'Infinite', 'Depends on the shape'],
        answer: 0,
        explanation: 'By Gauss’s law, flux = q_enclosed/ε₀ = 0.',
      },
      {
        q: 'The magnitude of the charge on an electron is:',
        options: ['1.6 × 10⁻¹⁹ C', '9.1 × 10⁻³¹ C', '1.6 × 10¹⁹ C', '6.25 × 10¹⁸ C'],
        answer: 0,
        explanation: 'e = 1.6 × 10⁻¹⁹ C. (9.1 × 10⁻³¹ kg is the electron’s mass.)',
      },
      {
        q: 'The electric dipole moment points:',
        options: ['From +q to −q', 'From −q to +q', 'Perpendicular to the axis', 'Along any direction'],
        answer: 1,
        explanation: 'By convention p points from the negative to the positive charge.',
      },
    ],
    shortQuestions: [
      {
        id: 'c12-charges-sq1',
        question: 'Why do two electric field lines never cross each other?',
        modelAnswer:
          'The tangent to a field line at a point gives the direction of the electric field there. If two lines crossed, the field at that point would have two directions, which is impossible because the field has a unique direction at every point.',
        points: [
          { label: 'The tangent gives the field direction', anyOf: ['tangent', 'direction'] },
          {
            label: 'A crossing would mean two directions at one point',
            anyOf: [
              'two direction',
              'two different direction',
              'unique',
              'one direction',
              'single direction',
            ],
          },
        ],
      },
    ],
  },
];

export function getDeck(slug: string): Deck | undefined {
  return DECKS.find((deck) => deck.slug === slug);
}

export function allShortQuestions(): { deck: Deck; item: ShortQuestion }[] {
  return DECKS.flatMap((deck) => deck.shortQuestions.map((item) => ({ deck, item })));
}
