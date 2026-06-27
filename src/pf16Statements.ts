/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HpiStatement, Pf16Scale } from './types';

export const PF16_STATEMENTS: HpiStatement[] = [
  {
    id: 7001,
    text: "I enjoy taking time to get to know colleagues and build warm, authentic professional relationships.",
    scale: Pf16Scale.A,
    subscale: "Warmth",
    reverseScored: false
  },
  {
    id: 7002,
    text: "I prefer to analyze complex patterns and find abstract logical links behind workplace problems.",
    scale: Pf16Scale.B,
    subscale: "Reasoning",
    reverseScored: false
  },
  {
    id: 7003,
    text: "I remain consistently calm and emotionally steady even during unexpected operational emergencies.",
    scale: Pf16Scale.C,
    subscale: "Emotional Stability",
    reverseScored: false
  },
  {
    id: 7004,
    text: "I feel entirely comfortable expressing my views directly and guiding others in team assignments.",
    scale: Pf16Scale.E,
    subscale: "Dominance",
    reverseScored: false
  },
  {
    id: 7005,
    text: "I prefer to bring high energy, enthusiasm, and spontaneous suggestions into collaborative sessions.",
    scale: Pf16Scale.F,
    subscale: "Liveliness",
    reverseScored: false
  },
  {
    id: 7006,
    text: "I prefer to plan projects meticulously down to the fine details before assigning any team tasks.",
    scale: Pf16Scale.G,
    subscale: "Rule-Consciousness",
    reverseScored: false
  },
  {
    id: 7007,
    text: "I feel dynamic and comfortable presenting bold strategies to large audiences of unfamiliar clients.",
    scale: Pf16Scale.H,
    subscale: "Social Boldness",
    reverseScored: false
  },
  {
    id: 7008,
    text: "I pay close attention to personal values, creative vibes, and the aesthetic details of our designs.",
    scale: Pf16Scale.I,
    subscale: "Sensitivity",
    reverseScored: false
  },
  {
    id: 7009,
    text: "I naturally seek to understand others' hidden motives and verify their intent before cooperating.",
    scale: Pf16Scale.L,
    subscale: "Vigilance",
    reverseScored: false
  },
  {
    id: 7010,
    text: "I often find myself focusing on futuristic theories and strategic visions rather than daily execution.",
    scale: Pf16Scale.M,
    subscale: "Abstractedness",
    reverseScored: false
  },
  {
    id: 7011,
    text: "I prefer to keep my working methods and internal professional logic private rather than open.",
    scale: Pf16Scale.N,
    subscale: "Privateness",
    reverseScored: false
  },
  {
    id: 7012,
    text: "I tend to reflect deeply on critical feedback and worry about committing minor operational errors.",
    scale: Pf16Scale.O,
    subscale: "Apprehension",
    reverseScored: false
  },
  {
    id: 7013,
    text: "I actively seek out novel methodologies and enjoy challenging standard operating rules.",
    scale: Pf16Scale.Q1,
    subscale: "Openness to Change",
    reverseScored: false
  },
  {
    id: 7014,
    text: "I am more productive and content working on problems independently rather than relying on committees.",
    scale: Pf16Scale.Q2,
    subscale: "Self-Reliance",
    reverseScored: false
  },
  {
    id: 7015,
    text: "I enforce absolute self-discipline and expect highly organized, systematic quality checks.",
    scale: Pf16Scale.Q3,
    subscale: "Perfectionism",
    reverseScored: false
  },
  {
    id: 7016,
    text: "I feel a restless urge to complete deliverables quickly and get impatient with slow processes.",
    scale: Pf16Scale.Q4,
    subscale: "Tension",
    reverseScored: false
  }
];
