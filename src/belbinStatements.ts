import { BelbinStatement, BelbinScale } from './types';

export const BELBIN_STATEMENTS: BelbinStatement[] = [
  // SET 1
  {
    id: 1,
    text: "I generate highly original, creative solutions to complex, seemingly intractable problems.",
    scale: BelbinScale.PLANT,
    subscale: "Creative Problem Solving",
    setId: 1
  },
  {
    id: 2,
    text: "I naturally explore outside opportunities, make new connections, and bring innovative ideas back to the team.",
    scale: BelbinScale.RESOURCE_INVESTIGATOR,
    subscale: "External Networking",
    setId: 1
  },
  {
    id: 3,
    text: "I excel at clarifying group objectives, promoting decision-making, and delegating work to the right people.",
    scale: BelbinScale.COORDINATOR,
    subscale: "Team Alignment & Delegation",
    setId: 1
  },
  {
    id: 4,
    text: "I bring intense drive, challenging status quos and pushing the team to overcome obstacles under pressure.",
    scale: BelbinScale.SHAPER,
    subscale: "Pressure-Driven Focus",
    setId: 1
  },
  {
    id: 5,
    text: "I provide sober, objective, and analytical evaluation of all proposed options to avoid costly mistakes.",
    scale: BelbinScale.MONITOR_EVALUATOR,
    subscale: "Objective Assessment",
    setId: 1
  },
  {
    id: 6,
    text: "I naturally build consensus, listen closely to others, and defuse emerging interpersonal tensions.",
    scale: BelbinScale.TEAMWORKER,
    subscale: "Diplomatic Harmonizing",
    setId: 1
  },
  {
    id: 7,
    text: "I reliably organize theoretical plans into systematic schedules and turn ideas into practical, executable tasks.",
    scale: BelbinScale.IMPLEMENTER,
    subscale: "Practical Execution",
    setId: 1
  },
  {
    id: 8,
    text: "I painstakingly search out subtle errors, omissions, and details to ensure we deliver flawless work on time.",
    scale: BelbinScale.COMPLETER_FINISHER,
    subscale: "Quality Safeguard",
    setId: 1
  },

  // SET 2
  {
    id: 9,
    text: "I look at team roadblocks from entirely unconventional angles and devise imaginative pathways forward.",
    scale: BelbinScale.PLANT,
    subscale: "Innovative Ideation",
    setId: 2
  },
  {
    id: 10,
    text: "I act as our active bridge to external resources, gathering market intelligence and exciting partnerships.",
    scale: BelbinScale.RESOURCE_INVESTIGATOR,
    subscale: "Resource Acquisition",
    setId: 2
  },
  {
    id: 11,
    text: "I focus on finding and mobilizing each team member's unique strengths for optimal task distribution.",
    scale: BelbinScale.COORDINATOR,
    subscale: "Strength Maximization",
    setId: 2
  },
  {
    id: 12,
    text: "I inject vibrant, dynamic energy to prevent complacency and keep projects moving forward aggressively.",
    scale: BelbinScale.SHAPER,
    subscale: "Execution Catalyst",
    setId: 2
  },
  {
    id: 13,
    text: "I carefully weigh pros and cons of strategic avenues, keeping our plans realistically grounded in logic.",
    scale: BelbinScale.MONITOR_EVALUATOR,
    subscale: "Logical Feasibility",
    setId: 2
  },
  {
    id: 14,
    text: "I notice when a colleague is struggling and quietly offer supportive, diplomatic assistance to maintain morale.",
    scale: BelbinScale.TEAMWORKER,
    subscale: "Supportive Collaboration",
    setId: 2
  },
  {
    id: 15,
    text: "I thrive on bringing order, structure, and methodical discipline to chaotic, ill-defined work environments.",
    scale: BelbinScale.IMPLEMENTER,
    subscale: "Methodical Structuring",
    setId: 2
  },
  {
    id: 16,
    text: "I am driven by high standards to double-check final deliverables, refusing to tolerate sloppy execution.",
    scale: BelbinScale.COMPLETER_FINISHER,
    subscale: "Precision Assurance",
    setId: 2
  },

  // SET 3
  {
    id: 17,
    text: "I prefer brainstorming and sketching conceptual breakthroughs rather than refining routine operations.",
    scale: BelbinScale.PLANT,
    subscale: "Conceptual Vision",
    setId: 3
  },
  {
    id: 18,
    text: "I naturally find and negotiate resources, materials, or support from other departments or stakeholders.",
    scale: BelbinScale.RESOURCE_INVESTIGATOR,
    subscale: "Resource Negotiation",
    setId: 3
  },
  {
    id: 19,
    text: "I facilitate collaborative alignment, steering the group toward consensus while keeping our final goal in sight.",
    scale: BelbinScale.COORDINATOR,
    subscale: "Consensus Facilitation",
    setId: 3
  },
  {
    id: 20,
    text: "I challenge slow progress directly, acting as a catalyst for rapid execution and decisive results.",
    scale: BelbinScale.SHAPER,
    subscale: "Action Orientation",
    setId: 3
  },
  {
    id: 21,
    text: "I remain emotionally detached, dispassionately judging the feasibility of ambitious or risky ideas.",
    scale: BelbinScale.MONITOR_EVALUATOR,
    subscale: "Impartial Judgment",
    setId: 3
  },
  {
    id: 22,
    text: "I work hard to foster a highly cohesive, friendly, and supportive environment where everyone feels heard.",
    scale: BelbinScale.TEAMWORKER,
    subscale: "Cohesive Culture",
    setId: 3
  },
  {
    id: 23,
    text: "I naturally translate abstract visions into step-by-step checklists, flowcharts, and operational procedures.",
    scale: BelbinScale.IMPLEMENTER,
    subscale: "Operational Translation",
    setId: 3
  },
  {
    id: 24,
    text: "I feel a strong sense of responsibility for spotting tiny gaps, typos, or oversights that others might miss.",
    scale: BelbinScale.COMPLETER_FINISHER,
    subscale: "Detailed Oversight",
    setId: 3
  }
];
