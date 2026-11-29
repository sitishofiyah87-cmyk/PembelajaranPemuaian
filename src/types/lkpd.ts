export type MaterialId = 'aluminium' | 'kuningan' | 'tembaga' | 'baja' | 'kaca';

export interface MaterialSpec {
  id: MaterialId;
  name: string;
  alpha: number; // per °C
  alphaDisplay: string;
  color: string;
  accentColor: string;
  shapeMarker: 'circle' | 'square' | 'triangle' | 'diamond' | 'cross';
  localUse: string;
}

export interface LabRecord {
  id: string;
  trialNumber: number;
  materialId: MaterialId;
  materialName: string;
  alpha: number;
  l0Meters: number;
  t0Celsius: number;
  tFinalCelsius: number;
  deltaTCelsius: number;
  deltaLMm: number;
  lFinalMeters: number;
  statusLabel: 'Memuai' | 'Menyusut' | 'Tetap';
}

export interface StudentIdentity {
  name: string;
  studentClass: string;
  absentNumber: string;
  date: string;
}

export interface Mission1Data {
  inquiryQuestion: string;
  initialHypothesis: string;
}

export interface Mission2Data {
  matches: Record<string, string>; // exampleId -> expansionType ('panjang' | 'luas' | 'volume')
  quizAnswers: Record<string, string>;
  quizChecked: boolean;
}

export interface Mission3Data {
  varBebas: string;
  varTerikat: string;
  varKontrol: string;
  records: LabRecord[];
  observationNote: string;
}

export interface Mission4Data {
  calc1Input: string;
  calc1Checked: boolean;
  calc2Input: string;
  calc2Checked: boolean;
  patternInterpretation: string;
}

export interface Mission5Data {
  gapCalcInput: string;
  designChoice: string;
  designReason: string;
  noGapPrediction: string;
}

export interface Mission6Data {
  hypothesisVerdict: string;
  hypothesisExplanation: string;
  localConnection: string;
  selfConfidence: 'Sangat Paham' | 'Cukup Paham' | 'Perlu Belajar Lagi' | '';
}

export interface Mission7Data {
  answers: Record<string, number>;
  submitted: boolean;
  score: number; // 0 - 100
}

export interface LkpdState {
  currentStep: number; // 0 to 8
  maxUnlockedStep: number;
  points: number;
  badges: string[];
  identity: StudentIdentity;
  mission1: Mission1Data;
  mission2: Mission2Data;
  mission3: Mission3Data;
  mission4: Mission4Data;
  mission5: Mission5Data;
  mission6: Mission6Data;
  mission7: Mission7Data;
}
