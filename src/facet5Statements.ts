/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Facet5Scale } from './types';

export interface Facet5Statement {
  id: number;
  leftPole: string;
  rightPole: string;
  scale: Facet5Scale;
  subscale: string;
}

export const FACET5_STATEMENTS: Facet5Statement[] = [
  {
    id: 9701,
    leftPole: "Yields to other viewpoints and adapts to peer consensus to maintain peace",
    rightPole: "Assertively defends own arguments and pushes for own agenda under resistance",
    scale: Facet5Scale.WILL,
    subscale: "Determination"
  },
  {
    id: 9702,
    leftPole: "Quiet, reflective, and prefers focusing deeply in low-noise solo environments",
    rightPole: "Energetic, highly talkative, and thrives in high-stimulus group networking",
    scale: Facet5Scale.ENERGY,
    subscale: "Sociability"
  },
  {
    id: 9703,
    leftPole: "Pragmatic, direct, and evaluates choices purely on dry logical business efficiency",
    rightPole: "Warmly compassionate, highly sympathetic, and acts on personal values and feelings",
    scale: Facet5Scale.AFFILIATION,
    subscale: "Support"
  },
  {
    id: 9704,
    leftPole: "Spontaneous, highly flexible, and comfortable navigating unstructured chaos",
    rightPole: "Disciplined, systematic, and requires detailed plans and clear procedures",
    scale: Facet5Scale.CONTROL,
    subscale: "Discipline"
  },
  {
    id: 9705,
    leftPole: "Extremely calm, unshakeable, and rarely worries about operational errors",
    rightPole: "Vigilant, highly sensitive to threats, and intensely focused on warning signs",
    scale: Facet5Scale.EMOTIONALITY,
    subscale: "Tension"
  },
  {
    id: 9706,
    leftPole: "Prefers flat collaborative teams and avoids command presence or leadership authority",
    rightPole: "Commands attention, enjoys directing activities, and assertively guides group goals",
    scale: Facet5Scale.WILL,
    subscale: "Confrontation"
  },
  {
    id: 9707,
    leftPole: "Prefers a steady, measured pacing and values thoughtful, deliberate actions",
    rightPole: "Enjoys rapid execution, high-intensity activity, and keeps multiple projects moving",
    scale: Facet5Scale.ENERGY,
    subscale: "Activity"
  },
  {
    id: 9708,
    leftPole: "Focuses strictly on factual evidence and doubts theoretical/abstract proposals",
    rightPole: "Highly imaginative, values aesthetic elegance, and enjoys abstract brainstorming",
    scale: Facet5Scale.CONTROL,
    subscale: "Responsibility"
  }
];
