/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface OpqStatement {
  id: number;
  text: string;
  scale: 'Relationships' | 'Thinking' | 'Feelings' | 'Dynamism';
  subscale: string;
}

export interface OpqGroup {
  id: number;
  statements: OpqStatement[];
}

export const OPQ_STATEMENTS: OpqGroup[] = [
  {
    id: 1,
    statements: [
      { id: 9001, text: "I take charge of group decisions and direct others.", scale: "Relationships", subscale: "Persuasive / Influential" },
      { id: 9002, text: "I analyze complex data trends thoroughly.", scale: "Thinking", subscale: "Analytical" },
      { id: 9003, text: "I support colleagues when they face emotional challenges.", scale: "Feelings", subscale: "Caring" },
      { id: 9004, text: "I manage deadlines precisely and systematically.", scale: "Dynamism", subscale: "Structured" }
    ]
  },
  {
    id: 2,
    statements: [
      { id: 9005, text: "I easily persuade others to accept my point of view.", scale: "Relationships", subscale: "Persuasive / Influential" },
      { id: 9006, text: "I develop highly innovative concepts and theories.", scale: "Thinking", subscale: "Conceptual / Creative" },
      { id: 9007, text: "I remain extremely optimistic during difficult project setbacks.", scale: "Feelings", subscale: "Optimistic" },
      { id: 9008, text: "I strive intensely to exceed all set targets and benchmarks.", scale: "Dynamism", subscale: "Results-Oriented" }
    ]
  },
  {
    id: 3,
    statements: [
      { id: 9009, text: "I actively build a wide network of professional contacts.", scale: "Relationships", subscale: "Sociable" },
      { id: 9010, text: "I focus heavily on critical details and specifications.", scale: "Thinking", subscale: "Detail-Oriented" },
      { id: 9011, text: "I stay calm and poised under severe public pressure.", scale: "Feelings", subscale: "Resilient" },
      { id: 9012, text: "I adapt quickly when work priorities shift suddenly.", scale: "Dynamism", subscale: "Flexible" }
    ]
  },
  {
    id: 4,
    statements: [
      { id: 9013, text: "I confidently present ideas to large, critical audiences.", scale: "Relationships", subscale: "Assertive" },
      { id: 9014, text: "I enjoy researching complex, multi-layered technical issues.", scale: "Thinking", subscale: "Research-Oriented" },
      { id: 9015, text: "I am highly empathetic and sensitive to others' stress.", scale: "Feelings", subscale: "Caring" },
      { id: 9016, text: "I work systematically following a highly structured plan.", scale: "Dynamism", subscale: "Structured" }
    ]
  },
  {
    id: 5,
    statements: [
      { id: 9017, text: "I coordinate and delegate tasks effectively among team members.", scale: "Relationships", subscale: "Persuasive / Influential" },
      { id: 9018, text: "I think strategically about long-term company growth.", scale: "Thinking", subscale: "Conceptual / Creative" },
      { id: 9019, text: "I handle tough negative feedback without taking it personally.", scale: "Feelings", subscale: "Resilient" },
      { id: 9020, text: "I maintain a fast-paced work rate to complete actions.", scale: "Dynamism", subscale: "Results-Oriented" }
    ]
  },
  {
    id: 6,
    statements: [
      { id: 9021, text: "I resolve conflicts and misunderstandings between team members.", scale: "Relationships", subscale: "Caring" },
      { id: 9022, text: "I evaluate multiple options logically before deciding.", scale: "Thinking", subscale: "Analytical" },
      { id: 9023, text: "I express my emotions openly and transparently.", scale: "Feelings", subscale: "Expressive" },
      { id: 9024, text: "I pay close attention to rule compliance and compliance.", scale: "Dynamism", subscale: "Structured" }
    ]
  },
  {
    id: 7,
    statements: [
      { id: 9025, text: "I encourage quieter colleagues to share their insights.", scale: "Relationships", subscale: "Sociable" },
      { id: 9026, text: "I like to explore the theoretical backgrounds of work topics.", scale: "Thinking", subscale: "Analytical" },
      { id: 9027, text: "I easily bounce back from disappointment and failures.", scale: "Feelings", subscale: "Optimistic" },
      { id: 9028, text: "I take swift action instead of over-analyzing a plan.", scale: "Dynamism", subscale: "Results-Oriented" }
    ]
  },
  {
    id: 8,
    statements: [
      { id: 9029, text: "I speak out when I disagree with a collective group consensus.", scale: "Relationships", subscale: "Assertive" },
      { id: 9030, text: "I enjoy designing creative, out-of-the-box system designs.", scale: "Thinking", subscale: "Conceptual / Creative" },
      { id: 9031, text: "I prioritize staying cheerful even under tight deadlines.", scale: "Feelings", subscale: "Optimistic" },
      { id: 9032, text: "I strictly honor and execute schedules and timelines.", scale: "Dynamism", subscale: "Structured" }
    ]
  }
];
