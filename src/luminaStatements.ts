import { LuminaStatement, LuminaScale } from './types';

export const LUMINA_STATEMENTS: LuminaStatement[] = [
  {
    id: 1,
    leftText: "Quietly observing team discussions before speaking up to ensure thoughtful delivery",
    rightText: "Verbally brainstorming aloud to energize team discussions and spark creative ideas",
    leftSubscale: "Reflective Observation",
    rightSubscale: "Active Expression",
    scale: LuminaScale.INTRO_EXTRA,
    context: "Sharing ideas in collaborative workspace sessions."
  },
  {
    id: 2,
    leftText: "Recharging through solitary focused analysis and individual problem-solving",
    rightText: "Seeking group interactions and peer alignment to feel energized and motivated",
    leftSubscale: "Solitary Focus",
    rightSubscale: "Social Connection",
    scale: LuminaScale.INTRO_EXTRA,
    context: "Managing personal cognitive and emotional energy levels."
  },
  {
    id: 3,
    leftText: "Relying on proven practical methods and historical records to guarantee stability",
    rightText: "Exploring conceptual frameworks and unproven radical visions to disrupt standard flow",
    leftSubscale: "Practical Realism",
    rightSubscale: "Imaginative Innovation",
    scale: LuminaScale.EARTH_PICTURE,
    context: "Solving ambiguous high-priority problems."
  },
  {
    id: 4,
    leftText: "Focusing on granular technical specifications and immediate execution details",
    rightText: "Drafting long-term strategic roadmaps and identifying abstract macro-level themes",
    leftSubscale: "Meticulous execution",
    rightSubscale: "Conceptual Strategy",
    scale: LuminaScale.EARTH_PICTURE,
    context: "Planning the next phase of development."
  },
  {
    id: 5,
    leftText: "Sticking strictly to objective performance criteria, facts, and logical outcomes",
    rightText: "Prioritizing team consensus, mutual support, and protecting interpersonal harmony",
    leftSubscale: "Logical Focus",
    rightSubscale: "Interpersonal Accord",
    scale: LuminaScale.OUTCOME_PEOPLE,
    context: "Resolving performance issues within a delivery team."
  },
  {
    id: 6,
    leftText: "Highlighting inefficiencies immediately to drive execution speed and outcomes",
    rightText: "Checking in on peer comfort and building high team-wide psychological safety",
    leftSubscale: "Task Drive",
    rightSubscale: "Peer Empathy",
    scale: LuminaScale.OUTCOME_PEOPLE,
    context: "Leading under tight project deadlines."
  },
  {
    id: 7,
    leftText: "Adhering meticulously to pre-arranged schedules, processes, and structured routines",
    rightText: "Pivoting dynamically at a moment's notice based on fluid creative impulses",
    leftSubscale: "Structured Routine",
    rightSubscale: "Spontaneous Pivot",
    scale: LuminaScale.DISCIPLINE_ADAPT,
    context: "Handling sudden adjustments in operational constraints."
  },
  {
    id: 8,
    leftText: "Creating exhaustive checklists and quality control pipelines before deployment",
    rightText: "Improvising fluid workarounds to bypass hurdles without needing formal structures",
    leftSubscale: "Process Rigor",
    rightSubscale: "Fluid Improvisation",
    scale: LuminaScale.DISCIPLINE_ADAPT,
    context: "Overcoming delivery roadblocks in production."
  }
];
