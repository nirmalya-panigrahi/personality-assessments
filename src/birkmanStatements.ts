/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface BirkmanStatement {
  id: number;
  scale: 'Social Energy' | 'Activity Level' | 'Structure' | 'Authority' | 'Empathy' | 'Thought';
  dimension: string;
  contextA: string; // Usual Behavior: How I typically act in team settings
  contextB: string; // Need: What I expect from my manager and team members
}

export const BIRKMAN_STATEMENTS: BirkmanStatement[] = [
  {
    id: 10001,
    scale: "Social Energy",
    dimension: "Esteem",
    contextA: "I am typically highly outgoing, expressive, and seek contact with others in team settings.",
    contextB: "I expect my manager and team members to be friendly, welcoming, and facilitate social interactions."
  },
  {
    id: 10002,
    scale: "Activity Level",
    dimension: "Physical Pace",
    contextA: "I typically maintain a rapid, energetic pace and prefer active, hands-on tasks.",
    contextB: "I expect my manager and team members to keep things moving and respect high-intensity execution."
  },
  {
    id: 10003,
    scale: "Structure",
    dimension: "Order",
    contextA: "I typically pay great attention to detail, following precise guidelines and procedures.",
    contextB: "I expect my manager and team members to provide clear directions and avoid unexpected chaos."
  },
  {
    id: 10004,
    scale: "Authority",
    dimension: "Assertiveness",
    contextA: "I typically express my opinions strongly, take control, and direct group decisions.",
    contextB: "I expect my manager to be strong, decisive, and clearly define who is in charge of tasks."
  },
  {
    id: 10005,
    scale: "Empathy",
    dimension: "Sensitivity",
    contextA: "I typically focus heavily on human feelings, supporting others with deep compassion.",
    contextB: "I expect my team to be highly empathetic, warm, and sensitive to emotional states."
  },
  {
    id: 10006,
    scale: "Thought",
    dimension: "Reflection",
    contextA: "I typically take considerable time to reflect, analyze options, and think before acting.",
    contextB: "I expect my team members to grant me adequate processing time and avoid rushing my decisions."
  },
  {
    id: 10007,
    scale: "Social Energy",
    dimension: "Belonging",
    contextA: "I typically prefer participating in collaborative, cooperative group assemblies.",
    contextB: "I expect my team to prioritize collective cohesion over personal rivalries."
  },
  {
    id: 10008,
    scale: "Structure",
    dimension: "Flexibility",
    contextA: "I typically introduce flexible alternatives and enjoy working without rigid schedules.",
    contextB: "I expect my manager to offer high autonomy and accommodate style differences."
  },
  {
    id: 10009,
    scale: "Authority",
    dimension: "Delegation",
    contextA: "I typically collaborate as an equal partner, avoiding hierarchy and command-style plays.",
    contextB: "I expect my manager to lead by consensus and treat everyone as peer contributors."
  },
  {
    id: 10010,
    scale: "Empathy",
    dimension: "Objectivity",
    contextA: "I typically evaluate situations using dry, objective data and logical systems.",
    contextB: "I expect my team to keep discussions focused on facts and keep personal drama aside."
  }
];
