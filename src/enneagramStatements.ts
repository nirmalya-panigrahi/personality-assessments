import { EnneagramStatement, EnneagramScale } from './types';

export const ENNEAGRAM_STATEMENTS: EnneagramStatement[] = [
  {
    id: 1,
    text: "I maintain strict personal organization and process rigor to prevent errors and chaos.",
    scale: EnneagramScale.TYPE_1,
    subscale: "Process Perfectionism",
    reverseScored: false
  },
  {
    id: 2,
    text: "I feel an intense internal pressure to correct inefficiencies or mistakes in others' work.",
    scale: EnneagramScale.TYPE_1,
    subscale: "Corrective Focus",
    reverseScored: false
  },
  {
    id: 3,
    text: "I prioritize helping my peers overcome personal/work challenges over focusing solely on my own deliverables.",
    scale: EnneagramScale.TYPE_2,
    subscale: "Altruistic Support",
    reverseScored: false
  },
  {
    id: 4,
    text: "I sometimes overextend myself or say 'yes' too often to gain the appreciation and trust of my team.",
    scale: EnneagramScale.TYPE_2,
    subscale: "Approval Seeking",
    reverseScored: false
  },
  {
    id: 5,
    text: "I am willing to compromise work-life balance completely to hit ambitious performance milestones and win recognition.",
    scale: EnneagramScale.TYPE_3,
    subscale: "Performance Drive",
    reverseScored: false
  },
  {
    id: 6,
    text: "I occasionally mask my doubts or vulnerabilities to project an image of effortless success and competence.",
    scale: EnneagramScale.TYPE_3,
    subscale: "Status Presentation",
    reverseScored: false
  },
  {
    id: 7,
    text: "I feel a strong need to bring a unique, highly creative flair to my projects rather than copying standard templates.",
    scale: EnneagramScale.TYPE_4,
    subscale: "Creative Identity",
    reverseScored: false
  },
  {
    id: 8,
    text: "I feel misunderstood by colleagues who prioritize cold efficiency over personal expression, depth, and meaning.",
    scale: EnneagramScale.TYPE_4,
    subscale: "Expressive Depth",
    reverseScored: false
  },
  {
    id: 9,
    text: "I prefer to spend hours research-analyzing complex problems thoroughly before sharing or discussing them.",
    scale: EnneagramScale.TYPE_5,
    subscale: "Intellectual Autonomy",
    reverseScored: false
  },
  {
    id: 10,
    text: "I find high-energy team workshops and continuous collaborative sessions mentally exhausting and draining.",
    scale: EnneagramScale.TYPE_5,
    subscale: "Energy Conservation",
    reverseScored: false
  },
  {
    id: 11,
    text: "I constantly scan project plans for worst-case risk scenarios, hidden dangers, and potential failure points.",
    scale: EnneagramScale.TYPE_6,
    subscale: "Risk Anticipation",
    reverseScored: false
  },
  {
    id: 12,
    text: "I seek consensus from trusted leaders and alignment with official procedures before implementing high-stakes decisions.",
    scale: EnneagramScale.TYPE_6,
    subscale: "Authority Alignment",
    reverseScored: false
  },
  {
    id: 13,
    text: "I excel at kick-starting new, exciting initiatives but tend to lose interest when the details turn repetitive or operational.",
    scale: EnneagramScale.TYPE_7,
    subscale: "Novelty Seeking",
    reverseScored: false
  },
  {
    id: 14,
    text: "I purposefully keep my schedules fluid and flexible to avoid feeling locked into rigid long-term routines.",
    scale: EnneagramScale.TYPE_7,
    subscale: "Freedom Preservation",
    reverseScored: false
  },
  {
    id: 15,
    text: "I take immediate charge of ambiguous, slow-moving, or weak-led situations to drive decisive outcomes.",
    scale: EnneagramScale.TYPE_8,
    subscale: "Assertive Control",
    reverseScored: false
  },
  {
    id: 16,
    text: "I respect raw, blunt, and direct feedback far more than polite, watered-down consensus.",
    scale: EnneagramScale.TYPE_8,
    subscale: "Direct Confrontation",
    reverseScored: false
  },
  {
    id: 17,
    text: "I will readily compromise on my personal preferences and desires to maintain a harmonious, conflict-free team dynamic.",
    scale: EnneagramScale.TYPE_9,
    subscale: "Harmonizing Adaptability",
    reverseScored: false
  },
  {
    id: 18,
    text: "I tend to procrastinate or minimize hard operational issues if addressing them risks causing interpersonal tension.",
    scale: EnneagramScale.TYPE_9,
    subscale: "Avoidance Strategy",
    reverseScored: false
  }
];
