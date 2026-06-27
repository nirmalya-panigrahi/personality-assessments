/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HpiStatement, SavilleScale } from './types';

// Saville Wave 16 statements. Measures overlapping professional styles and motives.
export const SAVILLE_STATEMENTS: HpiStatement[] = [
  {
    id: 6001,
    text: "I analyze complex, data-heavy reports systematically while simultaneously developing unconventional, highly original strategies.",
    scale: SavilleScale.THOUGHT,
    subscale: "Evaluating & Creating",
    reverseScored: false
  },
  {
    id: 6002,
    text: "I quickly detect subtle patterns in financial models and immediately conceptualize creative, long-range alternatives.",
    scale: SavilleScale.THOUGHT,
    subscale: "Analyzing & Strategic Thinking",
    reverseScored: false
  },
  {
    id: 6003,
    text: "I enjoy conducting deep-dive research into industry trends to design imaginative, first-of-their-kind product prototypes.",
    scale: SavilleScale.THOUGHT,
    subscale: "Investigating & Designing",
    reverseScored: false
  },
  {
    id: 6004,
    text: "I dissect technical, ambiguous problems with clinical precision and translate them into visionary intellectual frameworks.",
    scale: SavilleScale.THOUGHT,
    subscale: "Dissecting & Visioning",
    reverseScored: false
  },
  {
    id: 6005,
    text: "I am highly effective at pitching new strategies to executive clients and persuading cross-functional teams to align with them.",
    scale: SavilleScale.INFLUENCE,
    subscale: "Impact & Persuasion",
    reverseScored: false
  },
  {
    id: 6006,
    text: "I comfortably command high-stakes group discussions and effortlessly project an inspiring, optimistic vision to stakeholders.",
    scale: SavilleScale.INFLUENCE,
    subscale: "Command & Inspiration",
    reverseScored: false
  },
  {
    id: 6007,
    text: "I proactively build robust external professional networks to campaign for key corporate resources and initiatives.",
    scale: SavilleScale.INFLUENCE,
    subscale: "Networking & Advocating",
    reverseScored: false
  },
  {
    id: 6008,
    text: "I express strong personal opinions fearlessly in critical meetings while maintaining an engaging, charismatic public presence.",
    scale: SavilleScale.INFLUENCE,
    subscale: "Assertiveness & Presence",
    reverseScored: false
  },
  {
    id: 6009,
    text: "I remain exceptionally calm and stable during rapid corporate restructuring while reassuring and counseling anxious coworkers.",
    scale: SavilleScale.ADAPTABILITY,
    subscale: "Resilience & Empathy",
    reverseScored: false
  },
  {
    id: 6010,
    text: "I quickly adjust my personal working style to accommodate unexpected pivots while nurturing strong, inclusive team relationships.",
    scale: SavilleScale.ADAPTABILITY,
    subscale: "Flexibility & Inclusivity",
    reverseScored: false
  },
  {
    id: 6011,
    text: "I handle severe client pressure with patient poise and dedicate my personal time to mentoring junior team members.",
    scale: SavilleScale.ADAPTABILITY,
    subscale: "Poise & Mentoring",
    reverseScored: false
  },
  {
    id: 6012,
    text: "I actively seek out diverse team perspectives in high-stress situations to build a deeply cohesive and supportive consensus.",
    scale: SavilleScale.ADAPTABILITY,
    subscale: "Consulting & Supporting",
    reverseScored: false
  },
  {
    id: 6013,
    text: "I construct highly meticulous project blueprints and drive team execution aggressively to beat demanding deadlines.",
    scale: SavilleScale.DELIVERY,
    subscale: "Structuring & Drive",
    reverseScored: false
  },
  {
    id: 6014,
    text: "I demand flawless operational compliance and hold myself to extreme standards of grit and high-volume delivery.",
    scale: SavilleScale.DELIVERY,
    subscale: "Compliance & Effort",
    reverseScored: false
  },
  {
    id: 6015,
    text: "I implement precise, systematic checklists for large-scale operations while maintaining a relentless, results-focused pace.",
    scale: SavilleScale.DELIVERY,
    subscale: "Systematizing & Executing",
    reverseScored: false
  },
  {
    id: 6016,
    text: "I coordinate complex logistics with surgical efficiency and push through personal fatigue to achieve outstanding strategic growth.",
    scale: SavilleScale.DELIVERY,
    subscale: "Organizing & Goal-Achievement",
    reverseScored: false
  }
];
