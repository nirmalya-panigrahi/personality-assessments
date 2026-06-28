/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum HpiScale {
  ADJUSTMENT = 'Adjustment',
  AMBITION = 'Ambition',
  SOCIABILITY = 'Sociability',
  INTERPERSONAL_SENSITIVITY = 'Interpersonal Sensitivity',
  PRUDENCE = 'Prudence',
  INQUISITIVE = 'Inquisitive',
  LEARNING_APPROACH = 'Learning Approach'
}

export enum HdsScale {
  EXCITABLE = 'Excitable',
  SKEPTICAL = 'Skeptical',
  CAUTIOUS = 'Cautious',
  RESERVED = 'Reserved',
  LEISURELY = 'Leisurely',
  BOLD = 'Bold',
  MISCHIEVOUS = 'Mischievous',
  COLORFUL = 'Colorful',
  IMAGINATIVE = 'Imaginative',
  DILIGENT = 'Diligent',
  DUTIFUL = 'Dutiful'
}

export enum MvpiScale {
  AESTHETIC = 'Aesthetic',
  AFFILIATION = 'Affiliation',
  ALTRUISTIC = 'Altruistic',
  COMMERCE = 'Commerce',
  HEDONISM = 'Hedonism',
  POWER = 'Power',
  RECOGNITION = 'Recognition',
  SCIENCE = 'Science',
  SECURITY = 'Security',
  TRADITION = 'Tradition'
}

export enum NeopiScale {
  NEUROTICISM = 'Neuroticism',
  EXTRAVERSION = 'Extraversion',
  OPENNESS = 'Openness',
  AGREEABLENESS = 'Agreeableness',
  CONSCIENTIOUSNESS = 'Conscientiousness'
}

export enum HexacoScale {
  HONESTY_HUMILITY = 'Honesty-Humility',
  EMOTIONALITY = 'Emotionality',
  EXTRAVERSION = 'Extraversion',
  AGREEABLENESS = 'Agreeableness',
  CONSCIENTIOUSNESS = 'Conscientiousness',
  OPENNESS = 'Openness to Experience'
}

export enum SavilleScale {
  THOUGHT = 'Thought (Analytical & Creative)',
  INFLUENCE = 'Influence (Sociable & Assertive)',
  ADAPTABILITY = 'Adaptability (Flexible & Supportive)',
  DELIVERY = 'Delivery (Structured & Driven)'
}

export enum Pf16Scale {
  A = 'Warmth (A)',
  B = 'Reasoning (B)',
  C = 'Emotional Stability (C)',
  E = 'Dominance (E)',
  F = 'Liveliness (F)',
  G = 'Rule-Consciousness (G)',
  H = 'Social Boldness (H)',
  I = 'Sensitivity (I)',
  L = 'Vigilance (L)',
  M = 'Abstractedness (M)',
  N = 'Privateness (N)',
  O = 'Apprehension (O)',
  Q1 = 'Openness to Change (Q1)',
  Q2 = 'Self-Reliance (Q2)',
  Q3 = 'Perfectionism (Q3)',
  Q4 = 'Tension (Q4)'
}

export enum CpiScale {
  DO = 'Dominance (Do)',
  CS = 'Capacity for Status (Cs)',
  SY = 'Sociability (Sy)',
  SP = 'Social Presence (Sp)',
  SA = 'Self-Acceptance (Sa)',
  IN = 'Independence (In)',
  EM = 'Empathy (Em)',
  RE = 'Responsibility (Re)',
  SO = 'Socialization (So)',
  SC = 'Self-Control (Sc)',
  TO = 'Tolerance (To)',
  GI = 'Good Impression (Gi)',
  CM = 'Communality (Cm)',
  WB = 'Well-Being (Wb)',
  AC = 'Achievement via Conformance (Ac)',
  AI = 'Achievement via Independence (Ai)',
  IE = 'Intellectual Efficiency (Ie)',
  PY = 'Psychological Mindedness (Py)',
   FX = 'Flexibility (Fx)',
  FE = 'Femininity/Masculinity (Fe)'
}

export enum OpqScale {
  RELATIONSHIPS = 'Relationships',
  THINKING = 'Thinking',
  FEELINGS = 'Feelings',
  DYNAMISM = 'Dynamism'
}

export enum BirkmanScale {
  SOCIAL_ENERGY = 'Social Energy',
  ACTIVITY_LEVEL = 'Activity Level',
  STRUCTURE = 'Structure',
  AUTHORITY = 'Authority',
  EMPATHY = 'Empathy',
  THOUGHT = 'Thought'
}

export enum Facet5Scale {
  WILL = 'Will',
  ENERGY = 'Energy',
  AFFILIATION = 'Affiliation',
  CONTROL = 'Control',
  EMOTIONALITY = 'Emotionality'
}

export enum LuminaScale {
  INTRO_EXTRA = 'Introverted vs Extraverted',
  EARTH_PICTURE = 'Down to Earth vs Big Picture',
  OUTCOME_PEOPLE = 'Outcome Focused vs People Focused',
  DISCIPLINE_ADAPT = 'Disciplined vs Inspiring Adaptable'
}

export enum EnneagramScale {
  TYPE_1 = 'Type 1: The Perfectionist',
  TYPE_2 = 'Type 2: The Helper',
  TYPE_3 = 'Type 3: The Achiever',
  TYPE_4 = 'Type 4: The Individualist',
  TYPE_5 = 'Type 5: The Investigator',
  TYPE_6 = 'Type 6: The Loyalist',
  TYPE_7 = 'Type 7: The Enthusiast',
  TYPE_8 = 'Type 8: The Challenger',
  TYPE_9 = 'Type 9: The Peacemaker'
}

export enum BelbinScale {
  PLANT = 'Plant (PL)',
  RESOURCE_INVESTIGATOR = 'Resource Investigator (RI)',
  COORDINATOR = 'Co-ordinator (CO)',
  SHAPER = 'Shaper (SH)',
  MONITOR_EVALUATOR = 'Monitor Evaluator (ME)',
  TEAMWORKER = 'Teamworker (TW)',
  IMPLEMENTER = 'Implementer (IMP)',
  COMPLETER_FINISHER = 'Completer Finisher (CF)'
}

export enum MbtiScale {
  EI = 'Extraversion (E) vs Introversion (I)',
  SN = 'Sensing (S) vs Intuition (N)',
  TF = 'Thinking (T) vs Feeling (F)',
  JP = 'Judging (J) vs Perceiving (P)'
}

export type HoganScale = HpiScale | HdsScale | MvpiScale;
export type AllScale = HoganScale | NeopiScale | HexacoScale | SavilleScale | Pf16Scale | CpiScale | OpqScale | BirkmanScale | Facet5Scale | LuminaScale | EnneagramScale | BelbinScale | MbtiScale;

export interface HpiStatement {
  id: number;
  text: string;
  scale: AllScale;
  subscale: string; // Equivalent to Hogan's HICs/Subscales or NEO Facets
  reverseScored: boolean; // For realistic psychometrics
}

export interface Facet5Statement {
  id: number;
  leftPole: string;
  rightPole: string;
  scale: Facet5Scale;
  subscale: string;
}

export interface LuminaStatement {
  id: number;
  leftText: string;
  rightText: string;
  leftSubscale: string;
  rightSubscale: string;
  scale: LuminaScale;
  context: string;
}

export interface EnneagramStatement {
  id: number;
  text: string;
  scale: EnneagramScale;
  subscale: string;
  reverseScored: boolean;
}

export interface BelbinStatement {
  id: number;
  text: string;
  scale: BelbinScale;
  subscale: string;
  setId: number; // e.g. 1 to 3
}

export interface MbtiStatement {
  id: number;
  text: string;
  scale: MbtiScale;
  subscale: string; // e.g. 'Social Preference', 'Information Processing', 'Decision Source', 'Action Plan Style'
  reverseScored: boolean; // if false: high score means E, S, T, J. if true: high score means I, N, F, P
}

export interface UserResponse {
  statementId: number;
  agree?: boolean; // For Hogan/CPI/Birkman assessments (true = Agree/Yes, false = Disagree/No)
  likertValue?: number; // 1 to 5 for NEO-PI-3/HEXACO/SAVILLE
  ipsativeRank?: number; // 1 to N for Saville Wave forced choice tiebreaker
  latencyMs: number; // reaction time in milliseconds
  timestamp: number;
  birkmanContext?: 'A' | 'B'; // For Birkman dual-framing split
  opqMostId?: number; // For OPQ32 "Most Like Me" selection (stores statement id)
  opqLeastId?: number; // For OPQ32 "Least Like Me" selection (stores statement id)
  facet5Value?: number; // Continuous pixel coordinate value (e.g., 0-100 or actual pixel track coordinate)
  luminaLeftValue?: number; // 0-100 comfort level for left behavioral trait
  luminaRightValue?: number; // 0-100 comfort level for right behavioral trait
  belbinPoints?: number; // For Belbin point pool allocation (0 to 10 points per statement)
}

export interface ScaleResult {
  scale: AllScale;
  rawScore: number;
  maxScore: number;
  percentage: number;
  scoreLevel: 'Low' | 'Moderate' | 'High';
  description: string;
  strengths: string[];
  challenges: string[];
  businessImpact: string;
  hics: {
    name: string;
    score: number;
    total: number;
    percentage: number;
  }[];
}

export interface PerformanceMetrics {
  averageLatencyMs: number;
  fastestResponseMs: number;
  slowestResponseMs: number;
  totalDurationSeconds: number;
  decisionCoherence: number; // Percentage consistency (0-100) on validation items
  fatigueSlopeMsPerItem: number; // Slope of latency across the assessment (positive = slowing down)
  hesitationScales: { scale: AllScale; avgLatencyMs: number }[];
  carelessProbability: 'Low' | 'Moderate' | 'High'; // Detects rapid-fire random answering
  patternedResponseWarning?: string; // Flag sequential identical options on HH items
}

export interface FullAssessmentReport {
  assessmentType: 'HPI' | 'HDS' | 'MVPI' | 'NEOPI' | 'HEXACO' | 'SAVILLE' | 'PF16' | 'CPI' | 'OPQ32' | 'BIRKMAN' | 'FACET5' | 'LUMINA' | 'ENNEAGRAM' | 'BELBIN' | 'MBTI';
  timestamp: number;
  responses: UserResponse[];
  scaleResults: ScaleResult[];
  performance: PerformanceMetrics;
  careerArchetype: string;
  careerDescription: string;
  recommendedRoles: string[];
}
