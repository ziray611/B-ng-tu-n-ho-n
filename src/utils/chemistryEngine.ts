import type { WorksheetQuestion } from '../types/chemistry';

export const ATOMIC_MASS_MAP: Record<string, { name: string; mass: number }> = {
  H: { name: 'Hydrogen', mass: 1.008 },
  He: { name: 'Helium', mass: 4.003 },
  Li: { name: 'Lithium', mass: 6.94 },
  Be: { name: 'Beryllium', mass: 9.012 },
  B: { name: 'Boron', mass: 10.81 },
  C: { name: 'Carbon', mass: 12.011 },
  N: { name: 'Nitrogen', mass: 14.007 },
  O: { name: 'Oxygen', mass: 15.999 },
  F: { name: 'Fluorine', mass: 18.998 },
  Ne: { name: 'Neon', mass: 20.18 },
  Na: { name: 'Sodium', mass: 22.99 },
  Mg: { name: 'Magnesium', mass: 24.305 },
  Al: { name: 'Aluminium', mass: 26.982 },
  Si: { name: 'Silicon', mass: 28.085 },
  P: { name: 'Phosphorus', mass: 30.974 },
  S: { name: 'Sulfur', mass: 32.06 },
  Cl: { name: 'Chlorine', mass: 35.45 },
  Ar: { name: 'Argon', mass: 39.95 },
  K: { name: 'Potassium', mass: 39.098 },
  Ca: { name: 'Calcium', mass: 40.08 },
  Sc: { name: 'Scandium', mass: 44.956 },
  Ti: { name: 'Titanium', mass: 47.867 },
  V: { name: 'Vanadium', mass: 50.942 },
  Cr: { name: 'Chromium', mass: 51.996 },
  Mn: { name: 'Manganese', mass: 54.938 },
  Fe: { name: 'Iron', mass: 55.845 },
  Co: { name: 'Cobalt', mass: 58.933 },
  Ni: { name: 'Nickel', mass: 58.693 },
  Cu: { name: 'Copper', mass: 63.546 },
  Zn: { name: 'Zinc', mass: 65.38 },
  Ga: { name: 'Gallium', mass: 69.723 },
  Ge: { name: 'Germanium', mass: 72.63 },
  As: { name: 'Arsenic', mass: 74.92 },
  Se: { name: 'Selenium', mass: 78.97 },
  Br: { name: 'Bromine', mass: 79.904 },
  Kr: { name: 'Krypton', mass: 83.8 },
  Rb: { name: 'Rubidium', mass: 85.468 },
  Sr: { name: 'Strontium', mass: 87.62 },
  Y: { name: 'Yttrium', mass: 88.906 },
  Zr: { name: 'Zirconium', mass: 91.224 },
  Nb: { name: 'Niobium', mass: 92.906 },
  Mo: { name: 'Molybdenum', mass: 95.95 },
  Tc: { name: 'Technetium', mass: 98 },
  Ru: { name: 'Ruthenium', mass: 101.07 },
  Rh: { name: 'Rhodium', mass: 102.91 },
  Pd: { name: 'Palladium', mass: 106.42 },
  Ag: { name: 'Silver', mass: 107.87 },
  Cd: { name: 'Cadmium', mass: 112.41 },
  In: { name: 'Indium', mass: 114.82 },
  Sn: { name: 'Tin', mass: 118.71 },
  Sb: { name: 'Antimony', mass: 121.76 },
  Te: { name: 'Tellurium', mass: 127.6 },
  I: { name: 'Iodine', mass: 126.9 },
  Xe: { name: 'Xenon', mass: 131.29 },
  Cs: { name: 'Caesium', mass: 132.91 },
  Ba: { name: 'Barium', mass: 137.33 },
  La: { name: 'Lanthanum', mass: 138.91 },
  Ce: { name: 'Cerium', mass: 140.12 },
  Pr: { name: 'Praseodymium', mass: 140.91 },
  Nd: { name: 'Neodymium', mass: 144.24 },
  Pm: { name: 'Promethium', mass: 145 },
  Sm: { name: 'Samarium', mass: 150.36 },
  Eu: { name: 'Europium', mass: 151.96 },
  Gd: { name: 'Gadolinium', mass: 157.25 },
  Tb: { name: 'Terbium', mass: 158.93 },
  Dy: { name: 'Dysprosium', mass: 162.5 },
  Ho: { name: 'Holmium', mass: 164.93 },
  Er: { name: 'Erbium', mass: 167.26 },
  Tm: { name: 'Thulium', mass: 168.93 },
  Yb: { name: 'Ytterbium', mass: 173.05 },
  Lu: { name: 'Lutetium', mass: 174.97 },
  Hf: { name: 'Hafnium', mass: 178.49 },
  Ta: { name: 'Tantalum', mass: 180.95 },
  W: { name: 'Tungsten', mass: 183.84 },
  Re: { name: 'Rhenium', mass: 186.21 },
  Os: { name: 'Osmium', mass: 190.23 },
  Ir: { name: 'Iridium', mass: 192.22 },
  Pt: { name: 'Platinum', mass: 195.08 },
  Au: { name: 'Gold', mass: 196.97 },
  Hg: { name: 'Mercury', mass: 200.59 },
  Tl: { name: 'Thallium', mass: 204.38 },
  Pb: { name: 'Lead', mass: 207.2 },
  Bi: { name: 'Bismuth', mass: 208.98 },
  Po: { name: 'Polonium', mass: 209 },
  At: { name: 'Astatine', mass: 210 },
  Rn: { name: 'Radon', mass: 222 },
  Fr: { name: 'Francium', mass: 223 },
  Ra: { name: 'Radium', mass: 226.03 },
  Ac: { name: 'Actinium', mass: 227 },
  Th: { name: 'Thorium', mass: 232.04 },
  Pa: { name: 'Protactinium', mass: 231.04 },
  U: { name: 'Uranium', mass: 238.03 },
  Np: { name: 'Neptunium', mass: 237 },
  Pu: { name: 'Plutonium', mass: 244 },
  Am: { name: 'Americium', mass: 243 },
  Cm: { name: 'Curium', mass: 247 },
  Bk: { name: 'Berkelium', mass: 247 },
  Cf: { name: 'Californium', mass: 251 },
  Es: { name: 'Einsteinium', mass: 252 },
  Fm: { name: 'Fermium', mass: 257 },
  Md: { name: 'Mendelevium', mass: 258 },
  No: { name: 'Nobelium', mass: 259 },
  Lr: { name: 'Lawrencium', mass: 262 },
  Rf: { name: 'Rutherfordium', mass: 267 },
  Db: { name: 'Dubnium', mass: 270 },
  Sg: { name: 'Seaborgium', mass: 269 },
  Bh: { name: 'Bohrium', mass: 270 },
  Hs: { name: 'Hassium', mass: 270 },
  Mt: { name: 'Meitnerium', mass: 278 },
  Ds: { name: 'Darmstadtium', mass: 281 },
  Rg: { name: 'Roentgenium', mass: 281 },
  Cn: { name: 'Copernicium', mass: 285 },
  Nh: { name: 'Nihonium', mass: 286 },
  Fl: { name: 'Flerovium', mass: 289 },
  Mc: { name: 'Moscovium', mass: 288 },
  Lv: { name: 'Livermorium', mass: 292 },
  Ts: { name: 'Tennessine', mass: 294 },
  Og: { name: 'Oganesson', mass: 294 },
};

const SUBSCRIPT_MAP: Record<string, string> = {
  '₀': '0',
  '₁': '1',
  '₂': '2',
  '₃': '3',
  '₄': '4',
  '₅': '5',
  '₆': '6',
  '₇': '7',
  '₈': '8',
  '₉': '9',
};

export function normalizeFormulaInput(raw: string): string {
  return raw
    .trim()
    .replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (ch) => SUBSCRIPT_MAP[ch] ?? ch)
    .replace(/·|•/g, '.');
}

function parseSingleSegment(segment: string): Record<string, number> {
  if (!segment) {
    throw new Error('Công thức hóa học không được để trống.');
  }
  const stack: Array<Record<string, number>> = [{}];
  let i = 0;
  const n = segment.length;

  while (i < n) {
    const ch = segment[i];
    if (ch === '(' || ch === '[') {
      stack.push({});
      i++;
    } else if (ch === ')' || ch === ']') {
      if (stack.length <= 1) {
        throw new Error(`Dấu ngoặc đóng "${ch}" không hợp lệ trong "${segment}".`);
      }
      i++;
      let numStr = '';
      while (i < n && /\d/.test(segment[i])) {
        numStr += segment[i++];
      }
      const mult = numStr ? parseInt(numStr, 10) : 1;
      const popped = stack.pop()!;
      const top = stack[stack.length - 1];
      for (const [el, count] of Object.entries(popped)) {
        top[el] = (top[el] || 0) + count * mult;
      }
    } else if (/[A-Z]/.test(ch)) {
      let el = ch;
      i++;
      while (i < n && /[a-z]/.test(segment[i])) {
        el += segment[i++];
      }
      if (!ATOMIC_MASS_MAP[el]) {
        throw new Error(`Không nhận diện được nguyên tố "${el}".`);
      }
      let numStr = '';
      while (i < n && /\d/.test(segment[i])) {
        numStr += segment[i++];
      }
      const count = numStr ? parseInt(numStr, 10) : 1;
      const top = stack[stack.length - 1];
      top[el] = (top[el] || 0) + count;
    } else {
      throw new Error(`Ký tự không hợp lệ "${ch}" trong "${segment}".`);
    }
  }

  if (stack.length !== 1) {
    throw new Error(`Thiếu dấu ngoặc đóng trong "${segment}".`);
  }

  return stack[0];
}

export function parseFormula(rawFormula: string): Record<string, number> {
  const normalized = normalizeFormulaInput(rawFormula).replace(/\s+/g, '');
  if (!normalized) {
    throw new Error('Vui lòng nhập công thức hóa học.');
  }

  const parts = normalized.split('.');
  const totalCounts: Record<string, number> = {};

  for (const part of parts) {
    if (!part) {
      throw new Error('Định dạng tinh thể ngậm nước không hợp lệ.');
    }
    const match = part.match(/^(\d+)(.+)$/);
    const leadingCoeff = match ? parseInt(match[1], 10) : 1;
    const body = match ? match[2] : part;
    const counts = parseSingleSegment(body);
    for (const [el, count] of Object.entries(counts)) {
      totalCounts[el] = (totalCounts[el] || 0) + count * leadingCoeff;
    }
  }

  return totalCounts;
}

export interface MolarMassBreakdownItem {
  symbol: string;
  name: string;
  count: number;
  atomicMass: number;
  subtotalMass: number;
  percentage: number;
}

export interface MolarMassResult {
  formula: string;
  totalMass: number;
  breakdown: MolarMassBreakdownItem[];
}

export function calculateMolarMass(rawFormula: string): MolarMassResult {
  const counts = parseFormula(rawFormula);
  let totalMass = 0;

  const entries = Object.entries(counts).map(([symbol, count]) => {
    const info = ATOMIC_MASS_MAP[symbol];
    const subtotalMass = info.mass * count;
    totalMass += subtotalMass;
    return {
      symbol,
      name: info.name,
      count,
      atomicMass: info.mass,
      subtotalMass,
      percentage: 0,
    };
  });

  if (totalMass <= 0) {
    throw new Error('Không thể tính khối lượng mol cho công thức này.');
  }

  const breakdown = entries.map((item) => ({
    ...item,
    percentage: (item.subtotalMass / totalMass) * 100,
  }));

  return {
    formula: rawFormula.trim(),
    totalMass,
    breakdown,
  };
}

// --- Exact BigInt Rational Linear Algebra Solver for Chemical Equation Balancing ---

function gcdBigInt(a: bigint, b: bigint): bigint {
  let x = a < 0n ? -a : a;
  let y = b < 0n ? -b : b;
  while (y !== 0n) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x === 0n ? 1n : x;
}

function lcmBigInt(a: bigint, b: bigint): bigint {
  if (a === 0n || b === 0n) return 0n;
  const g = gcdBigInt(a, b);
  const res = (a / g) * b;
  return res < 0n ? -res : res;
}

class Frac {
  num: bigint;
  den: bigint;

  constructor(num: bigint, den: bigint = 1n) {
    if (den === 0n) throw new Error('Division by zero');
    if (den < 0n) {
      num = -num;
      den = -den;
    }
    const g = gcdBigInt(num, den);
    this.num = num / g;
    this.den = den / g;
  }

  add(other: Frac): Frac {
    return new Frac(this.num * other.den + other.num * this.den, this.den * other.den);
  }
  sub(other: Frac): Frac {
    return new Frac(this.num * other.den - other.num * this.den, this.den * other.den);
  }
  mul(other: Frac): Frac {
    return new Frac(this.num * other.num, this.den * other.den);
  }
  div(other: Frac): Frac {
    return new Frac(this.num * other.den, this.den * other.num);
  }
  neg(): Frac {
    return new Frac(-this.num, this.den);
  }
  isZero(): boolean {
    return this.num === 0n;
  }
}

export interface BalancedSpecies {
  formula: string;
  coefficient: number;
  side: 'reactant' | 'product';
  atoms: Record<string, number>;
}

export interface BalancedEquationResult {
  reactants: BalancedSpecies[];
  products: BalancedSpecies[];
  formattedEquation: string;
  atomCheck: Record<string, { left: number; right: number }>;
}

function stripLeadingCoefficient(term: string): string {
  // Strip optional leading stoichiometric digits if user pasted an already-balanced or partially balanced equation
  return term.replace(/^\s*\d+\s*(?=[A-Za-z([ ])/, '').trim();
}

export function balanceEquation(rawEquation: string): BalancedEquationResult {
  const cleaned = normalizeFormulaInput(rawEquation)
    .replace(/-->|→|⇌|=>|=/g, '->')
    .trim();

  const sides = cleaned.split('->');
  if (sides.length !== 2) {
    throw new Error('Phương trình cần có đúng một mũi tên phân tách vế trái và vế phải (VD: Fe + O2 -> Fe2O3).');
  }

  const leftRaw = sides[0]
    .split('+')
    .map((s) => stripLeadingCoefficient(s))
    .filter(Boolean);
  const rightRaw = sides[1]
    .split('+')
    .map((s) => stripLeadingCoefficient(s))
    .filter(Boolean);

  if (leftRaw.length === 0 || rightRaw.length === 0) {
    throw new Error('Cần ít nhất một chất tham gia và một sản phẩm.');
  }

  const allTerms = [
    ...leftRaw.map((f) => ({ formula: f, side: 'reactant' as const })),
    ...rightRaw.map((f) => ({ formula: f, side: 'product' as const })),
  ];

  const parsedTerms = allTerms.map((t) => ({
    ...t,
    atoms: parseFormula(t.formula),
  }));

  const elementSet = new Set<string>();
  for (const term of parsedTerms) {
    for (const el of Object.keys(term.atoms)) {
      elementSet.add(el);
    }
  }
  const elements = Array.from(elementSet);

  const numRows = elements.length;
  const numCols = parsedTerms.length;

  // Build homogeneous linear system M * x = 0
  const matrix: Frac[][] = elements.map((el) =>
    parsedTerms.map((term) => {
      const count = BigInt(term.atoms[el] || 0);
      return new Frac(term.side === 'reactant' ? count : -count);
    })
  );

  // RREF (Reduced Row Echelon Form)
  let pivotRow = 0;
  const pivotCols: number[] = [];

  for (let col = 0; col < numCols && pivotRow < numRows; col++) {
    let sel = -1;
    for (let r = pivotRow; r < numRows; r++) {
      if (!matrix[r][col].isZero()) {
        sel = r;
        break;
      }
    }
    if (sel === -1) continue;

    // Swap rows
    if (sel !== pivotRow) {
      const tmp = matrix[sel];
      matrix[sel] = matrix[pivotRow];
      matrix[pivotRow] = tmp;
    }

    // Normalize pivot row
    const pivotVal = matrix[pivotRow][col];
    for (let c = col; c < numCols; c++) {
      matrix[pivotRow][c] = matrix[pivotRow][c].div(pivotVal);
    }

    // Eliminate other rows
    for (let r = 0; r < numRows; r++) {
      if (r === pivotRow || matrix[r][col].isZero()) continue;
      const factor = matrix[r][col];
      for (let c = col; c < numCols; c++) {
        matrix[r][c] = matrix[r][c].sub(factor.mul(matrix[pivotRow][c]));
      }
    }

    pivotCols.push(col);
    pivotRow++;
  }

  const freeCols: number[] = [];
  for (let c = 0; c < numCols; c++) {
    if (!pivotCols.includes(c)) freeCols.push(c);
  }

  if (freeCols.length === 0) {
    throw new Error('Phương trình chỉ có nghiệm tầm thường (hệ số bằng 0). Hãy kiểm tra lại công thức các chất.');
  }

  if (freeCols.length > 1) {
    throw new Error('Phương trình có nhiều hệ số tự do độc lập, không thể cân bằng duy nhất.');
  }

  // Null space basis vector with freeCol = 1
  const freeCol = freeCols[0];
  const vec: Frac[] = Array.from({ length: numCols }, () => new Frac(0n));
  vec[freeCol] = new Frac(1n);

  for (let r = 0; r < pivotCols.length; r++) {
    const pCol = pivotCols[r];
    vec[pCol] = matrix[r][freeCol].neg();
  }

  // Convert rational vector to smallest positive integers
  let commonDen = 1n;
  for (const v of vec) {
    commonDen = lcmBigInt(commonDen, v.den);
  }

  let ints = vec.map((v) => v.num * (commonDen / v.den));
  if (ints[0] < 0n) {
    ints = ints.map((x) => -x);
  }

  if (ints.some((x) => x <= 0n)) {
    throw new Error('Không tìm được hệ số nguyên dương hợp lệ cho phương trình này.');
  }

  // Divide by GCD of all coefficients
  let commonGcd = ints[0];
  for (let i = 1; i < ints.length; i++) {
    commonGcd = gcdBigInt(commonGcd, ints[i]);
  }
  const coeffs = ints.map((x) => Number(x / commonGcd));

  const reactants: BalancedSpecies[] = [];
  const products: BalancedSpecies[] = [];
  const atomCheck: Record<string, { left: number; right: number }> = {};

  for (const el of elements) {
    atomCheck[el] = { left: 0, right: 0 };
  }

  parsedTerms.forEach((term, idx) => {
    const coeff = coeffs[idx];
    const item: BalancedSpecies = {
      formula: term.formula,
      coefficient: coeff,
      side: term.side,
      atoms: term.atoms,
    };
    if (term.side === 'reactant') {
      reactants.push(item);
      for (const [el, count] of Object.entries(term.atoms)) {
        atomCheck[el].left += coeff * count;
      }
    } else {
      products.push(item);
      for (const [el, count] of Object.entries(term.atoms)) {
        atomCheck[el].right += coeff * count;
      }
    }
  });

  const formatSide = (list: BalancedSpecies[]) =>
    list.map((s) => (s.coefficient === 1 ? s.formula : `${s.coefficient}${s.formula}`)).join(' + ');

  return {
    reactants,
    products,
    formattedEquation: `${formatSide(reactants)} -> ${formatSide(products)}`,
    atomCheck,
  };
}

// --- Worksheet Grading Logic ---

export interface GradedQuestionResult {
  question: WorksheetQuestion;
  userAnswerLabel: string;
  isCorrect: boolean;
  earnedPoints: number;
}

export interface WorksheetGradeReport {
  totalQuestions: number;
  correctCount: number;
  scoreOutOf10: number;
  details: GradedQuestionResult[];
  wrongItems: GradedQuestionResult[];
}

function normalizeVietnameseText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFC')
    .replace(/\s+/g, ' ')
    .trim();
}

export function gradeWorksheet(
  questions: WorksheetQuestion[],
  mcqAnswers: Record<string, number | undefined>,
  essayAnswers: Record<string, string | undefined>
): WorksheetGradeReport {
  if (questions.length === 0) {
    return {
      totalQuestions: 0,
      correctCount: 0,
      scoreOutOf10: 0,
      details: [],
      wrongItems: [],
    };
  }

  const details: GradedQuestionResult[] = questions.map((q) => {
    if (q.type === 'mcq') {
      const selected = mcqAnswers[q.id];
      const isCorrect = selected !== undefined && selected === q.correctIndex;
      const userAnswerLabel =
        selected !== undefined && q.options?.[selected]
          ? q.options[selected]
          : 'Chưa chọn đáp án';
      return {
        question: q,
        userAnswerLabel,
        isCorrect,
        earnedPoints: isCorrect ? 1 : 0,
      };
    } else {
      const raw = (essayAnswers[q.id] ?? '').trim();
      const norm = normalizeVietnameseText(raw);
      const keywords = q.expectedKeywords ?? [];
      let isCorrect = false;
      if (norm.length > 0 && keywords.length > 0) {
        const matched = keywords.filter((kw) => norm.includes(normalizeVietnameseText(kw)));
        // Consider correct if at least half of expected key concepts (min 1) are present
        const threshold = Math.max(1, Math.ceil(keywords.length * 0.5));
        isCorrect = matched.length >= threshold;
      }
      return {
        question: q,
        userAnswerLabel: raw || 'Chưa trả lời',
        isCorrect,
        earnedPoints: isCorrect ? 1 : 0,
      };
    }
  });

  const correctCount = details.filter((d) => d.isCorrect).length;
  const scoreOutOf10 = Math.round(((correctCount / questions.length) * 10) * 10) / 10;
  const wrongItems = details.filter((d) => !d.isCorrect);

  return {
    totalQuestions: questions.length,
    correctCount,
    scoreOutOf10,
    details,
    wrongItems,
  };
}
