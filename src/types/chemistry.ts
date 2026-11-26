export type ElementCategory =
  | 'phi-kim'
  | 'kim-loai'
  | 'kim-loai-chuyen-tiep'
  | 'khi-hiem'
  | 'hydrogen';

export type StandardState = 'Rắn' | 'Lỏng' | 'Khí' | 'Dự đoán (Rắn)';

export type ElectronBlock = 's' | 'p' | 'd' | 'f';

export type MaterialVisualTheme =
  | 'gas-tube'
  | 'crystal'
  | 'metal-ingot'
  | 'liquid-flask'
  | 'powder'
  | 'radioactive'
  | 'gem'
  | 'wire-coil'
  | 'semiconductor';

export interface ElementData {
  number: number;
  symbol: string;
  name: string; // IUPAC English name as shown in Vietnamese GDPT 2018 textbook
  viName: string; // Vietnamese common name / phonetic
  category: ElementCategory;
  categoryLabel: string; // e.g., "Kim loại", "Phi kim", "Khí hiếm", "Kim loại chuyển tiếp"
  group: string; // Roman group e.g., "IA", "VIIIB", "VIIIA", "Lanthanide", "Actinide"
  col: number; // 1..18 (f-block placed in gridRow 9/10, col 4..18)
  row: number; // 1..7 for main table, 9 for Lanthanides, 10 for Actinides
  period: number; // 1..7
  state: StandardState;
  block: ElectronBlock;
  electronConfig: string; // Full config, e.g. "1s² 2s² 2p⁶ 3s¹"
  shortConfig: string; // Short config, e.g. "[Ne] 3s¹"
  valenceConfig: string; // Shown in periodic cell top-right, e.g. "3s¹"
  shells: number[]; // Electron count per shell [2, 8, 1]
  commonIons: string[];
  atomicMass: number; // Average atomic mass
  massIsEstimated?: boolean; // e.g. [223]
  valenceElectrons: number;
  protons: number;
  electrons: number;
  neutrons: number; // Most common isotope mass number - Z
  oxidationStates: string;
  ionizationEnergyKjMol: number | null; // kJ/mol
  electronegativity: number | null; // Pauling
  meltingPointC: number | null; // Celsius
  boilingPointC: number | null; // Celsius
  atomicRadiusPm: number | null; // pm
  densityGCm3: number | null; // g/cm³
  specificHeatJGK: number | null; // J/(g·K)
  discoveryYear: string;
  discoveredBy: string;
  namedBy: string;
  stseContext: string; // Bối cảnh STSE
  applications: string[]; // Ứng dụng phổ biến
  hazardWarning: string; // Cảnh báo nguy hiểm
  materialCaption: string; // Mô tả vật minh họa
  materialTheme: MaterialVisualTheme;
  materialColor: string;
}

export type TemperatureUnit = 'C' | 'F' | 'K';
export type DensityUnit = 'g/cm3' | 'kg/m3' | 'lb/ft3';
export type EnergyUnit = 'kJ/mol' | 'eV';

export interface UnitSettings {
  temperature: TemperatureUnit;
  density: DensityUnit;
  energy: EnergyUnit;
}

export type IonCategory =
  | 'don-nguyen-tu'
  | 'da-nguyen-tu'
  | 'chuyen-tiep'
  | 'dac-biet-huu-co';

export interface IonData {
  id: string;
  formula: string;
  nameVi: string;
  nameIupac: string;
  charge: number; // +1, +2, -1, -2, etc.
  category: IonCategory;
  molarMass: number;
  colorInSolution: string;
  geometryOrNote: string;
  identification: string;
  applications: string;
}

export type StudyGrade = 10 | 11 | 12;

export interface WorksheetQuestion {
  id: string;
  type: 'mcq' | 'essay';
  prompt: string;
  options?: string[]; // 4 options for MCQ
  correctIndex?: number; // 0..3 for MCQ
  expectedKeywords?: string[]; // For essay grading
  sampleAnswer: string;
  explanation: string;
}

export interface StudyLesson {
  id: string;
  grade: StudyGrade;
  chapter: string;
  title: string;
  summary: string;
  keyFormulas: string[];
  questions: WorksheetQuestion[];
}

export type NavTab = 'periodic' | 'ions' | 'tools' | 'study' | 'settings';
