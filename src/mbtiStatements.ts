import { MbtiStatement, MbtiScale } from './types';

export const MBTI_STATEMENTS: MbtiStatement[] = [
  // Extraversion (E) vs Introversion (I)
  {
    id: 1,
    text: "After a busy and demanding work week, you feel recharged by attending a lively social gathering or group activity.",
    scale: MbtiScale.EI,
    subscale: "Social Recharging",
    reverseScored: false
  },
  {
    id: 2,
    text: "You find that working alone in a quiet, private space is far more productive than working in a busy, collaborative open-plan office.",
    scale: MbtiScale.EI,
    subscale: "Energy Source",
    reverseScored: true
  },
  {
    id: 3,
    text: "You tend to speak or brainstorm out loud with others to process and refine your thoughts before reaching a final conclusion.",
    scale: MbtiScale.EI,
    subscale: "Processing Style",
    reverseScored: false
  },
  {
    id: 4,
    text: "You prefer to fully formulate your ideas in your head or in writing before presenting them to a group or manager.",
    scale: MbtiScale.EI,
    subscale: "Communication Preference",
    reverseScored: true
  },

  // Sensing (S) vs Intuition (N)
  {
    id: 5,
    text: "You prefer to rely on proven, real-world facts and concrete data rather than speculative theories when tackling a task.",
    scale: MbtiScale.SN,
    subscale: "Information Processing",
    reverseScored: false
  },
  {
    id: 6,
    text: "You are drawn to creative future possibilities, abstract concepts, and long-term visioning rather than immediate, practical realities.",
    scale: MbtiScale.SN,
    subscale: "Focus of Attention",
    reverseScored: true
  },
  {
    id: 7,
    text: "When learning a new skill, you prefer clear, step-by-step instructions and practical examples over open-ended general theories.",
    scale: MbtiScale.SN,
    subscale: "Learning Style",
    reverseScored: false
  },
  {
    id: 8,
    text: "You often find yourself reading between the lines and searching for hidden meanings, symbols, or patterns in everyday conversations.",
    scale: MbtiScale.SN,
    subscale: "Pattern Recognition",
    reverseScored: true
  },

  // Thinking (T) vs Feeling (F)
  {
    id: 9,
    text: "When resolving a team conflict, you prioritize cold, logical consistency and objective fairness over interpersonal feelings.",
    scale: MbtiScale.TF,
    subscale: "Decision Criteria",
    reverseScored: false
  },
  {
    id: 10,
    text: "When making major decisions, you put the emotional impact and harmony of the group ahead of sheer procedural logic.",
    scale: MbtiScale.TF,
    subscale: "Evaluation Bias",
    reverseScored: true
  },
  {
    id: 11,
    text: "You appreciate direct, analytical feedback even if it is delivered bluntly and without soft, polite framing.",
    scale: MbtiScale.TF,
    subscale: "Feedback Style",
    reverseScored: false
  },
  {
    id: 12,
    text: "You find yourself naturally empathizing with others' personal situations and trying to support their emotional well-being first.",
    scale: MbtiScale.TF,
    subscale: "Empathy Drive",
    reverseScored: true
  },

  // Judging (J) vs Perceiving (P)
  {
    id: 13,
    text: "You prefer to work with highly structured timelines, detailed checklists, and clearly predefined project goals.",
    scale: MbtiScale.JP,
    subscale: "Structure Preference",
    reverseScored: false
  },
  {
    id: 14,
    text: "You feel most creative and productive when your schedule is flexible, fluid, and open to spontaneous adjustments.",
    scale: MbtiScale.JP,
    subscale: "Action Plan Style",
    reverseScored: true
  },
  {
    id: 15,
    text: "You feel anxious or frustrated when a project's objectives, guidelines, or deadline requirements are left open-ended.",
    scale: MbtiScale.JP,
    subscale: "Closure Seeking",
    reverseScored: false
  },
  {
    id: 16,
    text: "You enjoy starting new projects and exploring options, often finding the initial discovery phase more rewarding than finishing the final details.",
    scale: MbtiScale.JP,
    subscale: "Execution Approach",
    reverseScored: true
  }
];
