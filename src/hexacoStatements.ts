/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HpiStatement, HexacoScale } from './types';

// HEXACO-PI-R 48 statements mapped across 6 major domains. 8 items per domain.
export const HEXACO_STATEMENTS: HpiStatement[] = [
  // --- HONESTY-HUMILITY (Scale 1) ---
  // Sequential items to test consistent patterned clicking (acquiescence or carelessness)
  { id: 5001, text: "I would never accept a bribe even if it were completely untraceable.", scale: HexacoScale.HONESTY_HUMILITY, subscale: "Fairness (H2)", reverseScored: false },
  { id: 5002, text: "If I knew that I could never get caught, I would be willing to steal a large sum of money.", scale: HexacoScale.HONESTY_HUMILITY, subscale: "Fairness (H2)", reverseScored: true },
  { id: 5003, text: "I would desire to be a person of high social status and great wealth.", scale: HexacoScale.HONESTY_HUMILITY, subscale: "Greed Avoidance (H3)", reverseScored: true },
  { id: 5004, text: "I wouldn't pretend to like someone just to get them to do favors for me.", scale: HexacoScale.HONESTY_HUMILITY, subscale: "Sincerity (H1)", reverseScored: false },
  { id: 5005, text: "If I want something from a person, I will flatter them to get it.", scale: HexacoScale.HONESTY_HUMILITY, subscale: "Sincerity (H1)", reverseScored: true },
  { id: 5006, text: "I think that I am more special or superior than most other people.", scale: HexacoScale.HONESTY_HUMILITY, subscale: "Modesty (H4)", reverseScored: true },
  { id: 5007, text: "I would never use my position of authority to exploit others or get ahead.", scale: HexacoScale.HONESTY_HUMILITY, subscale: "Fairness (H2)", reverseScored: false },
  { id: 5008, text: "I would feel very satisfied if I owned expensive luxury goods that showed off my wealth.", scale: HexacoScale.HONESTY_HUMILITY, subscale: "Greed Avoidance (H3)", reverseScored: true },

  // --- EMOTIONALITY (Scale 2) ---
  { id: 5009, text: "I would feel quite anxious or afraid if I had to travel in bad weather conditions.", scale: HexacoScale.EMOTIONALITY, subscale: "Fearfulness (E1)", reverseScored: false },
  { id: 5010, text: "I rarely worry about minor things or look on the worst side of events.", scale: HexacoScale.EMOTIONALITY, subscale: "Anxiety (E2)", reverseScored: true },
  { id: 5011, text: "I prefer to share my personal problems with someone else rather than keep them to myself.", scale: HexacoScale.EMOTIONALITY, subscale: "Dependence (E3)", reverseScored: false },
  { id: 5012, text: "I feel strong emotional bonds with my close friends and family members.", scale: HexacoScale.EMOTIONALITY, subscale: "Sentimentality (E4)", reverseScored: false },
  { id: 5013, text: "I am not easily startled or frightened, even in risky or sudden situations.", scale: HexacoScale.EMOTIONALITY, subscale: "Fearfulness (E1)", reverseScored: true },
  { id: 5014, text: "In stressful conditions, I find myself worrying a great deal about what might go wrong.", scale: HexacoScale.EMOTIONALITY, subscale: "Anxiety (E2)", reverseScored: false },
  { id: 5015, text: "I can handle difficult situations independently without needing support from others.", scale: HexacoScale.EMOTIONALITY, subscale: "Dependence (E3)", reverseScored: true },
  { id: 5016, text: "I rarely get emotional or cry when watching a sad movie or reading a touching story.", scale: HexacoScale.EMOTIONALITY, subscale: "Sentimentality (E4)", reverseScored: true },

  // --- EXTRAVERSION (Scale 3) ---
  { id: 5017, text: "I feel confident and popular when interacting with other people.", scale: HexacoScale.EXTRAVERSION, subscale: "Social Self-Esteem (X1)", reverseScored: false },
  { id: 5018, text: "I often feel self-conscious and shy when speaking in front of a group of strangers.", scale: HexacoScale.EXTRAVERSION, subscale: "Social Boldness (X2)", reverseScored: true },
  { id: 5019, text: "I enjoy meeting new people and starting conversations with them.", scale: HexacoScale.EXTRAVERSION, subscale: "Sociability (X3)", reverseScored: false },
  { id: 5020, text: "I am usually full of energy and optimism throughout the day.", scale: HexacoScale.EXTRAVERSION, subscale: "Liveliness (X4)", reverseScored: false },
  { id: 5021, text: "I sometimes feel like I have nothing interesting to say in conversations.", scale: HexacoScale.EXTRAVERSION, subscale: "Social Self-Esteem (X1)", reverseScored: true },
  { id: 5022, text: "I have no trouble leading discussions or taking charge in social groups.", scale: HexacoScale.EXTRAVERSION, subscale: "Social Boldness (X2)", reverseScored: false },
  { id: 5023, text: "I prefer quiet, solitary hobbies over attending lively social gatherings.", scale: HexacoScale.EXTRAVERSION, subscale: "Sociability (X3)", reverseScored: true },
  { id: 5024, text: "I tend to feel quiet and low on energy, even when things are going well.", scale: HexacoScale.EXTRAVERSION, subscale: "Liveliness (X4)", reverseScored: true },

  // --- AGREEABLENESS (Scale 4) ---
  { id: 5025, text: "I find it easy to forgive and forget when someone treats me unfairly.", scale: HexacoScale.AGREEABLENESS, subscale: "Forgivingness (A1)", reverseScored: false },
  { id: 5026, text: "I tend to judge other people quite harshly when they make mistakes.", scale: HexacoScale.AGREEABLENESS, subscale: "Gentleness (A2)", reverseScored: true },
  { id: 5027, text: "I am willing to compromise and adjust my plans to accommodate others.", scale: HexacoScale.AGREEABLENESS, subscale: "Flexibility (A3)", reverseScored: false },
  { id: 5028, text: "I rarely lose my temper, even when someone is being highly annoying.", scale: HexacoScale.AGREEABLENESS, subscale: "Patience (A4)", reverseScored: false },
  { id: 5029, text: "I often hold a grudge against people who have offended me in the past.", scale: HexacoScale.AGREEABLENESS, subscale: "Forgivingness (A1)", reverseScored: true },
  { id: 5030, text: "I always try to express my disagreements in a gentle and polite manner.", scale: HexacoScale.AGREEABLENESS, subscale: "Gentleness (A2)", reverseScored: false },
  { id: 5031, text: "I can be quite stubborn and refuse to back down when I have an opinion.", scale: HexacoScale.AGREEABLENESS, subscale: "Flexibility (A3)", reverseScored: true },
  { id: 5032, text: "I am quick to react with anger or frustration when things go slowly.", scale: HexacoScale.AGREEABLENESS, subscale: "Patience (A4)", reverseScored: true },

  // --- CONSCIENTIOUSNESS (Scale 5) ---
  { id: 5033, text: "I keep my workspace and home extremely clean and organized.", scale: HexacoScale.CONSCIENTIOUSNESS, subscale: "Organization (C1)", reverseScored: false },
  { id: 5034, text: "I sometimes find myself putting off tasks and procrastinating until the last minute.", scale: HexacoScale.CONSCIENTIOUSNESS, subscale: "Diligence (C2)", reverseScored: true },
  { id: 5035, text: "I double-check all details of my work to ensure it is completely error-free.", scale: HexacoScale.CONSCIENTIOUSNESS, subscale: "Perfectionism (C3)", reverseScored: false },
  { id: 5036, text: "I think carefully about all consequences before making an important decision.", scale: HexacoScale.CONSCIENTIOUSNESS, subscale: "Prudence (C4)", reverseScored: false },
  { id: 5037, text: "I do not pay much attention to keeping my belongings in neat order.", scale: HexacoScale.CONSCIENTIOUSNESS, subscale: "Organization (C1)", reverseScored: true },
  { id: 5038, text: "I work extremely hard to achieve high quality in everything I do.", scale: HexacoScale.CONSCIENTIOUSNESS, subscale: "Diligence (C2)", reverseScored: false },
  { id: 5039, text: "I am satisfied with work that is 'good enough' rather than absolutely perfect.", scale: HexacoScale.CONSCIENTIOUSNESS, subscale: "Perfectionism (C3)", reverseScored: true },
  { id: 5040, text: "I often act on the spur of the moment without weighing the risks.", scale: HexacoScale.CONSCIENTIOUSNESS, subscale: "Prudence (C4)", reverseScored: true },

  // --- OPENNESS TO EXPERIENCE (Scale 6) ---
  { id: 5041, text: "I am deeply moved by beautiful works of art, music, or literature.", scale: HexacoScale.OPENNESS, subscale: "Aesthetic Appreciation (O1)", reverseScored: false },
  { id: 5042, text: "I have a strong interest in learning about complex scientific theories.", scale: HexacoScale.OPENNESS, subscale: "Inquisitiveness (O2)", reverseScored: false },
  { id: 5043, text: "I enjoy brainstorming creative new solutions to difficult problems.", scale: HexacoScale.OPENNESS, subscale: "Creativity (O3)", reverseScored: false },
  { id: 5044, text: "I find unconventional ideas and strange lifestyles highly interesting.", scale: HexacoScale.OPENNESS, subscale: "Unconventionality (O4)", reverseScored: false },
  { id: 5045, text: "I rarely spend time appreciating nature's beauty or artistic displays.", scale: HexacoScale.OPENNESS, subscale: "Aesthetic Appreciation (O1)", reverseScored: true },
  { id: 5046, text: "I have little interest in exploring academic or scientific subjects.", scale: HexacoScale.OPENNESS, subscale: "Inquisitiveness (O2)", reverseScored: true },
  { id: 5047, text: "I do not consider myself to have a highly creative or artistic imagination.", scale: HexacoScale.OPENNESS, subscale: "Creativity (O3)", reverseScored: true },
  { id: 5048, text: "I prefer to stick to traditional ways of thinking and doing things.", scale: HexacoScale.OPENNESS, subscale: "Unconventionality (O4)", reverseScored: true }
];
