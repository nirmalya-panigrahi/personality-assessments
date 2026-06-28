/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HpiScale, HdsScale, MvpiScale, NeopiScale, HexacoScale, SavilleScale, Pf16Scale, CpiScale, HoganScale, AllScale, HpiStatement, UserResponse, ScaleResult, PerformanceMetrics, FullAssessmentReport, OpqScale, BirkmanScale, Facet5Scale, LuminaScale, EnneagramScale, BelbinScale, MbtiScale } from '../types';
import { HPI_STATEMENTS } from '../statements';
import { HDS_STATEMENTS } from '../hdsStatements';
import { MVPI_STATEMENTS } from '../mvpiStatements';
import { NEO_STATEMENTS } from '../neoStatements';
import { HEXACO_STATEMENTS } from '../hexacoStatements';
import { SAVILLE_STATEMENTS } from '../savilleStatements';
import { PF16_STATEMENTS } from '../pf16Statements';
import { CPI_STATEMENTS } from '../cpiStatements';
import { OPQ_STATEMENTS } from '../opqStatements';
import { BIRKMAN_STATEMENTS } from '../birkmanStatements';
import { FACET5_STATEMENTS } from '../facet5Statements';
import { LUMINA_STATEMENTS } from '../luminaStatements';
import { ENNEAGRAM_STATEMENTS } from '../enneagramStatements';
import { BELBIN_STATEMENTS } from '../belbinStatements';
import { MBTI_STATEMENTS } from '../mbtiStatements';

// Narrative mapping for HPI scales based on low/moderate/high thresholds
const HPI_SCALE_PROFILES: Record<HpiScale, {
  low: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  moderate: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  high: { desc: string; strengths: string[]; challenges: string[]; impact: string };
}> = {
  [HpiScale.ADJUSTMENT]: {
    low: {
      desc: "Prone to stress and self-criticism. Highly sensitive to environmental pressures, receptive to critical feedback, and possesses a strong urgency for improvement.",
      strengths: ["Highly responsive to performance issues", "Realistic about flaws", "Cares deeply about project outcomes"],
      challenges: ["Easily overwhelmed by setbacks", "May appear nervous or defensive", "Takes criticism personally"],
      impact: "May require reassurance in high-pressure roles, but excels in environments needing extreme vigilance and perfectionism."
    },
    moderate: {
      desc: "Balanced emotional resilience. Able to handle standard business stress, receptive to feedback, and maintains composure in typical circumstances.",
      strengths: ["Steady under pressure", "Approachable and empathetic", "Maintains perspective"],
      challenges: ["May waver in severe crises", "Can absorb others' anxieties", "Balances self-reflection with confidence"],
      impact: "Well-suited for general business operations and standard management roles."
    },
    high: {
      desc: "Extremely calm, self-confident, and stress-resistant. Rare displays of anxiety or self-doubt. Can sometimes be perceived as bulletproof or indifferent to negative feedback.",
      strengths: ["Flawless composure under crisis", "Radiates confidence", "Resilient against severe setbacks"],
      challenges: ["Can be blind to operational flaws", "May disregard critical feedback", "Might seem distant or unempathetic"],
      impact: "Exceptional for high-intensity crisis management, executive command, and high-rejection sales positions."
    }
  },
  [HpiScale.AMBITION]: {
    low: {
      desc: "Content with supportive or specialist roles. Prefers collaboration over competition and is comfortable letting others drive strategy.",
      strengths: ["Excellent team player", "No political agenda", "Reliable execution without friction"],
      challenges: ["Reluctant to take charge", "May lack initiative", "Can settle for status quo"],
      impact: "Thrives in collaborative, specialized, or technical contributor roles. Less suited for top-line revenue ownership."
    },
    moderate: {
      desc: "Moderately motivated by achievement. Willing to lead when necessary, seeks professional growth, but values work-life balance and team harmony.",
      strengths: ["Pragmatic goal setter", "Collaborative leader", "Balanced career drive"],
      challenges: ["May not push through extreme competitive situations", "Reluctant to self-promote"],
      impact: "Effective for team management, product delivery, and general operational oversight."
    },
    high: {
      desc: "Intensely competitive, status-conscious, and leadership-oriented. Driven to rise to the top of the organization and take charge of high-impact agendas.",
      strengths: ["Strong initiative and drive", "Fearless in taking charge", "Focuses on commercial performance"],
      challenges: ["Can compete with team members", "May overcommit or dominate", "Impatient with slower peers"],
      impact: "Superb for business development, startup management, turnaround execution, and executive escalation paths."
    }
  },
  [HpiScale.SOCIABILITY]: {
    low: {
      desc: "Quiet, reserved, and highly focused. Prefers solitary work or small meetings, and communicates deliberately rather than spontaneously.",
      strengths: ["High focus on quiet analysis", "Listens more than talks", "Maintains strong professional focus"],
      challenges: ["Can seem unapproachable", "May miss casual networking opportunities", "Reluctant to self-disclose"],
      impact: "Exceptional for technical research, programming, and focus-intensive tasks. Needs support in outward networking."
    },
    moderate: {
      desc: "Socially adaptable. Enjoys collaboration but values focused alone-time. Comfortable presenting but doesn't seek the limelight.",
      strengths: ["Selective, meaningful networker", "Good conversationalist", "Balanced work boundaries"],
      challenges: ["Can switch off in overly noisy environments", "May hesitate in giant networks"],
      impact: "Ideal for cross-functional product management, technical sales, and standard client relations."
    },
    high: {
      desc: "Gregarious, energetic, and expressive. Loves being the center of attention, speaks spontaneously, and builds a massive professional network easily.",
      strengths: ["Enthusiastic and expressive", "Master networker", "Excellent brand ambassador"],
      challenges: ["Easily distracted by socializing", "May dominate verbal spaces", "Can struggle to work in isolation"],
      impact: "Outstanding for enterprise sales, media relations, event management, recruiting, and inspirational leadership."
    }
  },
  [HpiScale.INTERPERSONAL_SENSITIVITY]: {
    low: {
      desc: "Direct, results-oriented, and uncompromising. Prioritizes blunt truths and commercial metrics over keeping everyone happy.",
      strengths: ["Fearless in delivering critical truths", "Unsentimental decision-maker", "Focuses strictly on standards"],
      challenges: ["Can be perceived as abrasive or cold", "May damage team morale", "Reluctant to compromise"],
      impact: "Highly effective for restructuring, strict auditing, hard negotiations, or direct operational troubleshooting."
    },
    moderate: {
      desc: "Tactful yet practical. Diplomatic in communication but capable of holding individuals accountable when performance slips.",
      strengths: ["Balanced diplomacy", "Maintains standard team relationships", "Respectful feedback style"],
      challenges: ["May delay tough conversations occasionally to preserve harmony"],
      impact: "Strongly suited for direct managers, HR professionals, and scrum masters."
    },
    high: {
      desc: "Extremely warm, empathetic, and nurturing. Goes out of the way to ensure harmony, inclusion, and diplomatic consensus at all costs.",
      strengths: ["Deeply empathetic mentor", "Creates high psychological safety", "Exceptional mediator"],
      challenges: ["Avoids all necessary conflict", "Struggles to hold people accountable", "Can compromise standards for comfort"],
      impact: "Excellent for customer success, talent counseling, mental health advocacy, and community-driven initiatives."
    }
  },
  [HpiScale.PRUDENCE]: {
    low: {
      desc: "Highly flexible, spontaneous, and comfortable with ambiguity. Prefers general concepts, resists micro-management, and is willing to bypass rules to execute rapidly.",
      strengths: ["Thrives in chaotic startups", "Comfortable with rapid pivots", "Highly innovative approach"],
      challenges: ["Prone to administrative errors", "May ignore policies or deadlines", "Dislikes structured reporting"],
      impact: "Perfect for early-stage startup environments, creative directors, and rapid prototyping teams."
    },
    moderate: {
      desc: "Organized but adaptable. Follows essential procedures but maintains the common sense to pivot when instructions fail.",
      strengths: ["Reliable workflow habits", "Sensibly compliant", "Balances structure and speed"],
      challenges: ["May occasionally rush administrative chores"],
      impact: "Highly suited for product management, software engineering, and general operational leads."
    },
    high: {
      desc: "Meticulous, detail-oriented, and highly compliant. Values absolute predictability, strict standards, and unwavering adherence to established guidelines.",
      strengths: ["Flawless detail capture", "Uncompromising safety & compliance", "Extremely reliable and organized"],
      challenges: ["Can get bogged down in minutiae", "Inflexible to sudden changes", "Requires clear guidelines before acting"],
      impact: "Paramount for finance auditing, software QA, aerospace/medical engineering, and regulatory legal positions."
    }
  },
  [HpiScale.INQUISITIVE]: {
    low: {
      desc: "Pragmatic, practical, and hands-on. Focuses entirely on immediate, concrete tasks rather than high-level visionary concepts or speculative strategies.",
      strengths: ["Superb tactical execution", "Grounded in reality", "Improves existing processes instead of rebuilding"],
      challenges: ["May miss long-term strategic shifts", "Reluctant to experiment with novel systems"],
      impact: "Highly effective for local franchises, immediate sales delivery, and high-volume physical execution."
    },
    moderate: {
      desc: "Inquisitive enough to innovate when needed, but maintains a solid anchor in daily practical operations.",
      strengths: ["Pragmatic problem solver", "Open to new ideas", "Applies innovation to real-world issues"],
      challenges: ["May occasionally prioritize short-term fixes over vision"],
      impact: "Suitable for engineering leads, product marketing, and technical consultancy."
    },
    high: {
      desc: "Highly imaginative, strategic, and intellectually curious. Loves abstract theory, long-range planning, and restructuring entire paradigms.",
      strengths: ["Visionary strategic planning", "Prolific idea generator", "Sees broad connections and trends"],
      challenges: ["Can become bored with routine delivery", "May lose sight of practical constraints", "Prefers planning to execution"],
      impact: "Superb for Chief Strategy Officers, venture capitalists, creative designers, and R&D lead roles."
    }
  },
  [HpiScale.LEARNING_APPROACH]: {
    low: {
      desc: "Values hands-on, experiential learning. Skeptical of academic credentials or abstract classroom courses, preferring practical on-the-job training.",
      strengths: ["Learns rapidly by doing", "Highly pragmatic skillset", "No credential bias"],
      challenges: ["May let technical skills become outdated", "Reluctant to read deep technical literature"],
      impact: "Strong for direct trades, relationship management, and tactile sales positions."
    },
    moderate: {
      desc: "Recognizes the value of both training and experience. Keeps essential skills updated without over-focusing on academic pursuits.",
      strengths: ["Maintains key industrial standards", "Applies learning quickly", "Continuous professional growth"],
      challenges: ["May only learn new skills when directly required by work"],
      impact: "Good fit for professional consulting, project management, and software development."
    },
    high: {
      desc: "Deeply committed to continuous education, research, and documentation. Valuing books, whitepapers, certifications, and advanced mathematical or data modeling.",
      strengths: ["Maintains absolute cutting-edge knowledge", "Incredible reference point for research", "Produces flawless technical documentation"],
      challenges: ["Can over-research before acting", "May value credentials over raw output", "Can seem overly academic"],
      impact: "Exceptional for academic research, high-complexity systems architecture, technical copywriting, and specialized knowledge roles."
    }
  }
};

// Narrative mapping for HDS scales (derailers)
const HDS_SCALE_PROFILES: Record<HdsScale, {
  low: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  moderate: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  high: { desc: string; strengths: string[]; challenges: string[]; impact: string };
}> = {
  [HdsScale.EXCITABLE]: {
    low: {
      desc: "Extremely calm and steady. However, under high stress, can be seen as lacking passion, urgency, or critical feedback reactivity.",
      strengths: ["Highly stable under crisis", "Rarely shows emotional outbursts", "Never quits prematurely"],
      challenges: ["May appear uninspired", "Might underestimate problems", "Lacks sense of urgency"],
      impact: "Brings steady reliability, but might not drive rapid course-correction when needed."
    },
    moderate: {
      desc: "Balanced emotional engagement. Shows appropriate passion and drive, but maintains control under typical delivery pressures.",
      strengths: ["Expresses constructive concern", "Passionate about results", "Maintains composure"],
      challenges: ["May occasionally show irritation during long blockades"],
      impact: "Ideal for operational management where both urgency and control are vital."
    },
    high: {
      desc: "Easily frustrated, moody, and volatile under stress. Tends to overreact to setback blocks, rapidly losing enthusiasm and quitting projects prematurely.",
      strengths: ["Energetic early starter", "High urgency for standards", "Pushes for rapid answers"],
      challenges: ["Moody or easily disappointed", "Prone to walking away when blocked", "Volatile communication"],
      impact: "High risk of team burnout. Needs structured stress-mitigation coaching."
    }
  },
  [HdsScale.SKEPTICAL]: {
    low: {
      desc: "Highly trusting and optimistic. However, can be overly naive, easily misled, or slow to recognize competitive politics.",
      strengths: ["Deeply trusting and cooperative", "Always expects the best from others", "Maintains absolute goodwill"],
      challenges: ["Can be politically naive", "Slow to spot hidden agendas", "Vulnerable to manipulation"],
      impact: "Creates wonderful harmony, but is ill-suited for heavy political negotiations or competitive threat detection."
    },
    moderate: {
      desc: "Sensibly cautious. Combines standard trust with a healthy degree of analytical questioning.",
      strengths: ["Objective observer", "Builds realistic alliances", "Checks motives sensibly"],
      challenges: ["May hesitate slightly in highly political arenas"],
      impact: "Well-suited for corporate governance, client management, and procurement."
    },
    high: {
      desc: "Deeply suspicious, cynical, and sensitive to criticism. Under stress, expects betrayal, holds grudges, and believes other teams operate purely out of self-interest.",
      strengths: ["Outstanding threat-detection skills", "Extremely vigilant", "Impossible to deceive"],
      challenges: ["Highly suspicious of motives", "Holds long-lasting grudges", "Extremely defensive to feedback"],
      impact: "Creates communication silos. Can damage cross-departmental collaboration."
    }
  },
  [HdsScale.CAUTIOUS]: {
    low: {
      desc: "Bold and experimental. Resilient to criticism, but prone to taking reckless uncalculated risks and ignoring warning metrics.",
      strengths: ["Fearless adventurer", "Initiates change easily", "Completely unbothered by failure"],
      challenges: ["Takes uncalculated risks", "Ignores safety parameters", "Acts on premature conclusions"],
      impact: "Excellent for early-stage exploratory roles, but requires a strong compliance partner."
    },
    moderate: {
      desc: "Prudently analytical. Balances exploratory risks with robust risk-mitigation data.",
      strengths: ["Balanced decision-maker", "Calculates outcomes", "Takes sensible initiatives"],
      challenges: ["May slow down slightly during high-complexity pivots"],
      impact: "A safe pair of hands for product management and operational leadership."
    },
    high: {
      desc: "Overly risk-averse, fearful of failure, and slow to make decisions under stress. Tends to choke or delay until absolute data is gathered, avoiding spotlight roles.",
      strengths: ["Exceptional risk-mitigation", "Ensures pristine compliance", "Meticulous safety check"],
      challenges: ["Extremely slow to act under pressure", "Terrified of making mistakes", "Reluctant to take charge"],
      impact: "Can lead to analysis paralysis. Impedes execution speed in dynamic market sectors."
    }
  },
  [HdsScale.RESERVED]: {
    low: {
      desc: "Highly warm, approachable, and social. However, can get easily distracted by others' emotional problems or personal details, slowing down technical delivery.",
      strengths: ["Deeply approachable and warm", "Outstanding team mentor", "Builds deep personal bonds"],
      challenges: ["Can get bogged down in drama", "Struggles with solitary tasks", "May lack tough boundaries"],
      impact: "Superb for community coordination, but can struggle in highly independent roles."
    },
    moderate: {
      desc: "Professionally approachable. Maintains clean, collaborative workplace relationships while respecting personal boundaries.",
      strengths: ["Empathetic listener", "Maintains professional distance", "Good group collaborator"],
      challenges: ["May occasionally step back during intense emotional conflicts"],
      impact: "Strong fit for middle management and standard consulting."
    },
    high: {
      desc: "Aloof, detached, and uncommunicative under pressure. Withdraws entirely into isolation when stressed, ignoring team sentiment and displaying cold indifference.",
      strengths: ["Impenetrable emotional armor", "Excels in isolated focus-work", "Completely independent of social validation"],
      challenges: ["Perceived as cold or unapproachable", "Fails to communicate key updates", "Insensitive to team struggles"],
      impact: "Can decimate team cohesion. Excels in technical research but struggles in direct human leadership."
    }
  },
  [HdsScale.LEISURELY]: {
    low: {
      desc: "Bluntly direct, honest, and easy to read. However, can lack basic corporate diplomacy, saying exactly what they think without verbal filtering.",
      strengths: ["Transparent and honest", "No hidden agendas", "Expresses disagreement immediately"],
      challenges: ["Can be undiplomatic", "Blunt delivery style", "Lacks political filter"],
      impact: "Provides raw, authentic feedback, but might upset formal enterprise clients."
    },
    moderate: {
      desc: "Cooperative and diplomatic. Expresses opinions with appropriate professional tact.",
      strengths: ["Highly cooperative partner", "Constructive feedback loop", "Maintains cordiality"],
      challenges: ["May soften disagreements slightly to maintain harmony"],
      impact: "Excellent for enterprise project coordination and client success."
    },
    high: {
      desc: "Passive-aggressive, stubbornly resistant to feedback, and privately resentful. Appears compliant on the surface but delays or subverts requests they disagree with.",
      strengths: ["Defends specialized quality", "Hard to push into poor choices", "Quietly persistent"],
      challenges: ["Privately stubborn", "Passive-aggressive resistance", "Highly resistant to being rushed"],
      impact: "Creates silent bottlenecks. Hard to manage because opposition is masked by superficial compliance."
    }
  },
  [HdsScale.BOLD]: {
    low: {
      desc: "Exceptionally humble, realistic, and cooperative. However, can lack the self-promotion or assertive confidence required for senior corporate command.",
      strengths: ["Deeply humble and cooperative", "Accurately assesses limitations", "No arrogance or ego issues"],
      challenges: ["Reluctant to self-promote", "May lack executive presence", "Hesitates to claim authority"],
      impact: "Highly beloved team player, but might get overlooked for rapid executive tracks."
    },
    moderate: {
      desc: "Appropriately confident. Possesses strong, healthy ambition while remaining highly receptive to team consensus.",
      strengths: ["Assertive yet fair", "Balanced ambition", "Listens to team feedback"],
      challenges: ["May step back slightly when dealing with extreme egotists"],
      impact: "A balanced leader who commands respect without inducing fear."
    },
    high: {
      desc: "Arrogant, overconfident, and defensive. Feels entitled to rapid advancement, dominates discussions, and refuses to admit mistakes or apologize under pressure.",
      strengths: ["Formidable executive presence", "Unshakable self-confidence", "Fearless strategic command"],
      challenges: ["Extremely defensive when challenged", "Incapable of admitting errors", "Perceived as arrogant or entitled"],
      impact: "Can alienate subordinates and ignore fatal warning signs due to supreme overconfidence."
    }
  },
  [HdsScale.MISCHIEVOUS]: {
    low: {
      desc: "Highly compliant, structured, and predictable. However, can lack creative playfulness, entrepreneurship, or willingness to pivot organically.",
      strengths: ["Extremely reliable and compliant", "Follows guidelines perfectly", "Predictable operating risk"],
      challenges: ["Dislikes sudden changes", "Lacks entrepreneurial spark", "Uncomfortable bending rules"],
      impact: "Guarantees procedural compliance, but unlikely to discover disruptive market paths."
    },
    moderate: {
      desc: "Calculated explorer. Willing to push boundaries moderately if supported by strong strategic justifications.",
      strengths: ["Adaptable and organic", "Tolerates minor ambiguity", "Sensibly entrepreneurial"],
      challenges: ["May hesitate slightly in highly speculative startups"],
      impact: "Great for innovative product roles in medium-sized enterprises."
    },
    high: {
      desc: "Boundary-testing, impulsive, and risk-seeking. Gets bored rapidly with routine execution, testing corporate rules, and acting on raw impulse to chase excitement.",
      strengths: ["Brilliant growth-hacker", "High energy under chaos", "Captivating charm and persuasion"],
      challenges: ["Ignores standard protocols entirely", "Tests authority constantly", "Acts on impulsive whims"],
      impact: "High commercial risk. Can expose the company to regulatory or operational crises."
    }
  },
  [HdsScale.COLORFUL]: {
    low: {
      desc: "Modest, understated, and quiet. However, can be seen as boring, uninspiring, or difficult to notice in giant corporate settings.",
      strengths: ["Extremely quiet and focused", "Lets results speak for themselves", "Low-maintenance contributor"],
      challenges: ["Fails to inspire teams", "Goes unnoticed in crowds", "Sparsely communicates successes"],
      impact: "Delivers deep focus, but lacks the theater required for high-stakes brand advocacy."
    },
    moderate: {
      desc: "Engaging and communicative. Presents with appropriate energy and builds crisp professional engagement.",
      strengths: ["Enthusiastic presenter", "Good group facilitator", "Communicates achievements cleanly"],
      challenges: ["May tire during long days of forced performance"],
      impact: "Great fit for marketing leads, key account managers, and business presenters."
    },
    high: {
      desc: "Dramatic, attention-seeking, and easily distracted. Under stress, prioritizes personal stage presence and dramatic narratives over concrete, structured delivery.",
      strengths: ["Master of corporate storytelling", "Highly magnetic presenter", "Energizes large audiences"],
      challenges: ["Easily distracted by spotlight", "Exaggerates achievements", "Struggles to listen to others"],
      impact: "Excellent for sales pitching or media roles, but can disrupt daily operational discipline."
    }
  },
  [HdsScale.IMAGINATIVE]: {
    low: {
      desc: "Highly practical, sensible, and focused on execution. However, can lack long-term strategic vision or the ability to find creative workarounds.",
      strengths: ["Impeccable tactical execution", "Grounded, sensible problem-solver", "Improves existing setups directly"],
      challenges: ["Struggles with abstract theory", "Reluctant to rebuild structures", "May miss strategic disruptions"],
      impact: "Outstanding for stable franchise operations, but struggles in rapid R&D labs."
    },
    moderate: {
      desc: "Pragmatically innovative. Designs creative ideas but ensures they are strictly grounded in operational feasibility.",
      strengths: ["Realistic innovator", "Balances concept and delivery", "Solves problems creatively"],
      challenges: ["May scale down concepts occasionally due to immediate cost concerns"],
      impact: "Well-suited for solutions engineering and strategic consulting."
    },
    high: {
      desc: "Eccentric, overcomplicating, and highly unconventional. Under stress, generates weird, ungrounded ideas and overcomplicates simple problems with unnecessary logic.",
      strengths: ["Profoundly original thinker", "Unbounded creativity", "Sees connections others miss"],
      challenges: ["Proposes highly impractical models", "Overcomplicates basic operational steps", "Perceived as eccentric or odd"],
      impact: "Can cause severe confusion in delivery teams. Needs to be paired with highly practical executioners."
    }
  },
  [HdsScale.DILIGENT]: {
    low: {
      desc: "Highly relaxed, flexible, and comfortable with chaos. However, can be messy, disorganized, and prone to overlooking critical errors.",
      strengths: ["Highly adaptable to chaos", "Delegates authority easily", "Extremely low-stress approach"],
      challenges: ["Prone to minor typos or detail misses", "Disorganized workspace", "Resists strict documentation"],
      impact: "Thrives in wild, fast-paced environments, but requires a structured backstop."
    },
    moderate: {
      desc: "Neat and organized. Establishes healthy quality standards without suffocating team autonomy.",
      strengths: ["Reliable detail checker", "Maintains organized schedules", "Balanced delegation style"],
      challenges: ["May rush administrative reporting under heavy deadlines"],
      impact: "Ideal for typical engineering leads, product delivery managers, and operational directors."
    },
    high: {
      desc: "Perfectionistic, micro-managing, and demanding. Incapable of delegating high-stakes tasks, pickily criticizing minor flaws, and choking team velocity.",
      strengths: ["Prisitine QA and detailing", "Uncompromising quality control", "Flawless document audits"],
      challenges: ["Stifles subordinate autonomy", "Micro-manages daily workflows", "Chokes delivery speed"],
      impact: "High risk of bottlenecking operations. Demoralizes staff through constant picky critiques."
    }
  },
  [HdsScale.DUTIFUL]: {
    low: {
      desc: "Extremely independent and self-directed. However, can be seen as rebellious, difficult to manage, or non-compliant with corporate culture.",
      strengths: ["Highly autonomous operator", "Fearless in challenging authority", "Independent self-starter"],
      challenges: ["Resists corporate rules", "Difficult to align or manage", "Low organizational loyalty"],
      impact: "Great for independent business units, but hard to coordinate in cohesive corporate grids."
    },
    moderate: {
      desc: "Respectfully autonomous. Follows essential guidelines while retaining the confidence to make independent decisions.",
      strengths: ["Loyal yet independent", "Supports corporate policy", "Makes sound independent choices"],
      challenges: ["May hesitate slightly when rules are highly ambiguous"],
      impact: "Well-suited for regional business managers and operational directors."
    },
    high: {
      desc: "Overly compliant, eager to please superiors, and lacking individual autonomy. loyal to a fault, conforming immediately to rules and refusing to take a stand.",
      strengths: ["Absolute loyalty to leadership", "Meticulous policy compliance", "Highly agreeable team partner"],
      challenges: ["Lacks strategic autonomy", "Refuses to challenge bad decisions", "Extremely eager to please superiors"],
      impact: "Will execute bad executive orders without raising alarms. Chokes creative disruption."
    }
  }
};

// Map consistent check items to verify Decision Coherence for HPI
const HPI_COHERENCE_PAIRS = [
  { id1: 1, id2: 11, samePolarity: false },  // Adj: worry vs dwell
  { id1: 5, id2: 28, samePolarity: false },  // Adj: clear under stress vs restless on edge
  { id1: 31, id2: 32, samePolarity: false }, // Amb: lead team vs let others lead
  { id1: 33, id2: 34, samePolarity: false }, // Amb: competitive vs winning not key
  { id1: 61, id2: 62, samePolarity: false }, // Soc: meet people vs large group draining
  { id1: 67, id2: 68, samePolarity: false }, // Soc: center of attention vs behind the scenes
  { id1: 93, id2: 94, samePolarity: false }, // IPS: tactful vs blunt direct
  { id1: 95, id2: 96, samePolarity: false }, // IPS: care about well-being vs little interest
  { id1: 121, id2: 142, samePolarity: false }, // Pru: double check vs spreadsheets tedious
  { id1: 123, id2: 124, samePolarity: false }, // Pru: obey rules vs break rules
  { id1: 151, id2: 152, samePolarity: false }, // Inq: brainstorm vs tried-and-tested
  { id1: 153, id2: 154, samePolarity: false }, // Inq: abstract theory vs little interest in theory
  { id1: 176, id2: 177, samePolarity: false }, // Learn: read professional journals vs rarely read
  { id1: 180, id2: 181, samePolarity: false }, // Learn: solve math equations vs avoid complex math
];

// Narrative mapping for MVPI scales (motives and values)
const MVPI_SCALE_PROFILES: Record<MvpiScale, {
  low: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  moderate: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  high: { desc: string; strengths: string[]; challenges: string[]; impact: string };
}> = {
  [MvpiScale.AESTHETIC]: {
    low: {
      desc: "Focuses heavily on functionality and practicality rather than design or aesthetic qualities.",
      strengths: ["Practical and utility-minded", "Avoids superficial style costs", "Grounded in standard execution"],
      challenges: ["May ignore presentation quality", "Disregards brand look-and-feel"],
      impact: "Excellent for dry, technical compliance environments."
    },
    moderate: {
      desc: "Appreciates visual styling and self-expression but keeps them balanced with practical considerations.",
      strengths: ["Balanced design awareness", "Pragmatic styling choices"],
      challenges: ["May compromise design occasionally to hit deadlines"],
      impact: "Well-suited for standard business and product development roles."
    },
    high: {
      desc: "Placing massive value on artistic expression, branding, style, and beautiful office designs.",
      strengths: ["Superb creative vision", "Elevates organizational design standards", "Passionate about artistic expression"],
      challenges: ["Can over-index on aesthetics over utility", "Impatient with uninspired styles"],
      impact: "Paramount for product design, marketing, and brand identity leadership."
    }
  },
  [MvpiScale.AFFILIATION]: {
    low: {
      desc: "Prefers solitary tasks and quiet execution over constant networking or company socializing.",
      strengths: ["Strong independent focus", "Produces high-quality solo work", "Not distracted by office socializing"],
      challenges: ["Can seem aloof or hard to reach", "Reluctant to network widely"],
      impact: "Perfect for deep focus specialist roles with low interaction needs."
    },
    moderate: {
      desc: "Enjoys team collaboration but values independent work time and clear personal boundaries.",
      strengths: ["Healthy boundary management", "Collaborative yet independent"],
      challenges: ["May avoid non-essential social events"],
      impact: "Ideal for typical consulting and technical project leadership."
    },
    high: {
      desc: "Highly social and motivated by continuous group teamwork, social networking, and public events.",
      strengths: ["Outstanding relationship builder", "Creates cohesive social networks", "Exceptional brand advocate"],
      challenges: ["May get easily distracted", "Struggles with solitary assignments"],
      impact: "Outstanding for enterprise sales, public relations, and company culture leadership."
    }
  },
  [MvpiScale.ALTRUISTIC]: {
    low: {
      desc: "Values individual responsibility, self-reliance, and direct performance over charity or support campaigns.",
      strengths: ["Promotes personal accountability", "Highly results-driven", "Unsentimental decision making"],
      challenges: ["Can seem cold or unsupportive", "Skeptical of social programs"],
      impact: "Suited for turnaround environments requiring blunt commercial priorities."
    },
    moderate: {
      desc: "Values team support and client well-being while keeping business viability and accountability intact.",
      strengths: ["Empathetic yet practical", "Maintains standard client support"],
      challenges: ["May hesitate to push hard in highly sensitive situations"],
      impact: "Great for cross-functional managers and typical client coordinators."
    },
    high: {
      desc: "Intensely motivated to help others, serve the community, and drive a supportive workspace culture.",
      strengths: ["Creates high psychological safety", "Deeply supportive mentor", "Champion for employee welfare"],
      challenges: ["Struggles with strict accountability", "Can sacrifice business efficiency for team comfort"],
      impact: "Exceptional for customer success, human resources, and nonprofit leadership."
    }
  },
  [MvpiScale.COMMERCE]: {
    low: {
      desc: "Motivated by professional interest or service rather than budget margins, bonuses, or financial trends.",
      strengths: ["Driven by intrinsic quality", "Maintains high ethical standards", "Not overly focused on commissions"],
      challenges: ["May neglect commercial indicators", "Averse to sales discussions"],
      impact: "Perfect for pure research, academic, and non-commercial development units."
    },
    moderate: {
      desc: "Values financial health and standard performance bonuses but keeps other values in play.",
      strengths: ["Responsible budget manager", "Maintains reasonable cost controls"],
      challenges: ["May not push for maximum financial aggression"],
      impact: "Suitable for general operational management and product management."
    },
    high: {
      desc: "Intensely driven by financial performance, budgets, investments, and clear bottom-line metrics.",
      strengths: ["Highly profit-oriented", "Fierce focus on bottom-line margins", "Superb negotiation drive"],
      challenges: ["May compromise non-financial goals", "Over-focuses on short-term profits"],
      impact: "Exceptional for sales leadership, financial auditing, and commercial business units."
    }
  },
  [MvpiScale.HEDONISM]: {
    low: {
      desc: "Thrives in formal, serious, and highly disciplined corporate environments with strict etiquette.",
      strengths: ["Absolute professional posture", "High focus and seriousness", "Respects formal hierarchies"],
      challenges: ["Can seem rigid or unapproachable", "May dislike fun or casual routines"],
      impact: "Excellent for high-security, traditional banking, or legal environments."
    },
    moderate: {
      desc: "Values standard professional etiquette but enjoys casual humor and a friendly, relaxed workplace.",
      strengths: ["Balanced professional conduct", "Easygoing yet respectful"],
      challenges: ["May find extreme corporate humor or forced play distracting"],
      impact: "Well-suited for general corporate environments."
    },
    high: {
      desc: "Motivated by fun, playfulness, excitement, casual dress, and highly entertaining workspaces.",
      strengths: ["Brings outstanding humor & joy", "Generates high creative energy", "Thrives in relaxed startups"],
      challenges: ["Dislikes rigid rules or dull procedures", "May overlook necessary protocols"],
      impact: "Excellent for early-stage startups and high-energy creative environments."
    }
  },
  [MvpiScale.POWER]: {
    low: {
      desc: "Content to work behind the scenes as an independent contributor; avoids competitive climbing.",
      strengths: ["Excellent specialist coworker", "No personal political agenda", "Reliable and cooperative"],
      challenges: ["Reluctant to take charge", "May let others dominate decisions"],
      impact: "Best for quiet analytical contributors and independent specialists."
    },
    moderate: {
      desc: "Willing to lead projects and accept accountability but respects peer consensus and harmony.",
      strengths: ["Pragmatic coordinator", "Assertive when directly required"],
      challenges: ["May hesitate to engage in extreme corporate politics"],
      impact: "Strong fit for team managers and project delivery leads."
    },
    high: {
      desc: "Intensely driven by competition, leadership authority, influence, and corporate decision-making power.",
      strengths: ["Highly ambitious coordinator", "Fearless under heavy competition", "Pushes projects forcefully"],
      challenges: ["Can compete with colleagues", "May dominate team decisions"],
      impact: "Superb for VP roles, business development command, and startup founding."
    }
  },
  [MvpiScale.RECOGNITION]: {
    low: {
      desc: "Completely content working quietly behind the scenes without needing public awards or applause.",
      strengths: ["Extremely low-maintenance contributor", "Let's result speak for itself", "No ego issues"],
      challenges: ["May get overlooked for advancement", "Sparsely promotes team wins"],
      impact: "Great for deep R&D labs and critical technical development roles."
    },
    moderate: {
      desc: "Appreciates quiet appreciation and career growth but does not require continuous public spotlight.",
      strengths: ["Steady personal pride", "Balanced professional presentation"],
      challenges: ["May hesitate to lead high-profile public branding sessions"],
      impact: "Suitable for general operational delivery and management."
    },
    high: {
      desc: "Extremely motivated by public appreciation, titles, certificates, and prominent executive visibility.",
      strengths: ["High-impact public presenter", "Outstanding brand ambassador", "Energizes major milestones"],
      challenges: ["Demotivated by quiet background tasks", "Needs continuous reassurance"],
      impact: "Excellent for sales pitching, media representations, and high-visibility corporate roles."
    }
  },
  [MvpiScale.SCIENCE]: {
    low: {
      desc: "Relies primarily on gut intuition, emotional intelligence, and human relationships to decide.",
      strengths: ["High emotional intelligence", "Decides quickly on instinct", "Empathetic problem-solver"],
      challenges: ["May ignore hard empirical metrics", "Averse to detailed stats"],
      impact: "Ideal for qualitative fields, creative direction, and relationship management."
    },
    moderate: {
      desc: "values empirical data but respects intuitive judgment and qualitative human perspectives.",
      strengths: ["Balanced analytical approach", "Combines data with empathy"],
      challenges: ["May delay slightly in highly complex statistical modeling"],
      impact: "Suitable for cross-functional product management and engineering."
    },
    high: {
      desc: "Driven entirely by hard facts, empirical analysis, scientific research, and complex data models.",
      strengths: ["Formidably data-driven", "Pristine technical problem-solver", "Ensures scientific validity"],
      challenges: ["Can overcomplicate basic steps", "Impatient with gut-feel decisions"],
      impact: "Essential for data science, deep technical research, and compliance audits."
    }
  },
  [MvpiScale.SECURITY]: {
    low: {
      desc: "Highly comfortable with career risks, starting businesses, and embracing ambiguous, rapid pivots.",
      strengths: ["Outstanding start-up fit", "Thrives under intense uncertainty", "Highly experimental"],
      challenges: ["May ignore safety procedures", "Dislikes long-term structured planning"],
      impact: "Perfect for early-stage pioneering and entrepreneurial R&D labs."
    },
    moderate: {
      desc: "Appreciates standard structural protections but accepts sensible changes and calculated risks.",
      strengths: ["Balanced risk analyzer", "Follows essential safety protocols"],
      challenges: ["May hesitate during chaotic company-wide restructurings"],
      impact: "Ideal for steady product management and corporate roles."
    },
    high: {
      desc: "Placing maximum importance on job stability, long-term security, pensions, and predictable guidelines.",
      strengths: ["Maintains absolute compliance", "Superb risk-mitigation", "Stable and predictable planner"],
      challenges: ["Anxious during rapid transformations", "Averse to experimental pivots"],
      impact: "Paramount for finance control, medical auditing, and high-safety fields."
    }
  },
  [MvpiScale.TRADITION]: {
    low: {
      desc: "A progressive modernizer who enjoys questioning legacy standards and restructuring outdated rules.",
      strengths: ["Disruptive innovation driver", "Resists redundant bureaucracy", "Thinks outside tradition"],
      challenges: ["Can ignore valuable historic wisdom", "Perceived as rebellious"],
      impact: "Superb for digital transformation and high-innovation business units."
    },
    moderate: {
      desc: "Respects established legacy standards but remains fully open to modernization and smart updates.",
      strengths: ["Respectful modernizer", "Balanced respect for legacy"],
      challenges: ["May occasionally hesitate to break standard cultural norms"],
      impact: "Great for typical corporate leadership."
    },
    high: {
      desc: "Deeply values historical heritage, established moral principles, legacy guidelines, and formal etiquette.",
      strengths: ["Guarantees culture preservation", "Maintains strong ethical pillars", "High respect for standard morals"],
      challenges: ["Resists necessary disruption", "Strictly rigid in rule following"],
      impact: "Excellent for traditional legal banking, military, or historical governance units."
    }
  }
};

// Narrative mapping for NEO-PI-3 scales (Big Five)
const NEOPI_SCALE_PROFILES: Record<NeopiScale, {
  low: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  moderate: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  high: { desc: string; strengths: string[]; challenges: string[]; impact: string };
}> = {
  [NeopiScale.NEUROTICISM]: {
    low: {
      desc: "Emotionally stable, steady, and highly resilient. Rarely experiences persistent anxiety or mood shifts.",
      strengths: ["Extremely calm under crisis", "Handles high pressure easily", "Realistic and hard to rattle"],
      challenges: ["Can seem aloof or cold", "May ignore subtle emotional signals from peers"],
      impact: "Superb for high-stress crisis management, executive command, and military or security roles."
    },
    moderate: {
      desc: "Balanced emotional responses. Experiences standard levels of stress or worry but recovers quickly.",
      strengths: ["Maintains calm in typical situations", "Empathetic yet resilient", "Astable operating level"],
      challenges: ["Can feel overwhelmed in prolonged multivariant crises"],
      impact: "Ideal for standard business leadership and general consulting."
    },
    high: {
      desc: "Emotionally sensitive and reactive. Tends to experience intense stress, anxiety, or frustration easily.",
      strengths: ["Vigilant threat detector", "Deep capacity for empathy", "Highly conscientious about problems"],
      challenges: ["Easily overwhelmed by setbacks", "Prone to mood swings", "Takes criticisms personally"],
      impact: "Requires supportive environments with clear procedures and low isolation."
    }
  },
  [NeopiScale.EXTRAVERSION]: {
    low: {
      desc: "Introverted, quiet, and highly self-contained. Prefers solitary focus and small circle interactions.",
      strengths: ["Deep focus on complex solo work", "Listens more than speaks", "Not distracted by social noise"],
      challenges: ["Can seem aloof or hard to reach", "Reluctant to self-promote or network"],
      impact: "Outstanding for quantitative analysis, independent coding, or deep research fields."
    },
    moderate: {
      desc: "Adaptable social energy. Enjoys collaborating with teams but fully values focused alone time.",
      strengths: ["Selective, valuable networking", "Balances group brainstorming and solo execution"],
      challenges: ["May feel tired after intense multi-day client conferences"],
      impact: "Excellent for standard engineering, consulting, and management roles."
    },
    high: {
      desc: "Highly extraverted, enthusiastic, and socially assertive. Energized by large groups and networking.",
      strengths: ["Superb relationship builder", "Natural public speaker", "Exudes high positive enthusiasm"],
      challenges: ["Easily distracted by socializing", "Can dominate meetings or interrupt peers"],
      impact: "Outstanding for enterprise sales, public relations, recruiting, and inspirational leadership."
    }
  },
  [NeopiScale.OPENNESS]: {
    low: {
      desc: "Practical, realistic, and highly traditional. Prefers concrete facts and established routines over theory.",
      strengths: ["Superb tactical execution", "Grounded in immediate reality", "Deep respect for legacy procedures"],
      challenges: ["Resists abstract ideas or change", "May miss long-term market disruptions"],
      impact: "Perfect for stable franchise operations, strict bookkeeping, and physical logistics."
    },
    moderate: {
      desc: "Sensibly imaginative. Receptive to fresh ideas but requires them to have a solid practical foundation.",
      strengths: ["Pragmatic problem solver", "Open to innovation with clear business value"],
      challenges: ["May occasionally favor short-term fixes over broad changes"],
      impact: "Highly suited for product management, consulting, and standard engineering."
    },
    high: {
      desc: "Formidably curious, creative, and intellectually explorative. Passionate about philosophy, art, and strategy.",
      strengths: ["Prolific idea generator", "Sees broad connections and trends", "Enjoys complex abstract theory"],
      challenges: ["Can get bored with routine tasks", "May propose impractical solutions"],
      impact: "Excellent for Chief Strategy Officers, creative developers, and leading R&D innovation labs."
    }
  },
  [NeopiScale.AGREEABLENESS]: {
    low: {
      desc: "Competitive, direct, and results-oriented. Prioritizes blunt commercial goals over keeping everyone happy.",
      strengths: ["Fearless in executing tough decisions", "Tough negotiator", "Holds high performance bars"],
      challenges: ["Can be perceived as abrasive or cold", "May trigger team friction"],
      impact: "Highly effective for corporate audits, cost reductions, and aggressive negotiations."
    },
    moderate: {
      desc: "Diplomatic yet practical. Tactful in team communication but fully capable of holding people accountable.",
      strengths: ["Balanced diplomacy", "Maintains clear team standards", "Respectful feedback delivery"],
      challenges: ["May delay difficult conversations slightly to avoid friction"],
      impact: "Excellent fit for general management and scrum coaching."
    },
    high: {
      desc: "Highly empathetic, cooperative, and trustful. Always seeks consensus, harmony, and supporting peers.",
      strengths: ["Exceptional team mentor", "Creates outstanding collaboration", "High empathy and trust"],
      challenges: ["Avoids all necessary conflicts", "Struggles to enforce strict accountability"],
      impact: "Perfect for human resources, customer success, and mentoring networks."
    }
  },
  [NeopiScale.CONSCIENTIOUSNESS]: {
    low: {
      desc: "Flexible, spontaneous, and highly comfortable with ambiguity. Resists rigid schedules or micro-management.",
      strengths: ["Thrives in chaotic startups", "Comfortable with rapid pivots", "Highly organic executing style"],
      challenges: ["Prone to clerical mistakes", "Resists reporting and documentation", "May miss deadlines"],
      impact: "Best for early-stage prototyping and dynamic, high-ambiguity fields."
    },
    moderate: {
      desc: "Organized yet adaptable. Maintains clean schedules and dependable habits but pivots easily.",
      strengths: ["Reliable workflow habits", "Sensibly compliant", "Balances structure and speed"],
      challenges: ["May rush paperwork occasionally under tight pressure"],
      impact: "Well-suited for standard software engineering and product management."
    },
    high: {
      desc: "Meticulous, deeply disciplined, and highly achievement-oriented. Demands absolute order and planning.",
      strengths: ["Flawless detailing & quality", "Unwavering dependability", "Pushes hard for high achievements"],
      challenges: ["Can get bogged down in details", "Inflexible to sudden strategic pivots", "Micro-managing tendency"],
      impact: "Paramount for finance auditing, medicine, aerospace QA, and regulatory compliance."
    }
  }
};

const HEXACO_SCALE_PROFILES: Record<HexacoScale, {
  low: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  moderate: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  high: { desc: string; strengths: string[]; challenges: string[]; impact: string };
}> = {
  [HexacoScale.HONESTY_HUMILITY]: {
    low: {
      desc: "Prone to seek status and personal gain, sometimes bypassing rules or flattering authority for leverage. Unafraid of high-stakes corporate competition.",
      strengths: ["Highly ambitious and comfortable seeking leverage", "Resilient under tough corporate competition", "Pragmatic self-interest"],
      challenges: ["May compromise rules for leverage", "Can be perceived as self-serving or insincere", "Struggles with transparency"],
      impact: "Thrives in highly aggressive environments needing raw drive, but requires accountability guardrails to prevent exploitation."
    },
    moderate: {
      desc: "Balanced level of integrity and humility. Appreciates fair play, values standard ethics, but keeps a practical eye on personal survival and growth.",
      strengths: ["Sincere with reasonable business boundaries", "Fair-minded colleague", "Modest but self-promoting when necessary"],
      challenges: ["Can struggle when forced into highly cutthroat situations", "Wavering boundaries under extreme pressure"],
      impact: "Highly suited for most collaborative, cross-functional business leadership roles."
    },
    high: {
      desc: "Exceptional integrity, fairness, and humility. Absolutely rejects bribes, flattery, or exploiting authority. Values transparent, highly ethical relations.",
      strengths: ["Impeccable ethical standards", "Completely trustworthy and transparent", "Collaborates without political agendas"],
      challenges: ["Can be overly naive or trusting", "Dislikes cutthroat competition", "May fail to promote their own accomplishments"],
      impact: "Paramount for regulatory oversight, finance audits, trust compliance, and high-safety organizational roles."
    }
  },
  [HexacoScale.EMOTIONALITY]: {
    low: {
      desc: "Extremely tough, independent, and secure. Experiences little anxiety or fear, and is highly self-reliant when handling complex operational crises.",
      strengths: ["Flawless composure under crisis", "Handles danger or fear easily", "Highly self-reliant and independent"],
      challenges: ["May appear emotionally detached or cold", "Unsympathetic to others' anxieties", "Reluctant to seek necessary help"],
      impact: "Outstanding for high-risk operations, solo exploration, and executive turnaround tasks."
    },
    moderate: {
      desc: "Balanced emotionality. Feels standard anxiety under strain, values group attachments, but keeps reasonable independence during daily work.",
      strengths: ["Empathetic colleague", "Healthy caution", "Willing to collaborate and accept support"],
      challenges: ["May experience occasional self-doubt under severe stress"],
      impact: "Suitable for cross-functional management and general team activities."
    },
    high: {
      desc: "Highly sensitive, anxious, and deeply sentimental. Values intense safety, emotional support, and forms powerful sentimental bonds with colleagues.",
      strengths: ["Highly vigilant of physical/moral hazards", "Deeply empathetic and nurturing", "Fosters intense team psychological safety"],
      challenges: ["Easily overwhelmed by sudden crises", "Prone to high anxiety and worry", "Highly dependent on consensus approval"],
      impact: "Excellent for counseling, mental health advocacy, team integration, and detailed risk analysis."
    }
  },
  [HexacoScale.EXTRAVERSION]: {
    low: {
      desc: "Quiet, reserved, and highly independent. Prefers solitary research and quiet analytical focus to outward social networking or active public speaking.",
      strengths: ["Deep cognitive focus", "Maintains strong solo boundaries", "Listens deeply before speaking"],
      challenges: ["May seem aloof or unapproachable", "Reluctant to self-promote", "Misses outward team-building opportunities"],
      impact: "Ideal for deep system engineering, solitary quantitative analysis, and standalone research."
    },
    moderate: {
      desc: "Moderately extraverted. Comfortable in collaborative discussions but values quiet periods of focused solo execution.",
      strengths: ["Selective, pragmatic networker", "Composed speaker", "Balanced workplace boundaries"],
      challenges: ["Can feel fatigued by continuous high-volume social interaction"],
      impact: "Well-suited for standard business consulting, engineering, and project management."
    },
    high: {
      desc: "Extremely enthusiastic, socially bold, and lively. Enjoys being the center of attention and leading group networking sessions.",
      strengths: ["Inspirational and highly expressive", "Fearless in initiating relationships", "Exudes incredible positive energy"],
      challenges: ["Can easily dominate verbal spaces", "Prone to over-socializing or distraction", "Struggles when working alone"],
      impact: "Superb for enterprise business development, public relations, and high-influence command roles."
    }
  },
  [HexacoScale.AGREEABLENESS]: {
    low: {
      desc: "Direct, results-focused, and willing to enter active conflict. Prioritizes raw performance and truth over interpersonal harmony.",
      strengths: ["Fearless in executing tough strategic turns", "Highly competitive and standard-driven", "Unsentimental in negotiations"],
      challenges: ["Prone to holding persistent grudges", "Can be perceived as stubborn, harsh, or impatient", "Triggers workplace friction"],
      impact: "Highly effective for restructuring, direct auditing, and high-pressure contract negotiations."
    },
    moderate: {
      desc: "Diplomatic yet firm. Cooperates well with others but stands up for their priorities and holds team members accountable.",
      strengths: ["Balanced diplomacy", "Cooperative teammate", "Respectful feedback delivery"],
      challenges: ["May occasionally hold back critical thoughts to prevent immediate conflict"],
      impact: "Highly suitable for general business unit management and client accounts."
    },
    high: {
      desc: "Extremely forgiving, gentle, and highly flexible. Goes to great lengths to avoid conflict, forgive slights, and compromise.",
      strengths: ["Creates high team harmony", "Incredibly patient and gentle", "Quick to forgive errors or criticism"],
      challenges: ["Struggles to hold people accountable", "Avoids all constructive conflict", "Can compromise essential business standards for comfort"],
      impact: "Superb for mediator roles, customer success operations, HR talent health, and long-term mentorship."
    }
  },
  [HexacoScale.CONSCIENTIOUSNESS]: {
    low: {
      desc: "Spontaneous, highly flexible, and comfortable with fluid, unstructured conditions. Prefers broad concepts over meticulous detail.",
      strengths: ["Thrives in fast, high-ambiguity startups", "Extremely comfortable with sudden pivots", "Highly organic problem solver"],
      challenges: ["Prone to clerical or compliance errors", "Resists structured tracking or reporting", "Dislikes meticulous routines"],
      impact: "Thrives in early stage R&D, rapid concept modeling, and high-pivoting environments."
    },
    moderate: {
      desc: "Reliable and organized but maintains common sense flexibility to bypass structures when operational conditions change.",
      strengths: ["Balances speed with order", "Pristine execution habits", "Compliant but adaptive"],
      challenges: ["May neglect administrative details when pressed for speed"],
      impact: "Ideal for software development, product management, and typical operations."
    },
    high: {
      desc: "Meticulously organized, perfectionistic, and extremely diligent. Demands flawless order, double-checks work, and plans thoroughly.",
      strengths: ["Uncompromising quality control", "Extremely organized and tidy", "High grit and project diligence"],
      challenges: ["Prone to micromanaging", "Inflexible to sudden strategic pivots", "Can get bogged down in microscopic details"],
      impact: "Paramount for finance auditing, software QA, biomedical engineering, and regulatory legal compliance."
    }
  },
  [HexacoScale.OPENNESS]: {
    low: {
      desc: "Highly practical, pragmatic, and grounded. Prefers traditional methods, immediate realities, and proven systems over speculative theories.",
      strengths: ["Superb tactical execution", "Highly realistic outlook", "Deep respect for operational standards"],
      challenges: ["Resists unconventional approaches", "May miss long-term industry disruptions"],
      impact: "Perfect for local physical operations, standard bookkeeping, and immediate logistics."
    },
    moderate: {
      desc: "Sensibly open-minded. Appreciates innovation but demands that new theories prove their practical business value first.",
      strengths: ["Pragmatic innovator", "Open to changes with clear ROI", "Balances theory with practice"],
      challenges: ["May favor short-term practical adjustments over transformative plans"],
      impact: "Highly suited for general operations, consulting, and standard engineering."
    },
    high: {
      desc: "Highly creative, intellectually curious, and unconventional. Passionate about philosophy, abstract arts, and disruptive conceptual strategy.",
      strengths: ["Prolific conceptual innovator", "Sees broad systemic patterns", "Enjoys exploring strange or novel ideas"],
      challenges: ["Can become bored with routine operational details", "May design overly complex plans"],
      impact: "Exceptional for Chief Strategy Officers, disruptor startups, conceptual designers, and leading high-end R&D laboratories."
    }
  }
};

const SAVILLE_SCALE_PROFILES: Record<SavilleScale, {
  low: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  moderate: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  high: { desc: string; strengths: string[]; challenges: string[]; impact: string };
}> = {
  [SavilleScale.THOUGHT]: {
    low: {
      desc: "Prefers execution of proven, concrete routines. Rarely engages in abstract strategy formulation or speculative design.",
      strengths: ["Executes immediate operational steps easily", "Pragmatic, concrete outlook", "Deep focus on tangible realities"],
      challenges: ["Struggles with highly speculative ideas", "Slower to adapt to macro-industry trends", "May overlook long-range strategic risks"],
      impact: "Excellent for straightforward tactical environments, but struggles where conceptual leadership is required."
    },
    moderate: {
      desc: "Balances analytical investigation with practical utility. Open to fresh concepts but demands they prove clear business value.",
      strengths: ["Sensible strategic analysis", "Pragmatic thinker", "Translates theory into structured plans"],
      challenges: ["May lean too heavily on standard benchmarks rather than exploring truly disruptive alternatives"],
      impact: "A highly reliable problem-solver in product development, analytical consulting, and general operations."
    },
    high: {
      desc: "Possesses an extraordinary fusion of deep, clinical analytics and expansive, imaginative creativity. Conceptualizes visionary strategies with ease.",
      strengths: ["Brilliant conceptual problem-solving", "Deep data-heavy analytical capacity", "Designs highly disruptive strategic alternatives"],
      challenges: ["Can design over-complex schemas", "May feel bored by routine or details", "Prone to endless conceptual speculation"],
      impact: "Paramount for Chief Strategy Officers, disruptive R&D leaders, and architects of complex organizational transformation."
    }
  },
  [SavilleScale.INFLUENCE]: {
    low: {
      desc: "Soft-spoken, reserved, and quiet. Prefers deep listening and individual work to high-visibility public networking or command.",
      strengths: ["Unobtrusive, humble colleague", "Gives others space to lead", "Keeps focused on standalone tasks"],
      challenges: ["May struggle to pitch ideas successfully", "Reluctant to promote self or project accomplishments", "Can appear detached in public spaces"],
      impact: "Suited for independent analysis and quiet engineering roles, but lacks high-stakes promotional leverage."
    },
    moderate: {
      desc: "Comfortable speaking up and leading groups when required, but balances outward influence with collaboration.",
      strengths: ["Persuasive communicator", "Balanced team leader", "Pragmatic internal networker"],
      challenges: ["May occasionally defer to strong voices in critical executive environments"],
      impact: "Highly capable in general team management, business analysis, and mid-level organizational leadership."
    },
    high: {
      desc: "Highly assertive, charismatic, and inspiring. Exerts exceptional command over high-stakes executive pitches and aligns diverse teams effortlessly.",
      strengths: ["Fearless, high-impact persuasive skills", "Commands boardroom attention", "Builds powerful, far-reaching strategic alliances"],
      challenges: ["May dominate discussions excessively", "Can overshadow alternative peer viewpoints", "Prone to over-committing team resources"],
      impact: "Superb for enterprise business development, public relations, executive fundraising, and visionary command roles."
    }
  },
  [SavilleScale.ADAPTABILITY]: {
    low: {
      desc: "Highly direct, competitive, and rigid. Demands prompt results and prefers stable, unchanging conditions.",
      strengths: ["Uncompromising standards during execution", "Highly focused on task performance", "Speaks with direct clarity"],
      challenges: ["Prone to frustration under sudden change", "May neglect team emotional health", "Can resist helpful consensus feedback"],
      impact: "Well-suited for rigid, high-standard operational turnarounds, but risks high team friction."
    },
    moderate: {
      desc: "Balances personal resilience under pressure with supportive, collaborative feedback.",
      strengths: ["Responsive and empathetic peer", "Adaptive style under pressure", "Maintains strong workspace boundaries"],
      challenges: ["May experience temporary hesitation when forced to make rapid, unpopular pivots"],
      impact: "Highly suitable for cross-functional management and stable, collaborative environment roles."
    },
    high: {
      desc: "Exceptionally resilient, empathetic, and flexible. Fosters profound psychological safety while navigating massive organizational turbulence.",
      strengths: ["Outstanding emotional intelligence", "Extremely flexible under sudden pivots", "Fosters exceptional team alignment and support"],
      challenges: ["May sacrifice strict rules for group comfort", "Can avoid necessary conflict", "May delay action to seek consensus"],
      impact: "Crucial for change management, HR talent integration, mediator positions, and counseling functions."
    }
  },
  [SavilleScale.DELIVERY]: {
    low: {
      desc: "Spontaneous, highly flexible, and comfortable with fluid, unstructured timelines.",
      strengths: ["Highly agile in high-ambiguity startups", "Adapts quickly to daily tactical chaos", "Saves time by bypassing rigid tracking"],
      challenges: ["Prone to clerical or compliance slips", "Resists detailed reporting structure", "Struggles with routine operational cycles"],
      impact: "Thrives in early stage R&D and rapid-prototyping teams, but unsuited for high-compliance auditing."
    },
    moderate: {
      desc: "Reliable, organized, and focused on delivery, while retaining sufficient agility to pivot when needed.",
      strengths: ["Consistent, high-quality execution", "Compliant but practical structure", "Meets targets reliably"],
      challenges: ["May experience stress when timelines are extremely tight or resources are limited"],
      impact: "Perfect for software engineering, project management, and typical professional services."
    },
    high: {
      desc: "Meticulously structured, highly disciplined, and relentlessly driven. Demands flawless quality control and works untiringly to beat deadlines.",
      strengths: ["Uncompromising project execution", "Surgical planning and logistical control", "Incredible grit and high-volume delivery output"],
      challenges: ["Prone to micromanaging peers", "Can resist sudden, fluid tactical pivots", "Risk of personal burnout due to perfectionism"],
      impact: "Paramount for complex program directors, operations control, financial audits, and safety compliance leaders."
    }
  }
};

const PF16_SCALE_PROFILES: Record<Pf16Scale, {
  low: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  moderate: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  high: { desc: string; strengths: string[]; challenges: string[]; impact: string };
}> = {
  [Pf16Scale.A]: {
    low: { desc: "Reserved, formal, and objective.", strengths: ["Clear boundaries", "Objective judgment"], challenges: ["May seem aloof", "Less focus on rapport"], impact: "Suited for tasks requiring formal objectivity." },
    moderate: { desc: "Balanced interpersonal style.", strengths: ["Builds friendly relations", "Maintains boundaries"], challenges: ["May balance warmth and task focus"], impact: "Good for general collaboration." },
    high: { desc: "Outgoing, warm, and highly participative.", strengths: ["Excellent rapport building", "Highly collaborative"], challenges: ["May focus on people over tasks", "Hard to deliver tough feedback"], impact: "Exceptional in client relations and teamwork." }
  },
  [Pf16Scale.B]: {
    low: { desc: "Concrete and practical thinker.", strengths: ["Realistic focus", "Hands-on execution"], challenges: ["Slow with abstract theories", "Relies on experience"], impact: "Excellent for practical, step-by-step duties." },
    moderate: { desc: "Adaptive and logical solver.", strengths: ["Balances detail with abstraction", "Steady logic"], challenges: ["Takes time on highly speculative problems"], impact: "Capable in typical business troubleshooting." },
    high: { desc: "Abstract, conceptual, and highly intellectual.", strengths: ["Quick to grasp new ideas", "Outstanding logic"], challenges: ["May overcomplicate simple issues", "Struggles with routine tasks"], impact: "Crucial for deep R&D and strategy development." }
  },
  [Pf16Scale.C]: {
    low: { desc: "Emotionally reactive and sensitive.", strengths: ["High empathy", "Receptive to urgency"], challenges: ["Easily stressed by setbacks", "Mood swings under pressure"], impact: "Saves energy on low-stakes jobs, but needs support in crises." },
    moderate: { desc: "Resilient and emotionally stable under standard workload.", strengths: ["Handles normal work stress", "Calm and composed"], challenges: ["May stress in massive emergencies"], impact: "Adaptable for general office environments." },
    high: { desc: "Extremely stable, mature, and unruffled.", strengths: ["Superb composure in crises", "Steady confidence"], challenges: ["May ignore emotional details of others", "Can appear detached"], impact: "Paramount for emergency response and leadership." }
  },
  [Pf16Scale.E]: {
    low: { desc: "Cooperative, deferential, and accommodating.", strengths: ["Exceptional teammate", "Avoids ego conflict"], challenges: ["Hesitates to express views", "Can be taken advantage of"], impact: "Great for supportive team roles." },
    moderate: { desc: "Assertive when necessary, cooperative otherwise.", strengths: ["Expresses views calmly", "Respects consensus"], challenges: ["May hesitate in high-conflict boardrooms"], impact: "Suitable for cross-functional settings." },
    high: { desc: "Dominant, assertive, and highly competitive.", strengths: ["Natural driver of results", "Direct and firm"], challenges: ["Can be overly forceful", "Resists subordination"], impact: "Suited for sales and competitive leadership." }
  },
  [Pf16Scale.F]: {
    low: { desc: "Serious, quiet, and reflective.", strengths: ["Deep focus", "Prudent decision-maker"], challenges: ["May lack external enthusiasm", "Seems overly cautious"], impact: "Superb for analytical, low-noise roles." },
    moderate: { desc: "Balanced spontaneous and deliberate approach.", strengths: ["Engaged but careful", "Expressive when needed"], challenges: ["Can be reserved in highly social events"], impact: "Adaptable for stable teams." },
    high: { desc: "Lively, spontaneous, and high-energy.", strengths: ["Excellent motivator", "High spontaneity"], challenges: ["Easily distracted", "May skip risk analysis"], impact: "Fosters dynamic team morale and ideation." }
  },
  [Pf16Scale.G]: {
    low: { desc: "Expedient and flexible with rules.", strengths: ["Agile pivot capability", "Bypasses red tape"], challenges: ["May disregard safety protocols", "Inconsistent organization"], impact: "Thrives in rapid-prototyping environments." },
    moderate: { desc: "Reliable and structured, with sensible flexibility.", strengths: ["Complies with rules", "Organized planner"], challenges: ["Prefers structure but tolerates fluid plans"], impact: "Highly productive for standard delivery." },
    high: { desc: "Meticulously rule-conscious and detail-oriented.", strengths: ["Absolute compliance", "Exceptional planning"], challenges: ["Inflexible with sudden pivots", "Micromanaging tendencies"], impact: "Essential for quality assurance, compliance, and audits." }
  },
  [Pf16Scale.H]: {
    low: { desc: "Shy, threat-sensitive, and quiet.", strengths: ["Highly observant", "Carefully assesses risk"], challenges: ["Struggles with public speaking", "Hesitant around strangers"], impact: "Suited for quiet background research." },
    moderate: { desc: "Moderate social confidence.", strengths: ["Engages in small groups", "Speaks when ready"], challenges: ["May feel pressure in large crowds"], impact: "Versatile for balanced office roles." },
    high: { desc: "Socially bold, thick-skinned, and venturesome.", strengths: ["Outstanding networking", "Fearless communicator"], challenges: ["May monopolize discussions", "Disregards social cues"], impact: "Excellent for sales, pitches, and public relations." }
  },
  [Pf16Scale.I]: {
    low: { desc: "Utilitarian, tough-minded, and realistic.", strengths: ["Saves time on aesthetics", "Highly objective"], challenges: ["Can ignore human feelings", "Struggles with creative vibes"], impact: "Excellent for analytical and quantitative jobs." },
    moderate: { desc: "Balances logic with aesthetic appreciation.", strengths: ["Empathetic but practical", "Open to design inputs"], challenges: ["Takes time to balance both domains"], impact: "Versatile for most professional environments." },
    high: { desc: "Sensitive, creative, and aesthetically driven.", strengths: ["High empathy and design sense", "Creative thinker"], challenges: ["Can be overly sensitive", "Takes logic feedback personally"], impact: "Suited for creative design and marketing roles." }
  },
  [Pf16Scale.L]: {
    low: { desc: "Trusting, accepting, and warm-hearted.", strengths: ["Fosters collaboration", "Highly supportive"], challenges: ["May overlook hidden risks", "Easily misled"], impact: "Great for collaborative team environments." },
    moderate: { desc: "Balanced vigilance and openness.", strengths: ["Verifies but trust peer group", "Objective caution"], challenges: ["Needs time to form complete trust"], impact: "Suitable for corporate operations." },
    high: { desc: "Vigilant, skeptical, and highly watchful.", strengths: ["Identifies hidden risks instantly", "Surgical checking"], challenges: ["Struggles to trust teammates", "Creates team friction"], impact: "Superb for legal compliance and security audits." }
  },
  [Pf16Scale.M]: {
    low: { desc: "Grounded, practical, and down-to-earth.", strengths: ["Flawless execution of routine", "Highly realistic"], challenges: ["Struggles to envision future trends", "Dislikes abstract models"], impact: "Excellent for day-to-day operations and accounting." },
    moderate: { desc: "Balances execution with vision.", strengths: ["Can deliver daily and brainstorm", "Practical ideas"], challenges: ["Needs guidance on extremely long horizons"], impact: "Suitable for project coordination." },
    high: { desc: "Abstracted, imaginative, and futuristic.", strengths: ["Fascinated by theories", "Creative long-term vision"], challenges: ["Easily misses immediate details", "Dislikes routine checklists"], impact: "Perfect for research labs and corporate strategy." }
  },
  [Pf16Scale.N]: {
    low: { desc: "Forthright, open, and genuine.", strengths: ["Completely transparent", "Builds fast trust"], challenges: ["Can be overly blunt", "Lacks strategic discretion"], impact: "Great for open, direct team communications." },
    moderate: { desc: "Balanced transparency and discretion.", strengths: ["Tactful and honest", "Discreet when needed"], challenges: ["May struggle to find the precise balance"], impact: "Perfect for core management." },
    high: { desc: "Private, discreet, and politically savvy.", strengths: ["Superb confidentiality", "Tactful diplomat"], challenges: ["May seem secretive", "Reluctant to share ideas"], impact: "Excellent for HR, sensitive diplomacy, and C-Suite." }
  },
  [Pf16Scale.O]: {
    low: { desc: "Self-assured, secure, and resilient.", strengths: ["Unshaken self-confidence", "Bounces back quickly"], challenges: ["May dismiss valid critique", "Can appear self-satisfied"], impact: "Excellent for high-pressure sales." },
    moderate: { desc: "Healthy self-reflection and confidence.", strengths: ["Accepts critique calmly", "Consistent confidence"], challenges: ["May doubt self in unprecedented crises"], impact: "Well-suited for general management." },
    high: { desc: "Apprehensive, self-doubting, and reflective.", strengths: ["Highly self-critical", "Strives for perfection"], challenges: ["Paralyzed by decision anxiety", "Internalizes stress easily"], impact: "Thrives in precision roles with clear guidelines." }
  },
  [Pf16Scale.Q1]: {
    low: { desc: "Traditional and conservative.", strengths: ["Preserves working methods", "Extremely stable"], challenges: ["Resists operational changes", "Dislikes experimentation"], impact: "Suited for highly stable, proven systems." },
    moderate: { desc: "Balanced respect for tradition and progress.", strengths: ["Adapts to change step-by-step", "Pragmatic"], challenges: ["May delay major disruptive innovation"], impact: "Good for gradual growth environments." },
    high: { desc: "Open to change, experimental, and liberal.", strengths: ["Pioneers new systems", "Thrives in ambiguity"], challenges: ["Can disrupt functional routines", "Tires of stable workflows"], impact: "Crucial for tech startups and innovation labs." }
  },
  [Pf16Scale.Q2]: {
    low: { desc: "Group-oriented and participative.", strengths: ["Excellent consensus builder", "Highly social"], challenges: ["Struggles to decide alone", "Needs constant peer validation"], impact: "Superb for highly integrated project groups." },
    moderate: { desc: "Balances group input with solo work.", strengths: ["Collaborates and executes alone", "Flexible"], challenges: ["May waver under severe isolate pressure"], impact: "Suitable for typical business roles." },
    high: { desc: "Self-reliant, solitary, and independent.", strengths: ["Strong autonomous execution", "Independent decider"], challenges: ["May isolate from the team", "Resists peer checking"], impact: "Excellent for independent research or consulting." }
  },
  [Pf16Scale.Q3]: {
    low: { desc: "Tolerant of disorder and spontaneous.", strengths: ["Highly adaptable", "Works fine in mess"], challenges: ["Lacks organized timelines", "Fails compliance checks"], impact: "Great for quick, dynamic startup tasks." },
    moderate: { desc: "Good self-discipline and order.", strengths: ["Organized and dependable", "Maintains quality"], challenges: ["May struggle in severe operational chaos"], impact: "Highly suited for product delivery." },
    high: { desc: "Perfectionist, meticulous, and disciplined.", strengths: ["Exceptional standards", "Flawless planning"], challenges: ["Prone to analysis paralysis", "Overly demanding of peers"], impact: "Paramount for quality assurance and compliance auditing." }
  },
  [Pf16Scale.Q4]: {
    low: { desc: "Relaxed, patient, and tranquil.", strengths: ["Deep composure", "Extremely patient with others"], challenges: ["May lack drive or urgency", "Complacent with deadlines"], impact: "Perfect for long-term supportive functions." },
    moderate: { desc: "Balanced drive and composure.", strengths: ["Steady delivery pace", "Urgent when needed"], challenges: ["Balances motivation and stress"], impact: "Well-suited for standard operations." },
    high: { desc: "Tense, driven, and highly energetic.", strengths: ["Intense focus on completion", "Extremely fast output"], challenges: ["Prone to high stress and anxiety", "Impatient with teammates"], impact: "Excellent for short-term high-pressure targets." }
  }
};

const CPI_SCALE_PROFILES: Record<CpiScale, {
  low: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  moderate: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  high: { desc: string; strengths: string[]; challenges: string[]; impact: string };
}> = {
  [CpiScale.DO]: {
    low: { desc: "Quiet, submissive, and hesitant to lead.", strengths: ["Excellent team compliance", "Avoids power struggle"], challenges: ["Difficulty asserting authority", "Hesitates in critical meetings"], impact: "Suited for non-coercive, collaborative positions." },
    moderate: { desc: "Maintains balanced assertive influence.", strengths: ["Speaks up comfortably", "Avoids dominance issues"], challenges: ["Can hesitate in highly competitive arenas"], impact: "Adaptable for general corporate environments." },
    high: { desc: "Highly dominant, confident, and commanding.", strengths: ["Natural executive leadership", "Decisive command", "Outstanding public presence"], challenges: ["May seem overly bossy", "Struggles to yield authority"], impact: "Exceptional for managing large-scale teams and C-suite functions." }
  },
  [CpiScale.CS]: {
    low: { desc: "Prefers low-profile roles with minimal prestige motivation.", strengths: ["Content with stable roles", "No ambition-related stress"], challenges: ["May lack initiative for growth", "Underestimates potential"], impact: "Excellent for reliable backing tasks." },
    moderate: { desc: "Maintains standard growth and status seeking.", strengths: ["Enjoys steady promotion", "Pragmatic ambition"], challenges: ["May not compete intensely"], impact: "Suited for long-term career paths." },
    high: { desc: "Highly ambitious, driven to gain prestige and status.", strengths: ["Relentless focus on advancement", "Highly proactive networking", "Exceptional standards"], challenges: ["Can appear overly competitive", "Risk of job dissatisfaction if static"], impact: "Ideal for growth-focused, high-visibility leadership roles." }
  },
  [CpiScale.SY]: {
    low: { desc: "Introverted, reserved, and quiet.", strengths: ["Works beautifully on solo deep tasks", "Low social noise"], challenges: ["Can seem distant or unapproachable", "Dislikes high-contact roles"], impact: "Suited for independent engineering or research." },
    moderate: { desc: "Balanced social participation.", strengths: ["Collaborates well", "Values quiet execution time"], challenges: ["Takes time to warm up in massive crowds"], impact: "Versatile across standard business units." },
    high: { desc: "Highly outgoing, friendly, and gregarious.", strengths: ["Fosters wonderful client relationships", "Outstanding team alignment", "Quick icebreaker"], challenges: ["Can get easily distracted by talking", "Dislikes solitary tasks"], impact: "Exceptional for client engagement, sales, and community management." }
  },
  [CpiScale.SP]: {
    low: { desc: "Low-key, quiet, and modest in groups.", strengths: ["Prefers quiet observation", "Doesn't demand spotlight"], challenges: ["May get ignored in board meetings", "Struggles with self-promotion"], impact: "Perfect for analytical and back-office setups." },
    moderate: { desc: "Balanced composure and expressiveness.", strengths: ["Engaging when prepared", "Polite and self-assured"], challenges: ["Can hold back under intimidating scrutiny"], impact: "Suitable for balanced professional environments." },
    high: { desc: "Expressive, witty, vivacious, and socially poised.", strengths: ["Commands a room instantly", "Outstanding public speaking", "Engaging and memorable style"], challenges: ["May overshadow quieter colleagues", "Can seem overly dramatic"], impact: "Vital for presentations, pitching to investors, and PR." }
  },
  [CpiScale.SA]: {
    low: { desc: "Self-critical, insecure, and prone to doubt.", strengths: ["Highly receptive to correction", "Extremely reflective"], challenges: ["Vulnerable to feedback", "Struggles to make bold decisions"], impact: "Needs a supportive environment to flourish." },
    moderate: { desc: "Maintains healthy self-confidence and critique.", strengths: ["Learns from mistakes", "Stable self-concept"], challenges: ["May hesitate in severe high-stakes crises"], impact: "Solid for core business duties." },
    high: { desc: "Self-assured, highly confident, and resilient.", strengths: ["Outstanding trust in own judgment", "Quick recovery from failure", "Low performance anxiety"], challenges: ["Can seem defensive when criticized", "Risk of ignoring valid alerts"], impact: "Suited for risky, high-stress roles." }
  },
  [CpiScale.IN]: {
    low: { desc: "Dependent, compliant, and seeks direction.", strengths: ["Outstanding follower", "Strictly follows instructions"], challenges: ["Struggles with open-ended ambiguity", "Relies on constant approvals"], impact: "Best for highly guided and procedural tasks." },
    moderate: { desc: "Balances autonomy with supervisor support.", strengths: ["Executes alone but respects guidance", "Adaptable"], challenges: ["May hesitate if guidelines are completely absent"], impact: "Suitable for middle management." },
    high: { desc: "Highly autonomous, self-reliant, and independent.", strengths: ["Pioneers solutions without direction", "Thinks outside standard systems"], challenges: ["Can resist supervision", "May clash with corporate rules"], impact: "Excellent for R&D, strategic consulting, or remote work." }
  },
  [CpiScale.EM]: {
    low: { desc: "Tough-minded, objective, and task-focused.", strengths: ["Unbiased logical scrutiny", "Keeps feelings separate from duties"], challenges: ["May ignore colleague distress", "Can appear cold"], impact: "Suited for tough negotiations or strict quality auditing." },
    moderate: { desc: "Balances empathy with objectivity.", strengths: ["Caring teammate", "Maintains logical focus"], challenges: ["Needs effort to balance both sides"], impact: "Perfect for everyday team integration." },
    high: { desc: "Highly empathetic, compassionate, and understanding.", strengths: ["Incredible emotional intelligence", "Superb mediator", "Deeply trusted by teams"], challenges: ["Can carry others' stress", "Difficulty delivering hard critique"], impact: "Exceptional for HR, organizational health, and leadership coaching." }
  },
  [CpiScale.RE]: {
    low: { desc: "Expedient, casual, and dislikes rigid duty.", strengths: ["Highly creative shortcuts", "Agile and adaptable"], challenges: ["Inconsistent execution", "May miss strict deadlines"], impact: "Thrives in loose, unstructured startup prototypes." },
    moderate: { desc: "Responsible, orderly, and dependable.", strengths: ["Meets normal commitments", "Ethical behaviors"], challenges: ["May feel pressure if over-committed"], impact: "Perfect for stable business delivery." },
    high: { desc: "Highly conscientious, dutiful, and accountable.", strengths: ["Flawless delivery on promises", "Exceptional integrity", "Highly trusted advisor"], challenges: ["Can get bogged down in detail compliance", "Expects excessive perfection from others"], impact: "Essential for financial operations, safety control, and legal." }
  },
  [CpiScale.SO]: {
    low: { desc: "Non-conforming, rebellious, and questions rules.", strengths: ["Challenges old dogmas", "Pioneers highly radical changes"], challenges: ["Can disrupt workplace harmony", "Rejects standard compliance"], impact: "Great for disruptive innovation, but risky in regulated spaces." },
    moderate: { desc: "Fits nicely into standard corporate cultures.", strengths: ["Respects norms", "Maintains individual flair"], challenges: ["May hesitate to challenge a deeply toxic culture"], impact: "Good for general organizational stability." },
    high: { desc: "Highly socialized, compliant, and respectful of standards.", strengths: ["Upholds corporate policies beautifully", "Outstanding organizational loyalty", "Promotes shared ethics"], challenges: ["Can resist innovative rule-breaking", "May look formal"], impact: "Excellent for compliance officers, public sector, and legal frameworks." }
  },
  [CpiScale.SC]: {
    low: { desc: "Impulsive, emotional, and expressive.", strengths: ["Lively and passionate", "Spontaneous idea generation"], challenges: ["Prone to temper flares", "Struggles to hide frustration"], impact: "Best in creative brainstorming or high-energy artistic arenas." },
    moderate: { desc: "Balanced self-regulation and passion.", strengths: ["Expresses irritation tactfully", "Maintains composure"], challenges: ["Can feel stress under prolonged irritation"], impact: "Good for normal professional environments." },
    high: { desc: "Highly disciplined, level-headed, and stoic.", strengths: ["Incredible emotional control", "Imperturbable during crises", "Patient negotiator"], challenges: ["Can seem emotionally flat or robotic", "Suppresses stress to own detriment"], impact: "Invaluable for emergency operations, high-stakes diplomacy, and crisis management." }
  },
  [CpiScale.TO]: {
    low: { desc: "Opinionated and demanding of alignment.", strengths: ["Strong, clear ideological standards", "Unyielding values"], challenges: ["Impatient with differing backgrounds", "Creates friction with dissenters"], impact: "Best in highly uniform specialized groups." },
    moderate: { desc: "Open-minded and supportive of standard diversity.", strengths: ["Listens to different views", "Polite colleague"], challenges: ["Takes time to absorb highly radical viewpoints"], impact: "Suitable for multinational offices." },
    high: { desc: "Highly tolerant, inclusive, and open-minded.", strengths: ["Superb cross-cultural collaboration", "No personal biases", "Welcomes constructive critique"], challenges: ["May overlook poor performance in name of harmony", "Hesitates to enforce standard beliefs"], impact: "Crucial for global coordination, global HR, and multinational leadership." }
  },
  [CpiScale.GI]: {
    low: { desc: "Blunt, direct, and unconcerned with appearance.", strengths: ["Raw transparency", "What you see is what you get"], challenges: ["Can easily offend customers", "Neglects corporate etiquette"], impact: "Best for internal-facing engineering tasks." },
    moderate: { desc: "Tactful and maintains a clean impression.", strengths: ["Polite professional behavior", "Values reputation"], challenges: ["Can struggle to handle highly manipulative clients"], impact: "Great for general professional interactions." },
    high: { desc: "Highly diplomatic, polished, and pleasing.", strengths: ["Outstanding client management", "Fosters amazing trust", "Exceptional tact"], challenges: ["May hide true opinions to avoid conflict", "Can seem overly calculated"], impact: "Perfect for public relations, business development, and diplomatic affairs." }
  },
  [CpiScale.CM]: {
    low: { desc: "Eccentric, highly unique, and individualistic.", strengths: ["Extremely unique perspectives", "Breaks groupthink"], challenges: ["Hard to integrate into standard workflows", "Views clash with common sense"], impact: "Great for abstract design labs or experimental teams." },
    moderate: { desc: "Holds practical, common-sense views.", strengths: ["Fires up with standard ideas", "Easy collaboration"], challenges: ["Can follow consensus too comfortably"], impact: "Ideal for steady production systems." },
    high: { desc: "Highly conventional, practical, and aligned.", strengths: ["Instantly understands group expectations", "Highly reliable common-sense logic"], challenges: ["Risk of standard groupthink", "Struggles to see radical ideas"], impact: "Outstanding for steady, mainstream corporate execution." }
  },
  [CpiScale.WB]: {
    low: { desc: "Feels physically or emotionally drained.", strengths: ["Highly realistic about risks", "Alerts team to burnout"], challenges: ["Prone to fatigue or despair", "Struggles to stay motivated"], impact: "Requires rest or supportive environments to perform." },
    moderate: { desc: "Maintains standard mental vitality and health.", strengths: ["Copes with standard work volumes", "Optimistic"], challenges: ["Can feel fatigue during long overtimes"], impact: "Versatile across typical operational setups." },
    high: { desc: "Highly energetic, vibrant, and optimistic.", strengths: ["Superb mental stamina", "Boosts overall team energy", "Highly resilient to stress"], challenges: ["May dismiss legitimate exhaustion in others", "Can take on too much work"], impact: "Essential for intense, high-stamina startup campaigns and turnarounds." }
  },
  [CpiScale.AC]: {
    low: { desc: "Struggles to achieve in rigid conformist setups.", strengths: ["Seeks creative alternatives", "Dislikes robotic routines"], challenges: ["Fails to follow structured workflows", "Struggles under strict oversight"], impact: "Suited for independent agency operations." },
    moderate: { desc: "Maintains good structured performance.", strengths: ["Succeeds under standard rules", "Dependable"], challenges: ["Prefers guidelines but needs some breathing room"], impact: "Solid across standard corporate roles." },
    high: { desc: "Thrives and achieves highly within structured settings.", strengths: ["Exceptional mastery of complex standards", "Perfect execution of policies"], challenges: ["Struggles if structure is suddenly removed", "Resists unstructured chaos"], impact: "Perfect for highly regulated fields like banking, clinical testing, and government." }
  },
  [CpiScale.AI]: {
    low: { desc: "Requires clear structured instructions to perform.", strengths: ["Excellent in repetitive, clear execution", "No strategic anxiety"], challenges: ["Paralyzed by highly open-ended briefs", "Dislikes strategic uncertainty"], impact: "Best for highly organized operations teams." },
    moderate: { desc: "Capable of standard independent work.", strengths: ["Handles moderate ambiguity", "Takes sensible initiatives"], challenges: ["Needs guidance on completely raw strategic blanks"], impact: "Suited for standard professional roles." },
    high: { desc: "Thrives and achieves highly in unstructured, fluid setups.", strengths: ["Outstanding innovation", "Turns blank slates into functional products"], challenges: ["Feels suffocated by micro-management", "Dislikes rigid schedules"], impact: "Paramount for R&D labs, software architecture, and product ideation." }
  },
  [CpiScale.IE]: {
    low: { desc: "Slower cognitive processing, easily overwhelmed.", strengths: ["Thorough and methodical checking", "Doesn't rush logic"], challenges: ["Struggles with rapid strategic shifts", "Hard to process mass data"], impact: "Best for quiet, paced environments." },
    moderate: { desc: "Balanced mental efficiency.", strengths: ["Processes typical business files smoothly", "Steady logic"], challenges: ["Takes time on extremely dense reports"], impact: "Capable across typical analytical positions." },
    high: { desc: "Highly clear, intellectually fast, and organized.", strengths: ["Processes massive volumes of data in seconds", "Surgical logical analysis"], challenges: ["Can feel impatience with slower colleagues", "Overcomplicates simple matters"], impact: "Exceptional for strategic consulting, high-level analysis, and tech." }
  },
  [CpiScale.PY]: {
    low: { desc: "Focuses strictly on actions, ignoring motives.", strengths: ["Focuses on immediate work outcomes", "Low emotional noise"], challenges: ["Underestimates political team dynamics", "May miss subtle interpersonal plays"], impact: "Suited for purely technical or data-driven roles." },
    moderate: { desc: "Standard awareness of human psychology.", strengths: ["Observes team dynamics", "Empathetic teammate"], challenges: ["May miss complex double-meanings"], impact: "Versatile across general workplace environments." },
    high: { desc: "Highly analytical of human motives and psychology.", strengths: ["Exceptional diplomat", "Reads between the lines flawlessly", "Decodes hidden team stress"], challenges: ["Can seem overly suspicious", "May over-interpret simple actions"], impact: "Invaluable for negotiation, senior leadership, HR, and mediation." }
  },
  [CpiScale.FX]: {
    low: { desc: "Rigid, consistent, and values old ways.", strengths: ["Outstanding stability", "Preserves system integrity"], challenges: ["Resists sudden plan adjustments", "Struggles with quick shifts"], impact: "Essential for stable, safety-critical long-term operations." },
    moderate: { desc: "Adapts to planned changes nicely.", strengths: ["Flexible when needed", "Maintains focus"], challenges: ["May feel friction with chaotic daily shifts"], impact: "Well-suited for standard operations." },
    high: { desc: "Highly adaptable, fluid, and changes direction easily.", strengths: ["Thrives in extreme startup pivots", "Excited by novelty", "Pivots strategy instantly"], challenges: ["May change directions too frequently", "Tires of repetitive tasks"], impact: "Crucial for fast-scaling environments, agile tech, and emergency consulting." }
  },
  [CpiScale.FE]: {
    low: { desc: "Highly objective, raw, and competitive.", strengths: ["Tough decision maker", "Direct task orientation"], challenges: ["Can disregard team harmony", "Appears cold or aggressive"], impact: "Great for turnaround scenarios or hard negotiations." },
    moderate: { desc: "Balanced nurturance and tough execution.", strengths: ["Kind but direct", "Builds cohesive teams"], challenges: ["Needs effort to balance both approaches"], impact: "Perfect for core team leaders." },
    high: { desc: "Highly supportive, nurturing, and compassionate.", strengths: ["Fosters wonderful empathetic workspace", "Deeply caring mentor", "Defuses stressful conflicts"], challenges: ["May compromise objectives to avoid hurting feelings", "Can take work stress personally"], impact: "Paramount for HR, coaching, creative groups, and supportive leadership." }
  }
};

export const OPQ_SCALE_PROFILES: Record<string, {
  low: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  moderate: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  high: { desc: string; strengths: string[]; challenges: string[]; impact: string };
}> = {
  "Relationships": {
    low: { desc: "Quiet, independent, and prefers working alone without coordinating others.", strengths: ["Independent worker", "Low social distraction"], challenges: ["Hesitates to lead teams", "Avoids networking"], impact: "Best for individual technical contributors." },
    moderate: { desc: "Balanced team contributor and communicator.", strengths: ["Collaborates comfortably", "Maintains healthy boundaries"], challenges: ["May hesitate to drive controversial changes"], impact: "Versatile team member." },
    high: { desc: "Highly persuasive, assertively influential, and gregarious.", strengths: ["Natural leader", "Strong public speaker", "Exceptional relationship-builder"], challenges: ["Can dominate conversations", "May over-delegate"], impact: "Outstanding for executive management and sales." }
  },
  "Thinking": {
    low: { desc: "Pragmatic, concrete, and execution-focused without over-analyzing.", strengths: ["Quick practical delivery", "Action-oriented"], challenges: ["May miss strategic nuances", "Dislikes abstract concepts"], impact: "Excellent for steady operations and delivery roles." },
    moderate: { desc: "Logical thinker balancing theory with execution.", strengths: ["Analyzes before deciding", "Pragmatic approach"], challenges: ["Takes time under extreme abstract ambiguity"], impact: "Solid for standard professional problem-solving." },
    high: { desc: "Highly analytical, strategically conceptual, and creative.", strengths: ["Outstanding problem solver", "Generates innovative designs", "Strategic visionary"], challenges: ["Risk of analysis paralysis", "Can ignore simple paths"], impact: "Ideal for research, R&D, and corporate strategy." }
  },
  "Feelings": {
    low: { desc: "Emotionally serious, highly realistic, and self-demanding.", strengths: ["Alert to operational risks", "Highly realistic"], challenges: ["Prone to worry under tight timelines", "May absorb stress easily"], impact: "Best in low-stress, steady work environments." },
    moderate: { desc: "Stable emotional composure with normal empathy.", strengths: ["Keeps a level head", "Resilient under stress"], challenges: ["Can get occasionally stressed by massive setbacks"], impact: "Versatile across high-pressure environments." },
    high: { desc: "Highly resilient, optimistic, calm, and poised.", strengths: ["Unshakeable confidence", "Maintains cheerful attitude", "Exceptional stress tolerance"], challenges: ["May overlook subtle warning signs", "Can appear overly relaxed"], impact: "Superb for high-crisis roles and turnarounds." }
  },
  "Dynamism": {
    low: { desc: "Loose, adaptable, and prefers spontaneous flexibility.", strengths: ["Agile and creative", "Thrives in chaos"], challenges: ["May struggle with rigid compliance", "Inconsistent routines"], impact: "Excellent for highly fluid, creative workspaces." },
    moderate: { desc: "Organized worker who respects schedules.", strengths: ["Systematic execution", "Punctual delivery"], challenges: ["May feel pressure under rapid chaos"], impact: "Perfect for core business delivery." },
    high: { desc: "Extremely results-oriented, structured, and driven.", strengths: ["Flawless deadline execution", "Relentless target focus", "Perfect standard compliance"], challenges: ["Can be rigid under change", "Expects excessive speed from peers"], impact: "Crucial for project management and compliance." }
  }
};

export const BIRKMAN_SCALE_PROFILES: Record<string, {
  low: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  moderate: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  high: { desc: string; strengths: string[]; challenges: string[]; impact: string };
}> = {
  "Social Energy": {
    low: { desc: "Prefers quiet, small-group interactions and solo focus.", strengths: ["Deep independent work", "Low social noise"], challenges: ["Can seem aloof", "Struggles in large social mixers"], impact: "Best for deep engineering or back-office tasks." },
    moderate: { desc: "Balanced sociability and reflective independence.", strengths: ["Collaborates well", "Values focused quiet time"], challenges: ["May hold back in overwhelming crowds"], impact: "Suited for general professional offices." },
    high: { desc: "Thrives on high-contact team activities and friendly, active managers.", strengths: ["Superb collaborator", "Builds warm team morale", "Excellent icebreaker"], challenges: ["Can lose focus in isolation", "Highly sensitive to social rejection"], impact: "Outstanding for customer-facing and highly social teams." }
  },
  "Activity Level": {
    low: { desc: "Prefers thoughtful, steady, and measured paces of work.", strengths: ["Avoids hasty mistakes", "Patient and deliberate"], challenges: ["May seem slow to action-oriented peers", "Dislikes physical rushing"], impact: "Great for quality assurance and long-term planning." },
    moderate: { desc: "Standard energy levels, executing tasks reliably.", strengths: ["Maintains steady momentum", "Adaptable pace"], challenges: ["Can feel rushed under extreme fast-tracked sprints"], impact: "Suitable for balanced operational roles." },
    high: { desc: "Thrives under rapid, energetic execution and expects high physical movement.", strengths: ["Outstanding physical stamina", "Drives tasks to rapid completion", "Enjoys hands-on work"], challenges: ["Can rush and make detail errors", "Impatient with slower team members"], impact: "Ideal for high-intensity startups and field operations." }
  },
  "Structure": {
    low: { desc: "Values flexibility, open-ended guidelines, and style autonomy.", strengths: ["Adapts to rapid changes", "Introduces novel shortcuts"], challenges: ["Dislikes strict scheduling", "May miss micro-details"], impact: "Excellent for creative or highly variable settings." },
    moderate: { desc: "Respects basic guidelines but appreciates breathing room.", strengths: ["Follows rules comfortably", "Maintains healthy flexibility"], challenges: ["May hesitate if rules are completely contradictory"], impact: "Standard corporate operations." },
    high: { desc: "Relies on precise procedures and clear directions from supervisors.", strengths: ["Perfect detail accuracy", "Upholds strict compliance", "Flawless organization"], challenges: ["Paralyzed by sudden direction shifts", "Anxious under ambiguous briefs"], impact: "Essential for financial audit, medical procedures, and legal." }
  },
  "Authority": {
    low: { desc: "Prefers flat organization, peer consensus, and low assertiveness.", strengths: ["Outstanding team consensus builder", "Avoids power plays"], challenges: ["Struggles to command compliance", "Hesitates to make unilateral calls"], impact: "Perfect for agile peer-to-peer teams." },
    moderate: { desc: "Assertive when necessary but values consensus.", strengths: ["Expresses views clearly", "Respects supervisor calls"], challenges: ["May hesitate to lead in severe political conflicts"], impact: "Good for general corporate management." },
    high: { desc: "Strives for decisive command, clear vertical hierarchy, and assertiveness.", strengths: ["Natural executive presence", "Takes immediate command", "Sets firm boundaries"], challenges: ["Can seem overly commanding or bossy", "Struggles to take directions from loose peers"], impact: "Outstanding for executive leadership and crisis management." }
  },
  "Empathy": {
    low: { desc: "Keeps a tough-minded, objective, fact-focused view of tasks.", strengths: ["Raw logical clarity", "Keeps feelings separate from decisions"], challenges: ["May ignore interpersonal friction", "Can seem unsympathetic"], impact: "Excellent for auditing, strict negotiations, and logistics." },
    moderate: { desc: "Maintains balanced sympathy with analytical task focus.", strengths: ["Caring colleague", "Keeps task alignment"], challenges: ["Needs effort to balance both empathy and dry logic"], impact: "Good for everyday project execution." },
    high: { desc: "Highly sensitive to human feelings and expects deep compassion.", strengths: ["Outstanding emotional intelligence", "Superb mentor", "Mediates complex team conflicts"], challenges: ["Can carry other people's stress", "Avoids delivering difficult feedback"], impact: "Crucial for HR, counseling, and high-cohesion teams." }
  },
  "Thought": {
    low: { desc: "Action-oriented, intuitive, and decides quickly.", strengths: ["Fast turnaround times", "Thrives on swift action"], challenges: ["Prone to impulsive strategic mistakes", "Overlooks critical research"], impact: "Perfect for rapid testing and fast-moving sales." },
    moderate: { desc: "Balances research with action.", strengths: ["Decides with reasonable facts", "Avoids major delays"], challenges: ["May require extra push under completely blind bets"], impact: "Versatile professional planning." },
    high: { desc: "Extremely reflective, analytical, and requires long processing time.", strengths: ["In-depth multi-layered research", "Avoids premature errors", "Brilliant deep strategist"], challenges: ["Can miss rapid market opportunities", "Suffer from chronic indecision"], impact: "Paramount for strategic labs, R&D, and complex investing." }
  }
};

export const FACET5_SCALE_PROFILES: Record<string, {
  low: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  moderate: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  high: { desc: string; strengths: string[]; challenges: string[]; impact: string };
}> = {
  "Will": {
    low: { desc: "Highly accommodating, flexible, and prefers consensus. Readily adapts to others' decisions to maintain team harmony.", strengths: ["Excellent collaborator", "Brings low friction", "Values consensus"], challenges: ["May fail to assert important ideas", "Easily swayed by strong personalities"], impact: "Best in support, collaborative planning, and peer-led teams." },
    moderate: { desc: "Maintains a healthy balance between defending their beliefs and compromising for unity.", strengths: ["Flexible negotiator", "Cooperative but holds standards"], challenges: ["May hesitate under highly hostile debates"], impact: "Versatile across standard corporate teamwork environments." },
    high: { desc: "Strong-willed, determined, and highly assertive. Relentlessly defends their opinions and drives their personal agenda.", strengths: ["Strong driving presence", "Unyielding under peer pressure", "Clear leadership voice"], challenges: ["Can be perceived as domineering or stubborn", "Might cause interpersonal friction"], impact: "Outstanding for executive direction, turnaround management, and high-stakes negotiation." }
  },
  "Energy": {
    low: { desc: "Quiet, reserved, and reflective. Prefers quiet solo focus and values deep thoughtful interaction over large social mixers.", strengths: ["Excellent independent focus", "Deep listener", "Low social distractibility"], challenges: ["May appear aloof or distant", "Hesitates to speak up in noisy groups"], impact: "Exceptional for technical research, complex programming, and back-office delivery." },
    moderate: { desc: "Socially adaptable. Enjoys team collaboration but values quiet focus time to recharge.", strengths: ["Balanced communicator", "Comfortable in both group and solo settings"], challenges: ["Can experience fatigue in constant high-stimulus events"], impact: "Highly suitable for cross-functional professional roles." },
    high: { desc: "Highly outgoing, energetic, and expressive. Thrives in high-stimulus environments and loves networking with large groups.", strengths: ["Exceptional relationship builder", "Inspirational presence", "Master networker"], challenges: ["Can easily become distracted", "May dominate verbal group spaces"], impact: "Outstanding for enterprise sales, public relations, recruiting, and motivational leadership." }
  },
  "Affiliation": {
    low: { desc: "Highly pragmatic, objective, and task-focused. Separates personal emotions from logical business execution.", strengths: ["Raw analytical objectivity", "Unsentimental decision maker", "Focuses strictly on operational standards"], challenges: ["May overlook team morale or feelings", "Can be perceived as distant or cold"], impact: "Perfect for operations restructuring, tough audits, and commercial negotiations." },
    moderate: { desc: "Maintains a balanced stance, showing concern for others while prioritizing core business tasks.", strengths: ["Empathetic but practical", "Healthy peer relationship building"], challenges: ["Needs extra effort to balance compassion with strict deadlines"], impact: "Ideal for team leaders and everyday project managers." },
    high: { desc: "Extremely warm, supportive, and altruistic. Highly attuned to interpersonal harmony and creates high psychological safety.", strengths: ["Exceptional mentor and coach", "Nurtures psychological safety", "Excellent conflict mediator"], challenges: ["Struggles to deliver negative performance feedback", "May compromise standards to avoid friction"], impact: "Crucial for HR, organizational development, counseling, and customer success." }
  },
  "Control": {
    low: { desc: "Highly spontaneous, adaptable, and comfortable with fluid guidelines. Thrives in changing and chaotic environments.", strengths: ["Highly agile", "Thrives in rapid uncertainty", "Comfortable with unstructured briefs"], challenges: ["Dislikes strict procedural compliance", "Can be inconsistent in administrative routines"], impact: "Superb for highly innovative startups, design labs, and creative agencies." },
    moderate: { desc: "Appreciates basic organization and structures while retaining personal flexibility.", strengths: ["Reliably organized", "Values schedules but adapts to changes"], challenges: ["May feel pressure under extreme sudden chaos"], impact: "Great for standard professional execution." },
    high: { desc: "Extremely disciplined, systematic, and detail-oriented. Demands meticulous planning and strict adherence to procedures.", strengths: ["Flawless deadline compliance", "Exceptional systematic organization", "Maintains immaculate quality standards"], challenges: ["Prone to rigidity under rapid pivot plans", "May struggle with ambiguous environments"], impact: "Crucial for financial auditing, risk management, legal compliance, and systems engineering." }
  },
  "Emotionality": {
    low: { desc: "Highly stable, unshakeable, and consistently calm. Maintains extreme composure even under severe operational crises.", strengths: ["Flawless emotional steady state", "Immune to anxiety and self-doubt", "Resilient under emergency setbacks"], challenges: ["Can be blind to critical risks", "May appear indifferent to urgent concerns"], impact: "Outstanding for high-pressure incident response, executive command, and crisis operations." },
    moderate: { desc: "Resilient yet responsive to stress. Able to manage normal business pressures while remaining alert.", strengths: ["Steady under standard load", "Approachable and self-aware"], challenges: ["May feel tension under prolonged, compounding setbacks"], impact: "Well-suited for general corporate management." },
    high: { desc: "Highly sensitive, vigilant, and alert. Intensely focused on warning signs and potential threats to project goals.", strengths: ["Highly responsive to potential risks", "Detects subtle warning signs early", "Receptive to corrective feedback"], challenges: ["Easily overwhelmed by setbacks", "Prone to worry and hesitation"], impact: "Best in risk mitigation, threat modeling, security, and quality assurance." }
  }
};

export const LUMINA_SCALE_PROFILES: Record<string, {
  leftDominant: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  rightDominant: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  balancedHigh: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  balancedLow: { desc: string; strengths: string[]; challenges: string[]; impact: string };
}> = {
  [LuminaScale.INTRO_EXTRA]: {
    leftDominant: {
      desc: "Reflective and quiet observer. Prefers depth over breadth, values solitary focus, and listens carefully before offering opinions.",
      strengths: ["Highly analytical and deep thinker", "Excellent active listening", "Low social distractibility"],
      challenges: ["Can appear overly distant or aloof", "Reluctant to voice ideas in fast-paced meetings"],
      impact: "Best for complex research, solitary critical thinking, and structured project delivery."
    },
    rightDominant: {
      desc: "Highly extraverted and actively expressive. Thrives on verbal brainstorming, group energy, and immediate collaboration.",
      strengths: ["Exceptional relationship builder", "Inspirational presence", "Enthusiastic team player"],
      challenges: ["Can dominate conversations", "Prone to distraction and over-sharing"],
      impact: "Superb for client-facing functions, presentation delivery, and group-wide alignment."
    },
    balancedHigh: {
      desc: "Demonstrates 'co-presence' of both Introversion and Extraversion. Highly adaptable; can comfortably lead high-energy verbal sessions, then seamlessly retreat to silent, detailed analytical review.",
      strengths: ["Supreme situational communication", "Versatile social energy", "Comfortable in any setting"],
      challenges: ["May puzzle peers who cannot read their current mood state"],
      impact: "Outstanding for general management, leadership, and cross-functional facilitation."
    },
    balancedLow: {
      desc: "Understated and highly selective communicator. Extremely measured in social energy and expressive outputs.",
      strengths: ["Extremely low friction", "Unassuming observer", "Speaks only when absolutely necessary"],
      challenges: ["May seem detached or unengaged to the team"],
      impact: "Well-suited for quiet operations, back-office reliability, and supportive roles."
    }
  },
  [LuminaScale.EARTH_PICTURE]: {
    leftDominant: {
      desc: "Practical and down-to-earth realist. Relies strictly on proven data, historical benchmarks, and concrete feasibility.",
      strengths: ["Flawless execution of proven methods", "Extremely realistic", "Focuses on immediate delivery"],
      challenges: ["Can be overly resistant to innovative change", "May miss the forest for the trees"],
      impact: "Crucial for risk management, operational delivery, and financial audit routines."
    },
    rightDominant: {
      desc: "Visionary and imaginative big-picture thinker. Highly conceptual, loves exploring abstract strategy and future possibilities.",
      strengths: ["Fosters outstanding strategic vision", "Thrives on creative problem-solving", "Identifies macro market trends"],
      challenges: ["Can neglect critical granular constraints", "May struggle with immediate execution detail"],
      impact: "Outstanding for long-term strategic roadmapping, design labs, and creative direction."
    },
    balancedHigh: {
      desc: "Demonstrates high co-presence in conceptual strategy and practical realism. Can seamlessly translate abstract, high-level corporate visions into concrete, step-by-step technical roadmaps.",
      strengths: ["Bridges visionary thinking with practical execution", "Excellent structural translation", "Pragmatic designer"],
      challenges: ["May take longer to decide due to processing both details and abstractions"],
      impact: "Superb for enterprise architecture, product management, and technical leadership."
    },
    balancedLow: {
      desc: "Highly flexible operational executor who prefers clear, predefined instructions without needing theoretical context.",
      strengths: ["Highly compliant with assigned tasks", "Low cognitive bias", "Straightforward deliverer"],
      challenges: ["May struggle to act if guidelines are completely missing"],
      impact: "Best in straightforward, repeatable operational or assembly-line duties."
    }
  },
  [LuminaScale.OUTCOME_PEOPLE]: {
    leftDominant: {
      desc: "Highly outcome-focused, competitive, and task-driven. Prioritizes raw logic, objective performance, and operational results.",
      strengths: ["Uncompromising performance standards", "Highly logical and direct communicator", "Drives project completion"],
      challenges: ["Can be perceived as harsh or unsympathetic", "Might run over team consensus"],
      impact: "Excellent for turnaround management, contract negotiations, and critical restructuring."
    },
    rightDominant: {
      desc: "Highly people-focused and supportive collaborator. Prioritizes psychological safety, group alignment, and mutual empathy.",
      strengths: ["Exceptional mentor and coach", "Nurtures psychological safety", "Excellent mediator and negotiator"],
      challenges: ["May compromise standards to avoid interpersonal friction", "Struggles with negative feedback"],
      impact: "Crucial for HR, customer success, organizational development, and coaching."
    },
    balancedHigh: {
      desc: "A rare balanced high-performer who can drive uncompromising, aggressive project outcomes while keeping the team's morale and psychological safety extremely high.",
      strengths: ["Tough-minded but warm-hearted", "High-performance team builder", "Exceptional leadership style"],
      challenges: ["Prone to internal tension balancing business needs with human empathy"],
      impact: "Perfect for executive leadership, complex cross-functional teams, and startup scale-ups."
    },
    balancedLow: {
      desc: "Quietly task-oriented, focusing on individual deliverables without engaging in competitive drive or social politics.",
      strengths: ["Low-maintenance contributor", "Quietly productive", "Stays out of corporate drama"],
      challenges: ["May not actively build necessary professional networks"],
      impact: "Great for individual developer roles or independent expert contributions."
    }
  },
  [LuminaScale.DISCIPLINE_ADAPT]: {
    leftDominant: {
      desc: "Extremely disciplined and structured executor. Relies on meticulous processes, checklists, and rigorous planning.",
      strengths: ["Immaculate quality assurance", "Highly predictable delivery", "Superb administrative control"],
      challenges: ["Prone to rigidity when plans must pivot", "Struggles in chaotic, unstructured settings"],
      impact: "Crucial for financial operations, systems engineering, safety compliance, and legal auditing."
    },
    rightDominant: {
      desc: "Highly spontaneous, adaptable, and inspiring. Thrives in changing environments and loves improvising creative solutions.",
      strengths: ["Agile in rapid crises", "Inspirational and flexible in chaos", "Comfortable with high ambiguity"],
      challenges: ["May neglect administrative compliance", "Dislikes rigid schedules and checklist routines"],
      impact: "Superb for high-risk startups, agile environments, and creative client pitch sessions."
    },
    balancedHigh: {
      desc: "Possesses a master level of executive control: maintains immaculate process rigor and planning, yet remains highly receptive and agile to pivot dynamically the instant a crisis hits.",
      strengths: ["Process-disciplined yet completely agile", "Flexible organization expert", "Highly stable executor"],
      challenges: ["May require significant cognitive effort to constantly shift gears"],
      impact: "Perfect for program directors, agile coaches, and high-growth operational leads."
    },
    balancedLow: {
      desc: "Highly fluid and comfortable with ambient work practices without requiring strict structures or rapid pivots.",
      strengths: ["Adapts to normal baseline tempos", "Brings zero administrative fuss", "Accepts broad directives"],
      challenges: ["May appear uninspired or passive in highly active environments"],
      impact: "Best for steady-state maintenance work, backend support, or regular services."
    }
  }
};

export const ENNEAGRAM_SCALE_PROFILES: Record<EnneagramScale, {
  low: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  moderate: { desc: string; strengths: string[]; strengthsDetails?: string; challenges: string[]; impact: string };
  high: { desc: string; strengths: string[]; challenges: string[]; impact: string };
}> = {
  [EnneagramScale.TYPE_1]: {
    low: {
      desc: "Prefers fluid, flexible, or highly adaptive workflows. Often relaxed about exact rules, procedures, and minute details. May occasionally struggle with administrative consistency or deliver disorganized drafts.",
      strengths: ["Highly adaptable in dynamic situations", "Comfortable with rapid pivots", "Less self-critical under stress"],
      challenges: ["Prone to overlooking administrative standards", "Disorganized workspace organization"],
      impact: "Best for highly fluid and agile environments that value speed over strict process conformance."
    },
    moderate: {
      desc: "Pragmatic and balanced. Maintains a healthy level of process rigor and quality control without becoming excessively rigid or demanding absolute perfection.",
      strengths: ["Reliable quality standards", "Reasonable execution expectations"],
      challenges: ["May occasionally hesitate when standards conflict with speed"],
      impact: "Suitable for balanced operational roles and cross-functional product management."
    },
    high: {
      desc: "Intensely detail-oriented, principled, and structured. Driven by a powerful internal voice to maintain meticulous standards, reform errors, and guarantee quality compliance. Highly vulnerable to micromanagement or project fatigue.",
      strengths: ["Immaculate quality assurance", "Unyielding ethical and professional integrity", "Highly systematic planner"],
      challenges: ["Prone to micromanagement or resentment of slower peers", "Rigidity when plans change unexpectedly"],
      impact: "Exceptional for safety critical engineering, rigorous financial auditing, and high-stakes quality control pipelines."
    }
  },
  [EnneagramScale.TYPE_2]: {
    low: {
      desc: "Highly independent, self-reliant, and task-focused. Focuses directly on personal deliverables and performance goals without feeling a subconscious obligation to prioritize peer relationships or seek external appreciation.",
      strengths: ["Excellent personal focus", "Maintains clean professional boundaries", "Low relationship drama"],
      challenges: ["May appear overly independent or unsupportive", "Less active in collaborative peer mentoring"],
      impact: "Ideal for independent developer roles, specialized expert tracks, and pure individual contributor functions."
    },
    moderate: {
      desc: "Collaborative and supportive. Enjoys helping colleagues when possible, but maintains a stable balance with personal performance and boundaries.",
      strengths: ["Constructive team player", "Healthy mutual support"],
      challenges: ["Occasionally hesitates to intervene in peer crises due to workload"],
      impact: "Strong contributor in standard scrum teams and collaborative workforces."
    },
    high: {
      desc: "Highly empathetic, nurturing, and relationship-oriented. Constantly goes out of the way to assist peers and mentor teams. Subconsciously risks overextending or seeking excessive validation to protect their standing.",
      strengths: ["Exceptional mentor and psychological safety builder", "Generous team player", "Superb relationship mediator"],
      challenges: ["Prone to burnout by taking on others' workloads", "Struggles to deliver critical, direct performance feedback"],
      impact: "Excellent for human resources, coaching, customer success management, and organizational development roles."
    }
  },
  [EnneagramScale.TYPE_3]: {
    low: {
      desc: "Authentic, steady, and content. Skeptical of standard corporate self-promotion or status titles. Values personal balance, stability, and depth over competitive speed or high-profile commercial recognition.",
      strengths: ["Exceptional authenticity and groundedness", "Resistant to status anxiety", "Focuses on high long-term quality"],
      challenges: ["May avoid self-promotion or visibility needed for progression", "Can seem to lack competitive ambition"],
      impact: "Superb for back-office reliability, research-heavy roles, and long-term project planning."
    },
    moderate: {
      desc: "Pragmatically driven. Desires recognition and achievements but is unwilling to compromise personal well-being or team collaboration entirely for status.",
      strengths: ["Consistent productivity", "Balanced goal-oriented driver"],
      challenges: ["Can fluctuate in motivation when public praise is missing"],
      impact: "Good for general sales management, team leaders, and operational execution roles."
    },
    high: {
      desc: "Intensely competitive, performance-driven, and status-conscious. Laser-focused on hitting ambitious benchmarks and presenting an image of flawless competence. High risk of burnout due to constant pressure to succeed.",
      strengths: ["Exceptional goal accomplishment speed", "Highly professional personal branding", "Inspirational motivator"],
      challenges: ["Prone to extreme workaholism", "May mask critical project flaws to preserve a successful image"],
      impact: "Highly effective for startup scale-ups, top-line sales quotas, executive acceleration paths, and marketing."
    }
  },
  [EnneagramScale.TYPE_4]: {
    low: {
      desc: "Highly practical, objective, and task-conforming. Prefers standardized procedures and templates over trying to inject personal creative identity or emotional nuance. Comfortable with repeatable operational structures.",
      strengths: ["Extremely consistent operational executor", "Maintains cold logical objectivity", "Comfortable with repetitive duties"],
      challenges: ["May struggle with creative out-of-the-box thinking", "Can appear uninspired or robotic"],
      impact: "Best for steady-state services, mass deployment roles, and highly structured technical operations."
    },
    moderate: {
      desc: "Appreciates personal innovation and design but easily balances it with operational standards and efficiency requirements.",
      strengths: ["Balanced designer", "Practical problem-solver with subtle style"],
      challenges: ["May struggle to decide when custom design conflicts with speed"],
      impact: "Suitable for frontend engineers, UI/UX generalists, and technical writers."
    },
    high: {
      desc: "Highly creative, expressive, and individualistic. Deeply desires to make a unique, artistic, or strategic impact. Sensitive to cold, transactional, or robotic corporate cultures.",
      strengths: ["Outstanding creative conceptual vision", "Injects genuine originality and depth", "Deeply intuitive researcher"],
      challenges: ["Can take professional feedback personally", "Struggles with rigid, repetitive routine administration"],
      impact: "Superb for product design, creative direction, brand planning, and pioneering innovative solution design."
    }
  },
  [EnneagramScale.TYPE_5]: {
    low: {
      desc: "Highly collaborative, communicative, and generalist. Prefers immediate discussion, group ideation workshops, and shared responsibilities over spending hours in solitary research-analysis.",
      strengths: ["Excellent real-time group brainstormer", "Broad generalist knowledge", "Low friction in open-plan offices"],
      challenges: ["Can make decisions without sufficient deep investigation", "Prone to cognitive distraction"],
      impact: "Great for quick cross-functional coordination, high-interaction Scrum team dynamics, and agile operations."
    },
    moderate: {
      desc: "Intellectually balanced. Enjoys diving deep into analysis but is fully capable of collaborating, sharing knowledge, and presenting to stakeholders.",
      strengths: ["Pragmatic analyst", "Communicates complex technical findings easily"],
      challenges: ["Needs periodic scheduled deep-focus blocks to avoid distraction"],
      impact: "Highly effective for business intelligence, systems engineering, and consulting."
    },
    high: {
      desc: "Intensely analytical, focused, and intellectually self-reliant. Thrives on quiet, uninterrupted specialized research. Prone to hoarding information or retreating into isolation under heavy organizational stress.",
      strengths: ["Incredible depth of technical and conceptual expertise", "Highly logical and objective analyst", "Independent problem-solver"],
      challenges: ["Can detach from team collaboration", "May suffer from analysis paralysis before deploying code"],
      impact: "Exceptional for core backend architecture, deep data science, cryptography, and complex expert specialist tracks."
    }
  },
  [EnneagramScale.TYPE_6]: {
    low: {
      desc: "Highly independent, risk-tolerant, and comfortable with high levels of ambiguity. Relies on personal instinct and operates with full composure without requiring standard operating procedures or safety nets.",
      strengths: ["Bold decision-making in high uncertainty", "Unbothered by lack of guidelines", "Extremely comfortable taking risks"],
      challenges: ["May ignore critical risk guardrails", "Can resist official oversight or compliance structures"],
      impact: "Outstanding for high-growth startups, speculative venture creation, and high-uncertainty field environments."
    },
    moderate: {
      desc: "Pragmatic risk manager. Balances vigilance with practical action, aligning with procedures without becoming dependent on constant validation.",
      strengths: ["Sound risk-benefit assessment", "Reliable organizational citizen"],
      challenges: ["May slow down slightly when compliance procedures are unclear"],
      impact: "Strongly suited for core systems engineering, standard auditing, and operations management."
    },
    high: {
      desc: "Extremely risk-conscious, loyal, and proactive about threat prevention. Constantly anticipates project pitfalls and maps out emergency workarounds. Seeks strong leadership consensus or procedural backing to operate confidently.",
      strengths: ["Exceptional predictive disaster prevention", "Extremely loyal and dependable", "Rigorous contingency planner"],
      challenges: ["Can delay progress due to high safety anxiety", "Might be perceived as defensive or pessimistic under stress"],
      impact: "Crucial for corporate compliance, cybersecurity, emergency response protocols, and quality assurance."
    }
  },
  [EnneagramScale.TYPE_7]: {
    low: {
      desc: "Highly focused, persistent, and organized. Extremely comfortable executing long-term, routine operational tasks without needing constant novelty, change, or cognitive stimulation.",
      strengths: ["Outstanding operational endurance", "High patience for repetitive details", "Immaculate routine reliability"],
      challenges: ["Can resist sudden disruptive shifts in plans", "May struggle to generate wild creative options"],
      impact: "Crucial for critical, long-term steady-state system maintenance, daily operations, and high-focus engineering tasks."
    },
    moderate: {
      desc: "Adaptably creative. Enjoys brainstorming and starting new initiatives, but possesses the necessary discipline to follow through and complete tasks.",
      strengths: ["Versatile project builder", "Balanced approach to innovation"],
      challenges: ["Can feel slightly restless during exceptionally long, slow administrative cycles"],
      impact: "Ideal for full-stack product engineering, customer onboarding, and dynamic project roles."
    },
    high: {
      desc: "Extremely optimistic, energetic, and versatile. Natural catalyst for brainstorming and pioneering new initiatives. Dislikes rigid administrative checks or repetitive operational tasks, which can lead to low follow-through.",
      strengths: ["Exceptional rapid concept generator", "Radiates inspiring positive energy", "Excellent pivot capabilities in crises"],
      challenges: ["Prone to over-committing and under-delivering on boring details", "Easily bored by routine admin tasks"],
      impact: "Superb for early-stage conceptual development, strategic research labs, and inspirational client pitching."
    }
  },
  [EnneagramScale.TYPE_8]: {
    low: {
      desc: "Gentle, highly cooperative, and non-confrontational. Prefers a supportive, back-row stance, choosing to let others drive strategy and lead, avoiding direct conflict or strong displays of dominance.",
      strengths: ["Outstanding team supporter", "Promotes extreme team harmony", "Very low personal ego or political agenda"],
      challenges: ["May hesitate to stand up for themselves or their ideas", "Can accept unfavorable terms to avoid conflict"],
      impact: "Excellent for highly collaborative, flat teams and quiet supportive execution environments."
    },
    moderate: {
      desc: "Pragmatic leader. Capable of asserting authority and giving direct feedback when necessary, but values diplomatic consensus and team consultation.",
      strengths: ["Balanced, consultative leadership", "Direct but respectful communicator"],
      challenges: ["Can delay taking hard, unpopular actions to avoid team friction"],
      impact: "Strongly suited for engineering management, scrum masters, and department heads."
    },
    high: {
      desc: "Intensely commanding, decisive, and protective. Takes charge of unstructured, chaotic, or weak-led situations immediately. Values direct, blunt, and honest confrontation, but can easily be perceived as domineering or aggressive.",
      strengths: ["Fearless decision-maker under extreme pressure", "Champions and protects their team fiercely", "Drives raw execution speed"],
      challenges: ["Can bypass standard corporate processes or override peers", "Low tolerance for perceived weakness or hesitation"],
      impact: "Superb for high-stakes turnaround management, crisis resolution, and executive escalation paths."
    }
  },
  [EnneagramScale.TYPE_9]: {
    low: {
      desc: "highly active, candid, and comfortable with productive friction. Freely raises controversial arguments and triggers constructive conflict to resolve hidden operational issues or team stagnation.",
      strengths: ["Fearless in initiating healthy debate", "Drives active operational resolution", "Low complacency"],
      challenges: ["Can occasionally trigger unnecessary team friction", "May exhaust peers with constant challenges"],
      impact: "Excellent for internal audit roles, agile transformation, and operational optimization projects."
    },
    moderate: {
      desc: "Diplomatic and cooperative. Prefers team peace and consensus, but will actively step up to address disagreements or hard operational blockages.",
      strengths: ["Excellent department mediator", "Stable, calming workspace anchor"],
      challenges: ["May occasionally choose a soft solution when a tough stance is required"],
      impact: "Highly suited for cross-functional facilitation and partner relations."
    },
    high: {
      desc: "Deeply diplomatic, harmonizing, and conflict-averse. Natural mediator who builds broad consensus and keeps the team climate extremely calm. Prone to passive-aggressive procrastination or downplaying critical operational bottlenecks.",
      strengths: ["Outstanding consensus builder and team mediator", "Maintains an exceptionally workplace climate", "Highly stable and patient under stress"],
      challenges: ["Prone to avoiding critical, difficult operational confrontation", "May procrastinate on delivering negative reports"],
      impact: "Superb for partnership facilitation, long-term customer success, consensus-driven HR, and public relations."
    }
  }
};

export const BELBIN_SCALE_PROFILES: Record<BelbinScale, {
  low: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  moderate: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  high: { desc: string; strengths: string[]; challenges: string[]; impact: string };
}> = {
  [BelbinScale.PLANT]: {
    low: {
      desc: "Relies on standard, established methods. Prefers implementing solid, existing systems rather than inventing unconventional approaches from scratch.",
      strengths: ["Extremely practical", "Fosters operational stability", "Grounded in reality"],
      challenges: ["May struggle with complex, ambiguous problems", "Reluctant to try unproven ideas"],
      impact: "Best in highly structured operational and delivery-focused roles where inventive solutions are less critical."
    },
    moderate: {
      desc: "Enjoys creative problem-solving when needed. Open to imaginative ideas, balancing standard protocols with tactical creativity.",
      strengths: ["Adaptable problem solver", "Pragmatic designer", "Reasonably open to change"],
      challenges: ["Can struggle to champion very radical change alone", "May rely on existing ideas first"],
      impact: "Highly versatile across general management, product consulting, and system engineering roles."
    },
    high: {
      desc: "Highly creative, innovative, and unorthodox. Thrives on inventing clever, free-thinking solutions to seemingly unsolvable obstacles.",
      strengths: ["Exceptional imagination", "Out-of-the-box breakthrough thinking", "Solves highly complex issues"],
      challenges: ["Can ignore practical details or rules", "Might be too preoccupied to communicate effectively", "Can be sensitive to criticism of their ideas"],
      impact: "Critical for research & development, strategic turnarounds, innovative product design, and strategic advisory."
    }
  },
  [BelbinScale.RESOURCE_INVESTIGATOR]: {
    low: {
      desc: "Maintains a close, quiet internal focus. Prefers executing tasks within known boundaries rather than networking or exploring outside opportunities.",
      strengths: ["Deep execution focus", "Saves energy by minimizing distractions", "Protects proprietary work"],
      challenges: ["May fail to spot outside competitive opportunities", "Slower to initiate external partnerships"],
      impact: "Outstanding for quiet focus, technical research, and specialized back-office delivery."
    },
    moderate: {
      desc: "Enjoys occasional networking and collaboration. Explores external options when instructed but prefers working inside established project boundaries.",
      strengths: ["Selective networker", "Good internal communicator", "Balances focus with collaboration"],
      challenges: ["May hesitate in unfamiliar outward-facing client environments"],
      impact: "Suited for cross-functional management, standard business development, and team coordination."
    },
    high: {
      desc: "Extremely outgoing, enthusiastic, and curious. A master of identifying opportunities, building external networks, and bringing vital assets back to the team.",
      strengths: ["Unbounded enthusiasm", "Excellent external brand ambassador", "Finds resources and opportunities effortlessly"],
      challenges: ["Can lose momentum once initial excitement fades", "Might over-promise on behalf of the team", "Can be easily distracted"],
      impact: "Superb for enterprise sales, public relations, strategic business development, and strategic partnerships."
    }
  },
  [BelbinScale.COORDINATOR]: {
    low: {
      desc: "Prefers working as a specialist or peer contributor. Comfortable with self-direction but reluctant to chair discussions, clarify team goals, or delegate to others.",
      strengths: ["Highly self-reliant", "Collaborates as an equal", "Avoids political or structural hierarchy"],
      challenges: ["Can struggle to organize others' efforts", "May allow goals to become muddy"],
      impact: "Best in independent specialized contributor or peer-collaborative technical roles."
    },
    moderate: {
      desc: "Capable of coordinating team goals and delegating assignments, balancing direct steering with equal contribution.",
      strengths: ["Democratic facilitator", "Respects team autonomy", "Maintains baseline structure"],
      challenges: ["May hesitate to assert authority during tight or chaotic situations"],
      impact: "Excellent for project management, cross-functional engineering leads, and scrum masters."
    },
    high: {
      desc: "Mature, confident, and a natural facilitator. Instantly clarifies group goals, guides team decision-making, and delegates work efficiently to maximize team talent.",
      strengths: ["Promotes cooperative decision-making", "Discovers and mobilizes team strengths", "Maintains clear objective focus"],
      challenges: ["Can be perceived as manipulative or controlling", "May delegate away too much of their own workload", "Can overshadow quiet experts"],
      impact: "Exceptional for executive management, team directorship, agile delivery leadership, and board chairs."
    }
  },
  [BelbinScale.SHAPER]: {
    low: {
      desc: "Enjoys quiet, cooperative, and conflict-free execution. Avoids pushing others aggressively and prefers maintaining a calm, steady rhythm.",
      strengths: ["Easy-going and non-threatening", "Promotes a peaceful working environment", "Consistent and steady"],
      challenges: ["May lack urgency in critical deadlines", "Can tolerate low standards to avoid tension"],
      impact: "Excellent for stable, routine-oriented departments, patient customer service, or high-harmony team settings."
    },
    moderate: {
      desc: "Assertive when necessary. Drives performance when deadlines approach while respecting colleagues' comfort levels.",
      strengths: ["Pragmatic driver", "Maintains good pacing", "Asserts in a balanced way"],
      challenges: ["Can let momentum slip under heavy, prolonged resistance"],
      impact: "Highly versatile for operations management, product team leadership, and standard department supervision."
    },
    high: {
      desc: "Challenging, dynamic, and intensely driven. Thrives on pressure, acts as a catalyst for rapid progress, and has the courage to overcome deep-seated obstacles.",
      strengths: ["Fearless driver of results", "Injects vital energy and urgency", "Overcomes bureaucratic friction and complacency"],
      challenges: ["Can easily offend or bruise colleagues' feelings", "May display impatience or irritability", "Can provoke unnecessary conflict"],
      impact: "Ideal for fast-growth startups, high-risk strategic implementations, emergency turnaround projects, and high-pressure sales."
    }
  },
  [BelbinScale.MONITOR_EVALUATOR]: {
    low: {
      desc: "Relies on optimistic, rapid intuition or emotional resonance. Prefers moving fast on exciting ideas rather than performing detailed strategic risk assessments.",
      strengths: ["Highly intuitive and fast-acting", "Inspirational and positive", "Enthusiastic about novelty"],
      challenges: ["Can commit to flawed or impractical plans", "Prone to unmitigated risk exposure"],
      impact: "Thrives in fast-paced brainstorming, early prototyping, and highly optimistic creative/arts environments."
    },
    moderate: {
      desc: "Balances logical calculation with subjective intuition. Reasonably discerning when evaluating proposals, using data to back up decisions.",
      strengths: ["Pragmatic decision-maker", "Constructively critical", "Balances risk with opportunity"],
      challenges: ["May overlook subtle logical inconsistencies under tight timelines"],
      impact: "Solid for product managers, finance operations, and engineering leads."
    },
    high: {
      desc: "Dispassionate, objective, and analytical. Processes all angles thoroughly, remains insulated from emotional hype, and judges alternative strategies with extreme accuracy.",
      strengths: ["Sober and highly discerning", "Spotless logic and strategic foresight", "Prevents catastrophic project failures"],
      challenges: ["Can act as a wet blanket on team morale", "May suffer from analysis paralysis", "Can seem uninspiring or overly skeptical"],
      impact: "Critical for risk management, strategic auditing, compliance, investment research, and long-term enterprise architecture."
    }
  },
  [BelbinScale.TEAMWORKER]: {
    low: {
      desc: "Direct, independent, and completely results-focused. Prefers direct task confrontation over negotiating interpersonal relations or maintaining group harmony.",
      strengths: ["Unsentimental focus on targets", "Highly independent worker", "Unbothered by workplace politics"],
      challenges: ["Can cause interpersonal tension or friction", "May overlook colleagues' burnout"],
      impact: "Suited for independent sales, hard audits, isolated technical writing, or individual performance roles."
    },
    moderate: {
      desc: "Cooperative and helpful in standard team settings. Values solid relationships and works to prevent major friction, though keeps primary focus on objectives.",
      strengths: ["Reliable team collaborator", "Constructive colleague", "Sufficiently diplomatic"],
      challenges: ["May hesitate to step in and resolve complex emotional crises between peers"],
      impact: "Thrives in almost all cross-functional corporate, technology, and service roles."
    },
    high: {
      desc: "Co-operative, perceptive, and highly diplomatic. Listens deeply to team members, defuses hidden friction, and works tirelessly to support collective morale.",
      strengths: ["Unmatched emotional intelligence", "Fosters absolute psychological safety", "Excellent active listener and bridge-builder"],
      challenges: ["May struggle with indecisiveness in crises", "Dislikes direct, constructive confrontation", "Can compromise efficiency for harmony"],
      impact: "Crucial for high-stress collaborative projects, human resources, organizational change, and relationship management."
    }
  },
  [BelbinScale.IMPLEMENTER]: {
    low: {
      desc: "Highly fluid, spontaneous, and unstructured. Enjoys abstract brainstorming and flexible routines rather than being bound to a rigid procedural schedule.",
      strengths: ["Highly adaptable to sudden shifts", "Enjoys unstructured discovery", "Spontaneous and creative"],
      challenges: ["May struggle to turn ideas into systematic work", "Prone to disorganized delivery"],
      impact: "Excellent for creative brainstorms, chaotic startup ideation, or highly unpredictable field operations."
    },
    moderate: {
      desc: "Pragmatic and reasonably organized. Capable of drafting plans and following schedules, balancing structure with flexibility.",
      strengths: ["Balanced planner", "Reliable contributor", "Adaptable to procedure"],
      challenges: ["May let administrative details slide when multitasking gets overwhelming"],
      impact: "Highly suited for product management, agile operations, and standard corporate delivery."
    },
    high: {
      desc: "Practical, systematic, and highly efficient. Translates complex concepts or vague visions into step-by-step checklists, flowcharts, and operational systems.",
      strengths: ["Absolute reliability and execution", "Brings order to complete chaos", "Thrives on turning ideas into action"],
      challenges: ["Can be inflexible in the face of sudden change", "Resistant to unproven or abstract theories", "Slow to alter established routines"],
      impact: "Invaluable for operations directors, project management offices, system engineering, and logistics planning."
    }
  },
  [BelbinScale.COMPLETER_FINISHER]: {
    low: {
      desc: "Focuses on the big picture and rapid execution. Comfortable delivering drafts or approximate results to maintain momentum.",
      strengths: ["Very fast execution speeds", "Avoids sweat-the-small-stuff delay", "Stays big-picture oriented"],
      challenges: ["May submit work with minor errors or typos", "Can overlook critical safety or legal gaps"],
      impact: "Best in rapid prototyping, brainstorming, fast-moving sales, or high-velocity environments where perfection is secondary."
    },
    moderate: {
      desc: "Values quality and attempts to deliver error-free work, balancing precise inspection with fast delivery timelines.",
      strengths: ["Good eye for quality", "Meets baseline deadlines reliably", "Organized and diligent"],
      challenges: ["Can miss deep hidden errors when rushed under extreme pressure"],
      impact: "Strong for general engineering, product consulting, and standard business operations."
    },
    high: {
      desc: "Painstaking, conscientious, and precise. Driven by extreme standards of quality to double-check every detail, search out tiny gaps, and ensure perfect delivery.",
      strengths: ["Flawless attention to detail", "Guarantees zero typos or technical omissions", "Intense, self-imposed commitment to delivery dates"],
      challenges: ["Can be excessively anxious about details", "May struggle to delegate work to others", "Can miss deadlines due to perfectionist delays"],
      impact: "Essential for quality assurance, high-security software development, legal compliance, medical engineering, and financial editing."
    }
  }
};

export const MBTI_SCALE_PROFILES: Record<MbtiScale, {
  low: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  moderate: { desc: string; strengths: string[]; challenges: string[]; impact: string };
  high: { desc: string; strengths: string[]; challenges: string[]; impact: string };
}> = {
  [MbtiScale.EI]: {
    low: {
      desc: "Strong preference for Introversion (I). Recharges in quiet reflection, values deep focus, and processes thoughts internally.",
      strengths: ["Deep, uninterrupted focus", "Careful, deliberate communication", "Exceptional active listening skills"],
      challenges: ["May hesitate to share critical opinions in groups", "Can be perceived as aloof or hard to read"],
      impact: "Superb for highly detailed research, specialized technical development, or any deep, isolated problem-solving role."
    },
    moderate: {
      desc: "Balanced preference for both Extraversion and Introversion. Able to adapt easily to social/team settings while still valuing deep solo work.",
      strengths: ["Highly versatile social style", "Balances collaboration with focused execution", "Adapts tone and presence to the situation"],
      challenges: ["Can struggle with extreme social overstimulation or prolonged isolation"],
      impact: "Excellent for cross-functional facilitation, project management, and relationship management roles."
    },
    high: {
      desc: "Strong preference for Extraversion (E). Recharges in active social environments, enjoys immediate collaboration, and processes thoughts out loud.",
      strengths: ["High enthusiasm and communicative energy", "Natural networker and team connector", "Quick to initiate interactions and voice ideas"],
      challenges: ["Can overwhelm quiet experts in discussions", "May speak or act before fully thinking things through"],
      impact: "Ideal for fast-paced outward-facing environments, client management, business development, and public relations."
    }
  },
  [MbtiScale.SN]: {
    low: {
      desc: "Strong preference for Intuition (N). Focuses on abstract patterns, future possibilities, creative insights, and long-term vision.",
      strengths: ["Visionary and highly imaginative thinking", "Reads between the lines to detect hidden connections", "Natural champion for innovative transformation"],
      challenges: ["Can lose sight of immediate operational realities", "Might ignore critical, practical details"],
      impact: "Crucial for strategic long-term planning, product research, creative direction, and design advisory."
    },
    moderate: {
      desc: "Balanced preference for Sensing and Intuition. Adept at seeing both the granular facts and the broader strategic picture.",
      strengths: ["Connects daily details to overarching goals", "Balances creative theories with concrete data", "Pragmatic problem solver"],
      challenges: ["May experience tension when forced to choose between practical execution and conceptual design"],
      impact: "Thrives in complex middle-management, product management, and systems consulting roles."
    },
    high: {
      desc: "Strong preference for Sensing (S). Focuses on concrete, real-world facts, immediate practical realities, and proven procedures.",
      strengths: ["Flawless attention to practical details", "Extremely realistic and grounded execution style", "Relies heavily on verifiable facts and proven experience"],
      challenges: ["May resist new or unproven creative concepts", "Can struggle in highly ambiguous, abstract environments"],
      impact: "Exceptional for operational delivery, quality control, accounting, project coordination, and logistics."
    }
  },
  [MbtiScale.TF]: {
    low: {
      desc: "Strong preference for Feeling (F). Prioritizes team harmony, personal values, empathy, and the emotional impact of decisions on others.",
      strengths: ["Creates high psychological safety and trust", "Highly empathetic and emotionally intelligent", "Excellent active listener and mediator"],
      challenges: ["May compromise operational efficiency for interpersonal harmony", "Avoids constructive, necessary confrontations"],
      impact: "Essential for human resource management, team health consulting, customer success, and partner success."
    },
    moderate: {
      desc: "Balanced preference for Thinking and Feeling. Balances objective analytical logic with deep personal empathy.",
      strengths: ["Makes decisions that are logically sound and human-centric", "Highly empathetic yet firmly objective", "Pragmatic mediator"],
      challenges: ["Can feel torn under heavy pressure when logical constraints hurt team morale"],
      impact: "Outstanding for cross-functional engineering leads, operations directors, and scrum masters."
    },
    high: {
      desc: "Strong preference for Thinking (T). Prioritizes objective logical analysis, cold consistency, and factual integrity.",
      strengths: ["Clear, unemotional analytical reasoning", "Unbiased decision-making based on pure logic", "Superb at identifying system bottlenecks and flaws"],
      challenges: ["Can be perceived as blunt, cold, or insensitive", "Might overlook human-centric factors in decision frameworks"],
      impact: "Critical for risk assessment, compliance, financial analysis, investment reviews, and complex system auditing."
    }
  },
  [MbtiScale.JP]: {
    low: {
      desc: "Strong preference for Perceiving (P). Favors flexible, open-ended environments, spontaneity, and adaptable schedules.",
      strengths: ["Highly adaptable to sudden changes or crises", "Enjoys organic, open-ended exploration", "Spontaneous and creative under pressure"],
      challenges: ["Can struggle with structured routines or early deadlines", "Prone to procrastination or leaving issues unresolved"],
      impact: "Excellent for rapid-prototyping, highly dynamic fields, creative startup environments, or crisis response."
    },
    moderate: {
      desc: "Balanced preference for Judging and Perceiving. Appreciates structural guidelines but stays highly flexible to change.",
      strengths: ["Reliable planner who can pivot on demand", "Organized yet comfortable with ambiguity", "Practical and adaptable"],
      challenges: ["May feel frustrated in extreme chaos or overly rigid corporate environments"],
      impact: "Highly suited for product consultants, agile program managers, and general business operators."
    },
    high: {
      desc: "Strong preference for Judging (J). Favors structure, detailed timelines, checklists, and prompt closure of goals.",
      strengths: ["Highly organized and goal-driven execution", "Drafts pristine operational plans and meets deadlines", "Brings absolute order, clarity, and closure to projects"],
      challenges: ["Can feel highly anxious or rigid when plans are disrupted", "May rush decisions to seek premature closure"],
      impact: "Ideal for PMO directors, engineering launch coordinators, logistics planning, and operational command."
    }
  }
};

// Map consistent check items for HDS Coherence
const HDS_COHERENCE_PAIRS = [
  { id1: 1, id2: 11, samePolarity: false },   // Exc: gets easily frustrated vs patient/consistent
  { id1: 17, id2: 22, samePolarity: false },  // Ske: suspicious of motives vs trust colleagues
  { id1: 32, id2: 35, samePolarity: false },  // Cau: avoid risk/miss opportunity vs comfortable taking uncalculated risk
  { id1: 49, id2: 53, samePolarity: false },  // Res: rarely share feelings vs socialize daily
  { id1: 62, id2: 66, samePolarity: false },  // Lei: privately disagree vs voice disagreements directly
  { id1: 77, id2: 83, samePolarity: false },  // Bol: superior strategic skills vs value colleague input
  { id1: 94, id2: 98, samePolarity: false },  // Mis: thrive on risk vs carefully evaluate consequences
  { id1: 107, id2: 110, samePolarity: false }, // Col: center of attention vs listen quietly
  { id1: 124, id2: 125, samePolarity: false }, // Ima: abstract visionary vs practical solutions
  { id1: 137, id2: 140, samePolarity: false }, // Dil: cannot tolerate minor errors vs comfortable submitting draft
  { id1: 153, id2: 156, samePolarity: false }  // Dut: obtain supervisor approval vs comfortable deciding on own
];

export function calculateScores(responses: UserResponse[], assessmentType: 'HPI' | 'HDS' | 'MVPI' | 'NEOPI' | 'HEXACO' | 'SAVILLE' | 'PF16' | 'CPI' | 'OPQ32' | 'BIRKMAN' | 'FACET5' | 'LUMINA' | 'ENNEAGRAM' | 'BELBIN' | 'MBTI' = 'HPI'): FullAssessmentReport {
  const isHpi = assessmentType === 'HPI';
  const isHds = assessmentType === 'HDS';
  const isMvpi = assessmentType === 'MVPI';
  const isNeopi = assessmentType === 'NEOPI';
  const isHexaco = assessmentType === 'HEXACO';
  const isSaville = assessmentType === 'SAVILLE';
  const isPf16 = assessmentType === 'PF16';
  const isCpi = assessmentType === 'CPI';
  const isOpq32 = assessmentType === 'OPQ32';
  const isBirkman = assessmentType === 'BIRKMAN';
  const isFacet5 = assessmentType === 'FACET5';
  const isLumina = assessmentType === 'LUMINA';
  const isEnneagram = assessmentType === 'ENNEAGRAM';
  const isBelbin = assessmentType === 'BELBIN';
  const isMbti = assessmentType === 'MBTI';

  let statements: any[];
  let scales: string[];
  let profiles: any;
  let coherencePairs: any[] = [];

  if (isHpi) {
    statements = HPI_STATEMENTS;
    scales = Object.values(HpiScale);
    profiles = HPI_SCALE_PROFILES;
    coherencePairs = HPI_COHERENCE_PAIRS;
  } else if (isHds) {
    statements = HDS_STATEMENTS;
    scales = Object.values(HdsScale);
    profiles = HDS_SCALE_PROFILES;
    coherencePairs = HDS_COHERENCE_PAIRS;
  } else if (isMvpi) {
    statements = MVPI_STATEMENTS;
    scales = Object.values(MvpiScale);
    profiles = MVPI_SCALE_PROFILES;
    coherencePairs = [];
  } else if (isNeopi) {
    statements = NEO_STATEMENTS;
    scales = Object.values(NeopiScale);
    profiles = NEOPI_SCALE_PROFILES;
    coherencePairs = [];
  } else if (isHexaco) {
    statements = HEXACO_STATEMENTS;
    scales = Object.values(HexacoScale);
    profiles = HEXACO_SCALE_PROFILES;
    coherencePairs = [];
  } else if (isSaville) {
    statements = SAVILLE_STATEMENTS;
    scales = Object.values(SavilleScale);
    profiles = SAVILLE_SCALE_PROFILES;
    coherencePairs = [];
  } else if (isPf16) {
    statements = PF16_STATEMENTS;
    scales = Object.values(Pf16Scale);
    profiles = PF16_SCALE_PROFILES;
    coherencePairs = [];
  } else if (isCpi) {
    statements = CPI_STATEMENTS;
    scales = Object.values(CpiScale);
    profiles = CPI_SCALE_PROFILES;
    coherencePairs = [];
  } else if (isOpq32) {
    statements = [];
    scales = Object.values(OpqScale);
    profiles = OPQ_SCALE_PROFILES;
    coherencePairs = [];
  } else if (isBirkman) {
    statements = [];
    scales = Object.values(BirkmanScale);
    profiles = BIRKMAN_SCALE_PROFILES;
    coherencePairs = [];
  } else if (isFacet5) {
    statements = [];
    scales = Object.values(Facet5Scale);
    profiles = FACET5_SCALE_PROFILES;
    coherencePairs = [];
  } else if (isLumina) {
    statements = [];
    scales = Object.values(LuminaScale);
    profiles = LUMINA_SCALE_PROFILES;
    coherencePairs = [];
  } else if (isEnneagram) {
    statements = ENNEAGRAM_STATEMENTS;
    scales = Object.values(EnneagramScale);
    profiles = ENNEAGRAM_SCALE_PROFILES;
    coherencePairs = [];
  } else if (isBelbin) {
    statements = [];
    scales = Object.values(BelbinScale);
    profiles = BELBIN_SCALE_PROFILES;
    coherencePairs = [];
  } else {
    statements = MBTI_STATEMENTS;
    scales = Object.values(MbtiScale);
    profiles = MBTI_SCALE_PROFILES;
    coherencePairs = [];
  }

  // 1. Initialise scale aggregations
  const rawScores: Record<string, number> = {};
  const scaleTotals: Record<string, number> = {};
  const hicScores: Record<string, Record<string, { scored: number; total: number }>> = {};

  scales.forEach(scale => {
    rawScores[scale] = 0;
    scaleTotals[scale] = 0;
    hicScores[scale] = {};
  });

  // Maps statement ID to user's response
  const responseMap = new Map<number, boolean>();
  const responseLikertMap = new Map<number, number>();
  responses.forEach(r => {
    if (r.agree !== undefined) responseMap.set(r.statementId, r.agree);
    if (r.likertValue !== undefined) responseLikertMap.set(r.statementId, r.likertValue);
  });

  // Process answers
  statements.forEach(statement => {
    if (isNeopi || isHexaco || isSaville || isPf16 || isEnneagram || isMbti) {
      const likertValue = responseLikertMap.get(statement.id);
      if (likertValue === undefined) return; // Answer missing

      const maxOption = isPf16 ? 3 : 5;

      // Reverse scoring for Likert Scale (alternate-row dynamic inversion filter)
      let scoredPoint = statement.reverseScored ? ((maxOption + 1) - likertValue) : likertValue;

      // Apply ipsative tiebreaker adjustments if present for Saville Wave
      if (isSaville) {
        const rObj = responses.find(r => r.statementId === statement.id);
        if (rObj && rObj.ipsativeRank !== undefined) {
          if (rObj.ipsativeRank === 1) scoredPoint += 0.8;
          else if (rObj.ipsativeRank === 2) scoredPoint += 0.3;
          else if (rObj.ipsativeRank === 3) scoredPoint -= 0.2;
          else if (rObj.ipsativeRank >= 4) scoredPoint -= 0.6;
        }
      }
      
      rawScores[statement.scale] += scoredPoint;
      scaleTotals[statement.scale] += maxOption; // Max score per statement

      // Subscale/facet tracking
      const scaleHics = hicScores[statement.scale];
      if (!scaleHics[statement.subscale]) {
        scaleHics[statement.subscale] = { scored: 0, total: 0 };
      }
      scaleHics[statement.subscale].scored += scoredPoint;
      scaleHics[statement.subscale].total += maxOption;
    } else {
      const userAgree = responseMap.get(statement.id);
      if (userAgree === undefined) return; // Answer missing

      // A correct/high-trait answer is:
      // Agree for normal statement (true === true), OR Disagree for reverseScored (false === true)
      const scoredPoint = statement.reverseScored ? (!userAgree) : userAgree;
      
      rawScores[statement.scale] += scoredPoint ? 1 : 0;
      scaleTotals[statement.scale] += 1;

      // HIC tracking
      const scaleHics = hicScores[statement.scale];
      if (!scaleHics[statement.subscale]) {
        scaleHics[statement.subscale] = { scored: 0, total: 0 };
      }
      scaleHics[statement.subscale].scored += scoredPoint ? 1 : 0;
      scaleHics[statement.subscale].total += 1;
    }
  });

  // Custom OPQ32 ipsative scoring
  if (isOpq32) {
    OPQ_STATEMENTS.forEach(group => {
      const resp = responses.find(r => r.statementId === 9500 + group.id);
      group.statements.forEach(statement => {
        let points = 1; // Default/neutral choice
        if (resp) {
          if (resp.opqMostId === statement.id) points = 2;
          else if (resp.opqLeastId === statement.id) points = 0;
        }
        
        rawScores[statement.scale] = (rawScores[statement.scale] || 0) + points;
        scaleTotals[statement.scale] = (scaleTotals[statement.scale] || 0) + 2;

        if (!hicScores[statement.scale]) {
          hicScores[statement.scale] = {};
        }
        const scaleHics = hicScores[statement.scale];
        if (!scaleHics[statement.subscale]) {
          scaleHics[statement.subscale] = { scored: 0, total: 0 };
        }
        scaleHics[statement.subscale].scored += points;
        scaleHics[statement.subscale].total += 2;
      });
    });
  }

  // Custom Birkman perspective scoring
  if (isBirkman) {
    BIRKMAN_STATEMENTS.forEach(statement => {
      const respA = responses.find(r => r.statementId === statement.id && r.birkmanContext === 'A');
      const respB = responses.find(r => r.statementId === statement.id && r.birkmanContext === 'B');

      const pointsA = respA?.agree ? 1 : 0;
      const pointsB = respB?.agree ? 1 : 0;

      rawScores[statement.scale] = (rawScores[statement.scale] || 0) + pointsA + pointsB;
      scaleTotals[statement.scale] = (scaleTotals[statement.scale] || 0) + 2;

      if (!hicScores[statement.scale]) {
        hicScores[statement.scale] = {};
      }
      const scaleHics = hicScores[statement.scale];
      
      const subscaleAName = "Usual Behavior (Context A)";
      if (!scaleHics[subscaleAName]) {
        scaleHics[subscaleAName] = { scored: 0, total: 0 };
      }
      scaleHics[subscaleAName].scored += pointsA;
      scaleHics[subscaleAName].total += 1;

      const subscaleBName = "Expectation / Need (Context B)";
      if (!scaleHics[subscaleBName]) {
        scaleHics[subscaleBName] = { scored: 0, total: 0 };
      }
      scaleHics[subscaleBName].scored += pointsB;
      scaleHics[subscaleBName].total += 1;
    });
  }

  // Custom Facet5 continuous scoring
  if (isFacet5) {
    FACET5_STATEMENTS.forEach(statement => {
      const resp = responses.find(r => r.statementId === statement.id);
      const value = resp?.facet5Value !== undefined ? resp.facet5Value : 50; // default to 50 (balanced)

      rawScores[statement.scale] = (rawScores[statement.scale] || 0) + value;
      scaleTotals[statement.scale] = (scaleTotals[statement.scale] || 0) + 100;

      if (!hicScores[statement.scale]) {
        hicScores[statement.scale] = {};
      }
      const scaleHics = hicScores[statement.scale];
      if (!scaleHics[statement.subscale]) {
        scaleHics[statement.subscale] = { scored: 0, total: 0 };
      }
      scaleHics[statement.subscale].scored += value;
      scaleHics[statement.subscale].total += 100;
    });
  }

  // Custom Lumina Spark continuous scoring
  if (isLumina) {
    LUMINA_STATEMENTS.forEach(statement => {
      const resp = responses.find(r => r.statementId === statement.id);
      const leftVal = resp?.luminaLeftValue !== undefined ? resp.luminaLeftValue : 50;
      const rightVal = resp?.luminaRightValue !== undefined ? resp.luminaRightValue : 50;

      // Overall scale score is the average of left and right traits (reflects overall dynamic volume)
      rawScores[statement.scale] = (rawScores[statement.scale] || 0) + (leftVal + rightVal) / 2;
      scaleTotals[statement.scale] = (scaleTotals[statement.scale] || 0) + 100;

      if (!hicScores[statement.scale]) {
        hicScores[statement.scale] = {};
      }
      const scaleHics = hicScores[statement.scale];
      if (!scaleHics[statement.leftSubscale]) {
        scaleHics[statement.leftSubscale] = { scored: 0, total: 0 };
      }
      scaleHics[statement.leftSubscale].scored += leftVal;
      scaleHics[statement.leftSubscale].total += 100;

      if (!scaleHics[statement.rightSubscale]) {
        scaleHics[statement.rightSubscale] = { scored: 0, total: 0 };
      }
      scaleHics[statement.rightSubscale].scored += rightVal;
      scaleHics[statement.rightSubscale].total += 100;
    });
  }

  // Custom Belbin point pool scoring
  if (isBelbin) {
    BELBIN_STATEMENTS.forEach(statement => {
      const resp = responses.find(r => r.statementId === statement.id);
      const points = resp?.belbinPoints !== undefined ? resp.belbinPoints : 0;

      rawScores[statement.scale] = (rawScores[statement.scale] || 0) + points;
      scaleTotals[statement.scale] = (scaleTotals[statement.scale] || 0) + 10; // Max possible points per statement (10)

      if (!hicScores[statement.scale]) {
        hicScores[statement.scale] = {};
      }
      const scaleHics = hicScores[statement.scale];
      if (!scaleHics[statement.subscale]) {
        scaleHics[statement.subscale] = { scored: 0, total: 0 };
      }
      scaleHics[statement.subscale].scored += points;
      scaleHics[statement.subscale].total += 10;
    });
  }

  // Calculate Scale Results
  const scaleResults: ScaleResult[] = scales.map(scale => {
    const raw = rawScores[scale] || 0;
    const total = scaleTotals[scale] || 1;
    const percentage = Math.round((raw / total) * 100);
    
    let scoreLevel: 'Low' | 'Moderate' | 'High' = 'Moderate';
    if (percentage < 35) scoreLevel = 'Low';
    else if (percentage > 70) scoreLevel = 'High';

    let profile: any;
    if (isLumina) {
      const scaleHicEntries = Object.entries(hicScores[scale] || {});
      let avgLeft = 50;
      let avgRight = 50;
      if (scaleHicEntries.length >= 2) {
        const leftHic = scaleHicEntries[0][1];
        const rightHic = scaleHicEntries[1][1];
        avgLeft = Math.round((leftHic.scored / leftHic.total) * 100);
        avgRight = Math.round((rightHic.scored / rightHic.total) * 100);
      }
      
      let pattern: 'balancedHigh' | 'balancedLow' | 'leftDominant' | 'rightDominant' = 'balancedHigh';
      if (avgLeft >= 50 && avgRight >= 50) pattern = 'balancedHigh';
      else if (avgLeft < 50 && avgRight < 50) pattern = 'balancedLow';
      else if (avgLeft >= 50 && avgRight < 50) pattern = 'leftDominant';
      else pattern = 'rightDominant';

      profile = profiles[scale as any][pattern];
      
      if (pattern === 'balancedHigh') scoreLevel = 'High';
      else if (pattern === 'balancedLow') scoreLevel = 'Low';
      else scoreLevel = 'Moderate';
    } else {
      profile = profiles[scale as any][scoreLevel.toLowerCase() as 'low' | 'moderate' | 'high'];
    }

    // HICs mapped to structured array
    const hics = Object.entries(hicScores[scale] || {}).map(([name, stats]) => ({
      name,
      score: stats.scored,
      total: stats.total,
      percentage: Math.round((stats.scored / stats.total) * 100)
    }));

    return {
      scale: scale as any,
      rawScore: raw,
      maxScore: total,
      percentage,
      scoreLevel,
      description: profile.desc,
      strengths: profile.strengths,
      challenges: profile.challenges,
      businessImpact: profile.impact,
      hics
    };
  });

  // 2. Performance Metrics calculations
  const latencies = responses.map(r => r.latencyMs).filter(l => l > 0);
  const totalLatency = latencies.reduce((sum, val) => sum + val, 0);
  const avgLatency = latencies.length ? Math.round(totalLatency / latencies.length) : 0;
  const minLatency = latencies.length ? Math.min(...latencies) : 0;
  const maxLatency = latencies.length ? Math.max(...latencies) : 0;

  // Fatigue Slope calculation: simple Linear Regression (latency vs response index)
  let fatigueSlope = 0;
  if (responses.length > 5) {
    const n = responses.length;
    let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;
    responses.forEach((r, idx) => {
      sumX += idx;
      sumY += r.latencyMs;
      sumXY += idx * r.latencyMs;
      sumXX += idx * idx;
    });
    const denominator = (n * sumXX - sumX * sumX);
    fatigueSlope = denominator !== 0 ? (n * sumXY - sumX * sumY) / denominator : 0;
  }

  // Careless probability check
  const ultraFastCount = responses.filter(r => r.latencyMs < 500).length;
  let carelessProbability: 'Low' | 'Moderate' | 'High' = 'Low';
  if (isNeopi || isHexaco || isSaville || isPf16 || isEnneagram || isMbti) {
    const limitHigh = isNeopi ? 50 : (isHexaco ? 10 : (isSaville ? 4 : (isEnneagram ? 9 : (isMbti ? 8 : 4))));
    const limitMod = isNeopi ? 20 : (isHexaco ? 4 : (isSaville ? 2 : (isEnneagram ? 3 : (isMbti ? 3 : 2))));
    if (ultraFastCount > limitHigh || avgLatency < 650) carelessProbability = 'High';
    else if (ultraFastCount > limitMod || avgLatency < 1000) carelessProbability = 'Moderate';
  } else {
    const limitHigh = isHpi ? 40 : (isMvpi ? 15 : 33);
    const limitMod = isHpi ? 15 : (isMvpi ? 6 : 12);
    if (ultraFastCount > limitHigh || avgLatency < 650) carelessProbability = 'High';
    else if (ultraFastCount > limitMod || avgLatency < 1000) carelessProbability = 'Moderate';
  }

  // Background system script: Check for identical options across sequential Honesty-Humility items
  let patternedResponseWarning: string | undefined = undefined;
  if (isHexaco) {
    let hhSequentialIdenticalStreak = 0;
    let maxHhIdenticalStreak = 0;
    let lastHhValue: number | null = null;

    // Get sequential Honesty-Humility items (their IDs are 5001 to 5008)
    const hhResponses = responses
      .filter(r => r.statementId >= 5001 && r.statementId <= 5008)
      .sort((a, b) => a.statementId - b.statementId);

    hhResponses.forEach(r => {
      if (r.likertValue !== undefined) {
        if (lastHhValue !== null && r.likertValue === lastHhValue) {
          hhSequentialIdenticalStreak++;
        } else {
          hhSequentialIdenticalStreak = 1;
        }
        if (hhSequentialIdenticalStreak > maxHhIdenticalStreak) {
          maxHhIdenticalStreak = hhSequentialIdenticalStreak;
        }
        lastHhValue = r.likertValue;
      }
    });

    if (maxHhIdenticalStreak >= 3) {
      patternedResponseWarning = `Consistency Alert: Standard straight-lining response style flagged on Honesty-Humility items. Repetitive options (streak of ${maxHhIdenticalStreak}) across sequential blocks indicate potential careless responding or acquiescence bias.`;
    }
  }

  // Hesitation per scale
  const hesitationScales = scales.map(scale => {
    let scaleStatementIds = new Set<number>();
    if (isOpq32) {
      const ids = OPQ_STATEMENTS.flatMap(g => g.statements)
        .filter(s => s.scale === scale)
        .flatMap(s => [s.id, 9500 + OPQ_STATEMENTS.find(g => g.statements.includes(s))!.id]);
      scaleStatementIds = new Set(ids);
    } else if (isBirkman) {
      scaleStatementIds = new Set(BIRKMAN_STATEMENTS.filter(s => s.scale === scale).map(s => s.id));
    } else {
      scaleStatementIds = new Set(statements.filter(s => s.scale === scale).map(s => s.id));
    }
    const scaleResponses = responses.filter(r => scaleStatementIds.has(r.statementId));
    const avgScaleLatency = scaleResponses.length 
      ? Math.round(scaleResponses.reduce((sum, r) => sum + r.latencyMs, 0) / scaleResponses.length)
      : 0;
    return { scale: scale as any, avgLatencyMs: avgScaleLatency };
  }).sort((a, b) => b.avgLatencyMs - a.avgLatencyMs);

  // Decision Coherence calculation
  let consistentAnswersCount = 0;
  let applicablePairsCount = 0;

  coherencePairs.forEach(pair => {
    const ans1 = responseMap.get(pair.id1);
    const ans2 = responseMap.get(pair.id2);
    if (ans1 !== undefined && ans2 !== undefined) {
      applicablePairsCount++;
      if (pair.samePolarity) {
        if (ans1 === ans2) consistentAnswersCount++;
      } else {
        if (ans1 !== ans2) consistentAnswersCount++;
      }
    }
  });

  const decisionCoherence = applicablePairsCount > 0 
    ? Math.round((consistentAnswersCount / applicablePairsCount) * 100)
    : 100;

  const performance: PerformanceMetrics = {
    averageLatencyMs: avgLatency,
    fastestResponseMs: minLatency,
    slowestResponseMs: maxLatency,
    totalDurationSeconds: Math.round(totalLatency / 1000),
    decisionCoherence,
    fatigueSlopeMsPerItem: parseFloat(fatigueSlope.toFixed(2)),
    hesitationScales,
    carelessProbability,
    patternedResponseWarning
  };

  // 3. Archetype Mapping
  let careerArchetype = '';
  let careerDescription = '';
  let recommendedRoles: string[] = [];

  const scalePercentMap = new Map<string, number>();
  scaleResults.forEach(r => scalePercentMap.set(r.scale as string, r.percentage));

  if (isHpi) {
    const adj = scalePercentMap.get(HpiScale.ADJUSTMENT) || 50;
    const amb = scalePercentMap.get(HpiScale.AMBITION) || 50;
    const soc = scalePercentMap.get(HpiScale.SOCIABILITY) || 50;
    const ips = scalePercentMap.get(HpiScale.INTERPERSONAL_SENSITIVITY) || 50;
    const pru = scalePercentMap.get(HpiScale.PRUDENCE) || 50;
    const inq = scalePercentMap.get(HpiScale.INQUISITIVE) || 50;
    const lrn = scalePercentMap.get(HpiScale.LEARNING_APPROACH) || 50;

    careerArchetype = 'Pragmatic Specialist';
    careerDescription = 'Balanced executioner focusing on concrete, practical operations.';
    recommendedRoles = ['Operations Generalist', 'Team Coordinator', 'Project Supervisor'];

    if (amb > 70 && soc > 70 && ips > 70) {
      careerArchetype = 'The Inspiring Diplomat';
      careerDescription = 'Highly charismatic, outgoing, and deeply sensitive to people needs. Excels in mobilizing large-scale enthusiasm and resolving political blockades.';
      recommendedRoles = ['VP of Public Relations', 'Human Resources Director', 'Customer Success Executive', 'Enterprise Relationship Lead'];
    } else if (adj > 70 && pru > 70 && amb > 70) {
      careerArchetype = 'The Enterprise Crisis Commander';
      careerDescription = 'Unshakable, meticulous, and intensely goal-oriented. Thrives in highly regulated, high-pressure environments that require absolute operational integrity.';
      recommendedRoles = ['Chief Risk Officer', 'Director of Mission-Critical Operations', 'Fintech Compliance Director', 'Senior Hospital Administrator'];
    } else if (inq > 70 && lrn > 70 && amb > 65) {
      careerArchetype = 'The Strategic Visionary';
      careerDescription = 'Intellectually formidable, highly curious, and driven to design the long-term blueprint of the business. Prefers high-level paradigm shifts over routine administration.';
      recommendedRoles = ['Chief Strategy Officer', 'Venture Capital Partner', 'R&D Innovation Director', 'Head of Business Transformation'];
    } else if (pru > 75 && ips > 70 && amb < 40) {
      careerArchetype = 'The Integrity Anchor';
      careerDescription = 'Deeply conscientious, supportive, and completely free of self-serving political motives. Provides the essential operational glue that keeps teams functional and legally compliant.';
      recommendedRoles = ['Operations Controller', 'Quality Assurance Director', 'Legal Compliance Auditor', 'Technical Coordinator'];
    } else if (amb > 75 && inq > 70 && pru < 40) {
      careerArchetype = 'The Disruptive Rainmaker';
      careerDescription = 'Aggressively goal-oriented, creative, and comfortable breaking traditional rules. Pioneering explorer who seeks out high-risk, high-reward opportunities.';
      recommendedRoles = ['Growth VP', 'Startup Founder', 'Mergers & Acquisitions Strategist', 'Creative Innovation Lead'];
    } else if (adj > 75 && soc < 35) {
      careerArchetype = 'The Quiet Anchor';
      careerDescription = 'Extremely self-sufficient, steady, and unbothered by social drama. Focuses strictly on delivering deep analytical work without needing continuous guidance.';
      recommendedRoles = ['Senior Systems Architect', 'Quantitative Risk Analyst', 'Independent Researcher', 'Specialist Engineer'];
    } else {
      const highest = scaleResults.reduce((max, r) => r.percentage > max.percentage ? r : max, scaleResults[0]);
      if (highest.scale === HpiScale.ADJUSTMENT) {
        careerArchetype = 'The Composed Problem Solver';
        careerDescription = 'Provides deep emotional stability and calm focus in stressful operating units.';
        recommendedRoles = ['Crisis Operations Manager', 'Customer Support Escalations Lead', 'Critical Infrastructure Lead'];
      } else if (highest.scale === HpiScale.AMBITION) {
        careerArchetype = 'The High-Performance Catalyst';
        careerDescription = 'Energetically targets revenue growth, performance limits, and commercial expansion.';
        recommendedRoles = ['Sales Director', 'Business Development VP', 'Commercial Growth Lead'];
      } else if (highest.scale === HpiScale.SOCIABILITY) {
        careerArchetype = 'The Connector & Catalyst';
        careerDescription = 'Enthusiastically connects departments, builds key client accounts, and drives brand awareness.';
        recommendedRoles = ['Key Accounts Director', 'Lead Recruiter', 'Community Outreach Director'];
      } else if (highest.scale === HpiScale.INTERPERSONAL_SENSITIVITY) {
        careerArchetype = 'The Culture Guardian';
        careerDescription = 'Fosters collaboration, psychological safety, and mentoring networks across the workplace.';
        recommendedRoles = ['Director of People Experience', 'Team Health Coach', 'HR Generalist'];
      } else if (highest.scale === HpiScale.PRUDENCE) {
        careerArchetype = 'The Precision Specialist';
        careerDescription = 'Ensures flawless standards, risk mitigation, and pristine task tracking.';
        recommendedRoles = ['Financial Comptroller', 'QA Engineering Lead', 'Security Officer'];
      } else if (highest.scale === HpiScale.INQUISITIVE) {
        careerArchetype = 'The Solutions Architect';
        careerDescription = 'Generates creative ideas, tracks long-term industry innovations, and designs custom products.';
        recommendedRoles = ['Strategic Consultant', 'Product Lead', 'Creative Director'];
      } else {
        careerArchetype = 'The Knowledge Advisor';
        careerDescription = 'Deeply values industry intelligence, research papers, and technical mastery.';
        recommendedRoles = ['Technical Subject Expert', 'Director of Training', 'Chief Research Officer'];
      }
    }
  } else if (isHds) {
    // HDS (Derailer) Archetypes based on high-risk scales (> 70%)
    const exc = scalePercentMap.get(HdsScale.EXCITABLE) || 50;
    const ske = scalePercentMap.get(HdsScale.SKEPTICAL) || 50;
    const cau = scalePercentMap.get(HdsScale.CAUTIOUS) || 50;
    const res = scalePercentMap.get(HdsScale.RESERVED) || 50;
    const lei = scalePercentMap.get(HdsScale.LEISURELY) || 50;
    const bld = scalePercentMap.get(HdsScale.BOLD) || 50;
    const mis = scalePercentMap.get(HdsScale.MISCHIEVOUS) || 50;
    const col = scalePercentMap.get(HdsScale.COLORFUL) || 50;
    const ima = scalePercentMap.get(HdsScale.IMAGINATIVE) || 50;
    const dil = scalePercentMap.get(HdsScale.DILIGENT) || 50;
    const dut = scalePercentMap.get(HdsScale.DUTIFUL) || 50;

    careerArchetype = 'The Resilient Operator';
    careerDescription = 'Extremely low risk of stress derailment. Keeps calm, communicates cooperatively, and stays highly objective under immense business pressure.';
    recommendedRoles = ['Enterprise COO', 'Cross-functional Program Director', 'Critical Mission Lead'];

    if (exc > 70 && res > 70) {
      careerArchetype = 'The Volatile Soloist';
      careerDescription = 'Prone to emotional volatility and immediate social withdrawal under intense pressure. Can shut down team lines of communication and walk away from failing projects.';
      recommendedRoles = ['Specialist Researcher', 'Independent System Architect', 'Standalone R&D Developer'];
    } else if (mis > 70 && ima > 70) {
      careerArchetype = 'The High-Risk Visionary';
      careerDescription = 'Formidably creative but extremely boundary-testing. Prone to taking impulsive, uncalculated commercial risks and implementing eccentric strategy models.';
      recommendedRoles = ['Exploratory Venture Partner', 'Disruptive Creative Lead', 'Growth Incubator Specialist'];
    } else if (dil > 70 && dut > 70) {
      careerArchetype = 'The Perfectionistic Bureaucrat';
      careerDescription = 'Intensely perfectionistic, micromanaging, and loyal to a fault. Avoids taking bold self-governed action, preferring strict rules, and chokes workflow speed.';
      recommendedRoles = ['Regulatory Audit Manager', 'Complex Systems QA Supervisor', 'Pristine Document Controller'];
    } else if (ske > 70 && lei > 70) {
      careerArchetype = 'The Silent Dissident';
      careerDescription = 'Deeply skeptical of corporate management and highly passive-aggressive. Cooperates superficially while nurturing strong private cynicism and resentment.';
      recommendedRoles = ['Independent Auditor', 'Deep System Debugger', 'Contract Risk Analyst'];
    } else if (bld > 70 && col > 70) {
      careerArchetype = 'The High-Drama Self-Promoter';
      careerDescription = 'Extremely self-confident, attention-seeking, and dramatic. Refuses to admit failures under pressure, dominates communication, and lacks essential team listening skills.';
      recommendedRoles = ['High-Ticket Enterprise Sales Representative', 'Inspirational Brand Speaker', 'Outward Media Representative'];
    } else if (dil > 70 && bld > 70) {
      careerArchetype = 'The Dominant Controller';
      careerDescription = 'Combines perfectionistic demands with supreme overconfidence. Micromanages team outcomes and rejects feedback aggressively, insisting their strategy is flawless.';
      recommendedRoles = ['Vanguard Project Director', 'Turnaround Execution Officer', 'Command General Specialist'];
    } else {
      // Pick highest derailer scale as indicator
      const highest = scaleResults.reduce((max, r) => r.percentage > max.percentage ? r : max, scaleResults[0]);
      if (highest.percentage > 70) {
        careerArchetype = `The ${highest.scale}-Driven Derailer`;
        careerDescription = `Strong tendency to derail under intense stress due to extreme ${highest.scale} behaviors. Vulnerable to specific career blockades unless actively coached.`;
        recommendedRoles = [`Focused ${highest.scale} Consultant`, 'Independent Advisor', 'Specialized Niche Expert'];
      }
    }
  } else if (isMvpi) {
    const aes = scalePercentMap.get(MvpiScale.AESTHETIC) || 50;
    const aff = scalePercentMap.get(MvpiScale.AFFILIATION) || 50;
    const alt = scalePercentMap.get(MvpiScale.ALTRUISTIC) || 50;
    const com = scalePercentMap.get(MvpiScale.COMMERCE) || 50;
    const hed = scalePercentMap.get(MvpiScale.HEDONISM) || 50;
    const pow = scalePercentMap.get(MvpiScale.POWER) || 50;
    const rec = scalePercentMap.get(MvpiScale.RECOGNITION) || 50;
    const sci = scalePercentMap.get(MvpiScale.SCIENCE) || 50;
    const sec = scalePercentMap.get(MvpiScale.SECURITY) || 50;
    const tra = scalePercentMap.get(MvpiScale.TRADITION) || 50;

    careerArchetype = 'Standard Professional';
    careerDescription = 'Grounded motivator driven by typical corporate stability, commerce, and teamwork.';
    recommendedRoles = ['Corporate Account Coordinator', 'Operations Specialist', 'Project Analyst'];

    if (alt > 70 && aff > 70) {
      careerArchetype = 'The Social Servant';
      careerDescription = 'Deeply motivated by helping others and building highly collaborative, warm workplace networks.';
      recommendedRoles = ['NGO Program Manager', 'Lead HR Business Partner', 'Community Support Director'];
    } else if (com > 70 && pow > 70) {
      careerArchetype = 'The High-Growth Entrepreneur';
      careerDescription = 'Strongly motivated by financial metrics, power, leadership, and driving market expansion.';
      recommendedRoles = ['Startup Founder', 'Head of Venture Sales', 'Commercial VP'];
    } else if (sci > 70 && sec > 70) {
      careerArchetype = 'The Empirical Auditor';
      careerDescription = 'Driven by facts, scientific analysis, and absolute job stability and security.';
      recommendedRoles = ['Lead Data Comptroller', 'Scientific Research Auditor', 'Medical Compliance Director'];
    } else if (hed > 70 && aes > 70) {
      careerArchetype = 'The Creative Hedonist';
      careerDescription = 'Values artistic expression, design, fun, and a highly relaxed, casual company culture.';
      recommendedRoles = ['Creative Design Director', 'Brand Experience Lead', 'Event Innovation Specialist'];
    } else {
      const highest = scaleResults.reduce((max, r) => r.percentage > max.percentage ? r : max, scaleResults[0]);
      if (highest.scale === MvpiScale.AESTHETIC) {
        careerArchetype = 'The Design Purist';
        careerDescription = 'Values design, elegance, and outstanding corporate styling/branding above raw function.';
        recommendedRoles = ['UX/UI Designer', 'Brand Ambassador', 'Stylist Coordinator'];
      } else if (highest.scale === MvpiScale.AFFILIATION) {
        careerArchetype = 'The Network Catalyst';
        careerDescription = 'Driven by standard networking, relationship tracking, and corporate socializing.';
        recommendedRoles = ['Lead Recruiter', 'Community Outreach Specialist', 'Partnership Manager'];
      } else if (highest.scale === MvpiScale.ALTRUISTIC) {
        careerArchetype = 'The Humanitarian Advocate';
        careerDescription = 'Motivated primarily by social service, helping peers, and improving society.';
        recommendedRoles = ['Social Worker', 'CSR Director', 'Diversity Specialist'];
      } else if (highest.scale === MvpiScale.COMMERCE) {
        careerArchetype = 'The Margin Maximizer';
        careerDescription = 'Highly motivated by revenue streams, bottom lines, margins, and commercial wins.';
        recommendedRoles = ['Venture Account Lead', 'Financial Planner', 'Wholesale Manager'];
      } else if (highest.scale === MvpiScale.HEDONISM) {
        careerArchetype = 'The Playful Catalyst';
        careerDescription = 'Brings high spirit, lightheartedness, and comfortable, relaxed fun to groups.';
        recommendedRoles = ['Culture Coordinator', 'Internal Brand Lead', 'Startup Advisor'];
      } else if (highest.scale === MvpiScale.POWER) {
        careerArchetype = 'The Executive Commander';
        careerDescription = 'Enjoys competing, holding authority, and managing key strategic project results.';
        recommendedRoles = ['Regional VP', 'Department Director', 'Startup Chief Officer'];
      } else if (highest.scale === MvpiScale.RECOGNITION) {
        careerArchetype = 'The Public Ambassador';
        careerDescription = 'Highly motivated by visible credentials, trophies, and public professional validation.';
        recommendedRoles = ['Executive Speaker', 'Public Relations Specialist', 'Key Presenter'];
      } else if (highest.scale === MvpiScale.SCIENCE) {
        careerArchetype = 'The Empirical Analyst';
        careerDescription = 'Values scientific validation, data queries, and fact-checking workflows.';
        recommendedRoles = ['Data Science Analyst', 'Quality Compliance Auditor', 'Technical Engineer'];
      } else if (highest.scale === MvpiScale.SECURITY) {
        careerArchetype = 'The Risk Mitigator';
        careerDescription = 'Prioritizes robust retirement structures, job security, and extremely stable protocols.';
        recommendedRoles = ['Internal Audit Specialist', 'Risk Underwriter', 'Operations Compliance Lead'];
      } else {
        careerArchetype = 'The Culture Anchor';
        careerDescription = 'Deeply respects tradition, corporate history, core loyalty, and standard morals.';
        recommendedRoles = ['Corporate Ethics Advisor', 'Historian Specialist', 'Trustee Coordinator'];
      }
    }
  } else if (isNeopi) {
    const neu = scalePercentMap.get(NeopiScale.NEUROTICISM) || 50;
    const ext = scalePercentMap.get(NeopiScale.EXTRAVERSION) || 50;
    const ope = scalePercentMap.get(NeopiScale.OPENNESS) || 50;
    const agr = scalePercentMap.get(NeopiScale.AGREEABLENESS) || 50;
    const con = scalePercentMap.get(NeopiScale.CONSCIENTIOUSNESS) || 50;

    careerArchetype = 'Balanced Generalist';
    careerDescription = 'Displays healthy, stable, and highly adaptable Big Five personality characteristics.';
    recommendedRoles = ['General Consultant', 'Program Coordinator', 'Business Advisor'];

    if (neu < 35 && con > 70 && agr > 70) {
      careerArchetype = 'The Resilient Pillar';
      careerDescription = 'Extremely stable, collaborative, and organized under pressure. Highly dependable under fire.';
      recommendedRoles = ['Senior Director of Operations', 'Disaster Relief Coordinator', 'Chief Risk Officer'];
    } else if (ext > 70 && agr > 70 && con > 70) {
      careerArchetype = 'The Collaborative Leader';
      careerDescription = 'Highly social, deeply supportive, and formidably organized. Outgoing and goal-driven.';
      recommendedRoles = ['People VP', 'Lead Executive Director', 'Head of Business Development'];
    } else if (ope > 70 && con < 40) {
      careerArchetype = 'The Creative Explorer';
      careerDescription = 'Formidably curious, creative, and highly comfortable with flexible, unstructured work.';
      recommendedRoles = ['Chief Innovation Officer', 'R&D Concept Lead', 'Disruptive Designer'];
    } else if (neu > 70 && con > 70) {
      careerArchetype = 'The Vigilant Perfectionist';
      careerDescription = 'Highly conscientious, cautious, and detail-driven. Deeply focused on threat detection and safety.';
      recommendedRoles = ['Aerospace Quality Lead', 'Clinical Research Inspector', 'Fintech Security Officer'];
    } else if (ext < 35 && ope > 70) {
      careerArchetype = 'The Reflective Specialist';
      careerDescription = 'Quiet, highly analytical, and deeply imaginative. Prefers complex, abstract solo research.';
      recommendedRoles = ['Lead Quantitative Analyst', 'Independent Scholar', 'Strategic Analyst'];
    } else {
      const highest = scaleResults.reduce((max, r) => r.percentage > max.percentage ? r : max, scaleResults[0]);
      if (highest.scale === NeopiScale.NEUROTICISM) {
        careerArchetype = 'The Vigilant Watcher';
        careerDescription = 'Highly reactive and emotionally sensitive. Brings incredible caution and high threat-detection vigilance.';
        recommendedRoles = ['Compliance Security Specialist', 'Risk Advisor', 'Safety Inspector'];
      } else if (highest.scale === NeopiScale.EXTRAVERSION) {
        careerArchetype = 'The Social Catalyst';
        careerDescription = 'Highly extraverted, enthusiastic, and socially assertive. Enjoys networking and large groups.';
        recommendedRoles = ['Outbound Sales Executive', 'Lead Public Representative', 'Recruiter Manager'];
      } else if (highest.scale === NeopiScale.OPENNESS) {
        careerArchetype = 'The Visionary Thinker';
        careerDescription = 'Formidably curious, creative, and conceptually open-minded. Solves issues using philosophy.';
        recommendedRoles = ['Strategic Research Partner', 'Creative Lead Architect', 'Solutions Architect'];
      } else if (highest.scale === NeopiScale.AGREEABLENESS) {
        careerArchetype = 'The Cooperative Harmonizer';
        careerDescription = 'Deeply empathetic, cooperative, and trustful. Excellent at keeping team harmony intact.';
        recommendedRoles = ['Mediator Specialist', 'Client Care Director', 'Team Health Coach'];
      } else {
        careerArchetype = 'The Disciplined Achiever';
        careerDescription = 'Meticulously disciplined, highly organized, and intensely achievement-oriented.';
        recommendedRoles = ['Finance Audit Comptroller', 'Operations Lead Engineer', 'Quality Control Inspector'];
      }
    }
  } else if (isHexaco) {
    const hon = scalePercentMap.get(HexacoScale.HONESTY_HUMILITY) || 50;
    const emo = scalePercentMap.get(HexacoScale.EMOTIONALITY) || 50;
    const ext = scalePercentMap.get(HexacoScale.EXTRAVERSION) || 50;
    const agr = scalePercentMap.get(HexacoScale.AGREEABLENESS) || 50;
    const con = scalePercentMap.get(HexacoScale.CONSCIENTIOUSNESS) || 50;
    const ope = scalePercentMap.get(HexacoScale.OPENNESS) || 50;

    careerArchetype = 'Balanced HEXACO Profile';
    careerDescription = 'Demonstrates balanced, versatile personal characteristics across the six-dimensional HEXACO framework.';
    recommendedRoles = ['Corporate Advisory Partner', 'Project Operations Lead', 'Strategy Coordinator'];

    if (hon > 70 && con > 70 && agr > 70) {
      careerArchetype = 'The Ethical Steward';
      careerDescription = 'Incredible dedication to integrity, diligence, and peaceful collaboration. Highly trustworthy and reliable in governance roles.';
      recommendedRoles = ['Chief Compliance Officer', 'Financial Controller', 'Internal Operations Auditor'];
    } else if (hon < 35 && ext > 70 && con > 70) {
      careerArchetype = 'The Ruthless Campaigner';
      careerDescription = 'Highly ambitious, outgoing, and disciplined. Extremely comfortable navigating status hierarchies and driving commercial growth with singular self-interest.';
      recommendedRoles = ['Senior Investment Broker', 'High-Stakes M&A Counsel', 'Enterprise Sales Director'];
    } else if (ope > 70 && ext > 70 && con < 40) {
      careerArchetype = 'The Unconventional Creative';
      careerDescription = 'Vibrantly creative, socially bold, and comfortable with fluid, non-traditional methods. Loves artistic or conceptual breakthroughs.';
      recommendedRoles = ['Lead Brand Concept Artist', 'R&D Innovation Partner', 'Disruptive Marketing Director'];
    } else if (emo > 70 && agr > 70) {
      careerArchetype = 'The Empathetic Anchor';
      careerDescription = 'Highly compassionate, patient, and deeply sensitive to group security. Superb at building protective, collaborative environments.';
      recommendedRoles = ['Employee Relations Director', 'Patient Advocacy Lead', 'Team Health Facilitator'];
    } else {
      const highest = scaleResults.reduce((max, r) => r.percentage > max.percentage ? r : max, scaleResults[0]);
      if (highest.scale === HexacoScale.HONESTY_HUMILITY) {
        careerArchetype = 'The Guardian of Trust';
        careerDescription = 'Possesses extraordinary levels of sincerity, fair-mindedness, and greed avoidance. Ideal for roles demanding pristine ethical compliance.';
        recommendedRoles = ['Elections Compliance Lead', 'Governance Coordinator', 'Whistleblower Liaison Officer'];
      } else if (highest.scale === HexacoScale.EMOTIONALITY) {
        careerArchetype = 'The Vigilant Risk-Mitigator';
        careerDescription = 'Highly cautious, anxious, and deeply empathetic. Focuses heavily on safety, physical hazard reduction, and group security.';
        recommendedRoles = ['Safety and Health Inspector', 'Risk Mitigation Specialist', 'Strategic Security Advisor'];
      } else if (highest.scale === HexacoScale.EXTRAVERSION) {
        careerArchetype = 'The Energetic Communicator';
        careerDescription = 'Highly extraverted, bold, and lively. Fosters outstanding department-level networks and excels in public advocacy.';
        recommendedRoles = ['VP of Public Relations', 'Enterprise Recruiter', 'Inspirational Brand Lead'];
      } else if (highest.scale === HexacoScale.AGREEABLENESS) {
        careerArchetype = 'The Diplomatic Harmonizer';
        careerDescription = 'Highly forgiving, polite, and flexible. Exceptionally skilled in conflict resolution and consensus-driven leadership.';
        recommendedRoles = ['Inter-department Mediator', 'Corporate Relations Lead', 'Chief Ombudsman'];
      } else if (highest.scale === HexacoScale.CONSCIENTIOUSNESS) {
        careerArchetype = 'The High-Grit Achiever';
        careerDescription = 'Meticulously organized, perfectionistic, and extremely diligent. Focuses on error-free delivery of massive complex deliverables.';
        recommendedRoles = ['Systems Integration Architect', 'Clinical Quality Director', 'Operations Comptroller'];
      } else {
        careerArchetype = 'The Curious Visionary';
        careerDescription = 'Deeply inquisitive, creative, and conceptually open-minded. Thrives on complex abstract analysis and exploring new technologies.';
        recommendedRoles = ['Venture Concept Partner', 'R&D Strategy Lead', 'Technical Lead Architect'];
      }
    }
  } else if (isSaville) {
    const tho = scalePercentMap.get(SavilleScale.THOUGHT) || 50;
    const inf = scalePercentMap.get(SavilleScale.INFLUENCE) || 50;
    const ada = scalePercentMap.get(SavilleScale.ADAPTABILITY) || 50;
    const del = scalePercentMap.get(SavilleScale.DELIVERY) || 50;

    careerArchetype = 'Balanced Professional Profile';
    careerDescription = 'Demonstrates a versatile and highly balanced combination of Thought, Influence, Adaptability, and Delivery.';
    recommendedRoles = ['Strategic Management Consultant', 'Senior Operations Manager', 'Corporate Development Lead'];

    if (tho > 70 && inf > 70) {
      careerArchetype = 'The Strategic Visionary';
      careerDescription = 'Incredibly strong conceptual thought combined with powerful outbound influence. Exceptionally skilled at pitching complex visions and securing executive buy-in.';
      recommendedRoles = ['Chief Strategy Officer', 'Venture Capital Director', 'Disruptive Concept Director'];
    } else if (inf > 70 && del > 70) {
      careerArchetype = 'The Driving Campaigner';
      careerDescription = 'High influence paired with a relentless focus on structured execution. Commands teams and projects aggressively to deliver large-scale results under high pressure.';
      recommendedRoles = ['Head of Business Development', 'Executive Program Director', 'Enterprise Turnaround Specialist'];
    } else if (tho > 70 && del > 70) {
      careerArchetype = 'The Master Architect';
      careerDescription = 'Combines surgical analytical and creative thought with meticulous execution. Designs complex systemic solutions and delivers them with high precision.';
      recommendedRoles = ['Chief Systems Integration Architect', 'Biomedical Program Lead', 'Quantitative Strategy Director'];
    } else if (ada > 70 && inf > 70) {
      careerArchetype = 'The Empathetic Catalyst';
      careerDescription = 'Brings incredible supportive adaptability and team warmth together with charismatic public influence. Excels at inspiring, mentoring, and restructuring teams.';
      recommendedRoles = ['VP of Human Resources', 'Change Management Director', 'Chief Ombudsman'];
    } else if (tho > 70) {
      careerArchetype = 'The Intellectual Analyst';
      careerDescription = 'Extremely high conceptual curiosity and analytical precision. Thrives on solving deep, technical, or highly speculative corporate problems.';
      recommendedRoles = ['Principal R&D Scholar', 'Lead Market Strategy Advisor', 'Senior Technology Architect'];
    } else if (inf > 70) {
      careerArchetype = 'The High-Impact Commander';
      careerDescription = 'Possesses extraordinary boardroom command and persuasive impact. Aligns stakeholders and manages critical negotiations seamlessly.';
      recommendedRoles = ['Managing Partner', 'Commercial Key Account Director', 'Enterprise Sales VP'];
    } else if (ada > 70) {
      careerArchetype = 'The Change Ambassador';
      careerDescription = 'Deeply calm and reassuring during rapid corporate restructuring. Highly flexible and empathetic in crisis resolution.';
      recommendedRoles = ['Employee Relations Director', 'Strategic Mediator', 'Crisis Operations Lead'];
    } else if (del > 70) {
      careerArchetype = 'The Execution Engine';
      careerDescription = 'Demonstrates supreme diligence, administrative structure, and delivery drive. Executes complex workflows with absolute error-free precision.';
      recommendedRoles = ['Operations Comptroller', 'Lead Quality Control Engineer', 'Technical Program Manager'];
    }
  } else if (isPf16) {
    const q3 = scalePercentMap.get(Pf16Scale.Q3) || 50;
    const a = scalePercentMap.get(Pf16Scale.A) || 50;
    const b = scalePercentMap.get(Pf16Scale.B) || 50;
    const c = scalePercentMap.get(Pf16Scale.C) || 50;
    const e = scalePercentMap.get(Pf16Scale.E) || 50;
    const f = scalePercentMap.get(Pf16Scale.F) || 50;
    const g = scalePercentMap.get(Pf16Scale.G) || 50;
    const h = scalePercentMap.get(Pf16Scale.H) || 50;
    const i = scalePercentMap.get(Pf16Scale.I) || 50;
    const l = scalePercentMap.get(Pf16Scale.L) || 50;
    const m = scalePercentMap.get(Pf16Scale.M) || 50;
    const n = scalePercentMap.get(Pf16Scale.N) || 50;
    const o = scalePercentMap.get(Pf16Scale.O) || 50;
    const q1 = scalePercentMap.get(Pf16Scale.Q1) || 50;
    const q2 = scalePercentMap.get(Pf16Scale.Q2) || 50;
    const q4 = scalePercentMap.get(Pf16Scale.Q4) || 50;

    careerArchetype = 'Balanced Professional Profile (16PF)';
    careerDescription = 'Demonstrates a highly balanced profile across Cattell’s 16 primary personality factors.';
    recommendedRoles = ['Corporate Strategy Consultant', 'Operations Coordinator', 'Development Lead'];

    if (g > 70 && q3 > 70 && b > 70) {
      careerArchetype = 'The Precision Analyst';
      careerDescription = 'Highly logical, rule-conscious, and perfectionistic. Designs exceptionally structured systems and executes with analytical rigor.';
      recommendedRoles = ['Senior Systems Engineer', 'Financial Audit Specialist', 'Operations Research Lead'];
    } else if (a > 70 && h > 70 && f > 70) {
      careerArchetype = 'The High-Energy Ambassador';
      careerDescription = 'Exceptionally warm, socially bold, and lively. Naturally builds immediate rapport with large groups and thrives in dynamic client-facing tasks.';
      recommendedRoles = ['VP of Public Relations', 'Lead Event Producer', 'Enterprise Sales Director'];
    } else if (c > 70 && q4 < 35 && o < 35) {
      careerArchetype = 'The Serene Crisis Commander';
      careerDescription = 'Possesses remarkable emotional stability, very low tension, and supreme security. Remains cool and highly effective in high-chaos corporate situations.';
      recommendedRoles = ['Crisis Operations Director', 'Emergency Response Manager', 'Chief Operating Officer'];
    } else if (e > 70 && h > 70 && q2 > 70) {
      careerArchetype = 'The Independent Pioneer';
      careerDescription = 'Dominant, socially bold, and highly self-reliant. Commands attention, drives change autonomously, and pioneers unchartered business verticals.';
      recommendedRoles = ['Disruptive Startup Founder', 'Vanguard Venture Lead', 'Strategic Consultant'];
    } else if (g > 70) {
      careerArchetype = 'The Conscientious Organizer';
      careerDescription = 'Highly rule-conscious and meticulous. Standardizes workflows and ensures absolute regulatory or project compliance.';
      recommendedRoles = ['Quality Control Director', 'Compliance Manager', 'Project Supervisor'];
    } else if (b > 70) {
      careerArchetype = 'The Intellectual Problem-Solver';
      careerDescription = 'Strong abstract reasoning capacity. Solves highly complex, multi-layered business puzzles with ease.';
      recommendedRoles = ['R&D Scientist', 'Data Architect', 'Strategy Lead Analyst'];
    } else if (a > 70) {
      careerArchetype = 'The Warm Collaborator';
      careerDescription = 'Deeply sociable and cooperative. Builds cohesive teams and coordinates multiple stakeholders smoothly.';
      recommendedRoles = ['Client Partner Specialist', 'Team Coordinator', 'Community Liaison'];
    }
  } else if (assessmentType === 'CPI') {
    const doPercent = scalePercentMap.get(CpiScale.DO) || 50;
    const csPercent = scalePercentMap.get(CpiScale.CS) || 50;
    const syPercent = scalePercentMap.get(CpiScale.SY) || 50;
    const spPercent = scalePercentMap.get(CpiScale.SP) || 50;
    const saPercent = scalePercentMap.get(CpiScale.SA) || 50;
    const inPercent = scalePercentMap.get(CpiScale.IN) || 50;
    const emPercent = scalePercentMap.get(CpiScale.EM) || 50;
    const rePercent = scalePercentMap.get(CpiScale.RE) || 50;
    const soPercent = scalePercentMap.get(CpiScale.SO) || 50;
    const scPercent = scalePercentMap.get(CpiScale.SC) || 50;
    const toPercent = scalePercentMap.get(CpiScale.TO) || 50;
    const giPercent = scalePercentMap.get(CpiScale.GI) || 50;
    const cmPercent = scalePercentMap.get(CpiScale.CM) || 50;
    const wbPercent = scalePercentMap.get(CpiScale.WB) || 50;
    const acPercent = scalePercentMap.get(CpiScale.AC) || 50;
    const aiPercent = scalePercentMap.get(CpiScale.AI) || 50;
    const iePercent = scalePercentMap.get(CpiScale.IE) || 50;
    const pyPercent = scalePercentMap.get(CpiScale.PY) || 50;
    const fxPercent = scalePercentMap.get(CpiScale.FX) || 50;
    const fePercent = scalePercentMap.get(CpiScale.FE) || 50;

    careerArchetype = 'Balanced Social Leader (CPI)';
    careerDescription = 'Demonstrates a versatile interpersonal and leadership style with balanced poise, socialization, and independence.';
    recommendedRoles = ['Strategic Director', 'Executive Coach', 'Interpersonal Relations Manager'];

    if (doPercent > 70 && csPercent > 70 && iePercent > 70) {
      careerArchetype = 'The High-Potential Executive';
      careerDescription = 'Outstanding dominance, desire for status, and high intellectual efficiency. Excels at driving organizational growth and strategic command.';
      recommendedRoles = ['Chief Executive Officer', 'Vice President of Strategy', 'Managing Director'];
    } else if (emPercent > 70 && toPercent > 70 && pyPercent > 70) {
      careerArchetype = 'The Inclusive Facilitator';
      careerDescription = 'Exceptional empathy, tolerance, and psychological mindedness. Perfect for building high-trust cultures, solving people disputes, and nurturing diverse teams.';
      recommendedRoles = ['Chief People Officer', 'VP of Diversity & Inclusion', 'Employee Relations Consultant'];
    } else if (rePercent > 70 && soPercent > 70 && scPercent > 70) {
      careerArchetype = 'The Operational Anchor';
      careerDescription = 'High responsibility, socialization, and self-control. Operates with absolute dependability, integrity, and compliance inside structured environments.';
      recommendedRoles = ['Chief Compliance Officer', 'Director of Operations', 'Risk and Security Comptroller'];
    } else if (inPercent > 70 && aiPercent > 70 && fxPercent > 70) {
      careerArchetype = 'The Agile Innovator';
      careerDescription = 'Highly independent, versatile, and excels at achievement via independence. Easily solves open-ended strategic puzzles and thrives in changing markets.';
      recommendedRoles = ['VP of Product Innovation', 'Lead Research Architect', 'Pioneer Startup Founder'];
    } else if (syPercent > 70 && spPercent > 70 && giPercent > 70) {
      careerArchetype = 'The Public Ambassador';
      careerDescription = 'Enthusiastic, outgoing, and poised with high social presence and interest in making a good impression. Captivates stakeholders easily.';
      recommendedRoles = ['VP of Public Relations', 'Director of Business Development', 'Brand Ambassador Specialist'];
    }
  } else if (isOpq32) {
    const relationships = scalePercentMap.get('Relationships') || 50;
    const thinking = scalePercentMap.get('Thinking') || 50;
    const feelings = scalePercentMap.get('Feelings') || 50;
    const dynamism = scalePercentMap.get('Dynamism') || 50;

    careerArchetype = 'Balanced Professional (OPQ32)';
    careerDescription = 'Maintains a stable equilibrium across thinking, driving, and people skills.';
    recommendedRoles = ['General Manager', 'Project Supervisor', 'Department Lead'];

    if (relationships > 60 && thinking > 60) {
      careerArchetype = 'The Strategic Director';
      careerDescription = 'Combines powerful interpersonal influence with strong analytical capability to guide team directions.';
      recommendedRoles = ['Chief Executive Officer', 'Corporate Strategist', 'Management Consultant'];
    } else if (thinking > 70 && dynamism > 70) {
      careerArchetype = 'The System Optimizer';
      careerDescription = 'Meticulously analyzes workflows and systematically executes plans to maximize efficiency.';
      recommendedRoles = ['Operations Architect', 'Chief Technology Officer', 'Project Director'];
    } else if (relationships > 70 && feelings > 70) {
      careerArchetype = 'The People Champion';
      careerDescription = 'Deeply empathetic and highly sociable. Excels at motivating talent and resolving cultural friction.';
      recommendedRoles = ['VP of Human Resources', 'Organizational Development Lead', 'Community Success Executive'];
    }
  } else if (isBirkman) {
    const socialEnergy = scalePercentMap.get('Social Energy') || 50;
    const activityLevel = scalePercentMap.get('Activity Level') || 50;
    const structure = scalePercentMap.get('Structure') || 50;
    const authority = scalePercentMap.get('Authority') || 50;
    const empathy = scalePercentMap.get('Empathy') || 50;
    const thought = scalePercentMap.get('Thought') || 50;

    careerArchetype = 'Adaptive Generalist (Birkman)';
    careerDescription = 'Maintains a highly flexible posture, adapting personal pacing and leadership style to team needs.';
    recommendedRoles = ['Business Analyst', 'Consultant', 'Project Coordinator'];

    if (authority > 60 && structure > 60) {
      careerArchetype = 'The Structured Administrator';
      careerDescription = 'Enforces strict guidelines while assertively driving team compliance and operational control.';
      recommendedRoles = ['Operations Director', 'Compliance Chief', 'Project Management Head'];
    } else if (empathy > 60 && socialEnergy > 60) {
      careerArchetype = 'The Empathetic Harmonizer';
      careerDescription = 'Prioritizes psychological safety and collaborative bonding, fostering deep trust within networks.';
      recommendedRoles = ['HR Director', 'Talent Advisor', 'Customer Experience Executive'];
    } else if (thought > 60 && structure > 60) {
      careerArchetype = 'The Deep Analyst';
      careerDescription = 'Invests heavily in rigorous, detail-oriented research to avoid premature mistakes and plan long-term pathways.';
      recommendedRoles = ['Senior Risk Strategist', 'R&D Director', 'Financial Auditor'];
    }
  } else if (isEnneagram) {
    const sortedScales = [...scaleResults].sort((a, b) => b.percentage - a.percentage);
    const highest = sortedScales[0];
    
    if (highest) {
      if (highest.scale === EnneagramScale.TYPE_1) {
        careerArchetype = 'The Quality Crusader (Type 1)';
        careerDescription = 'Meticulously structured, principled, and driven by high standards. Ensures pristine process execution and ethical alignment across projects.';
        recommendedRoles = ['Director of Quality Assurance', 'Process Auditor', 'Risk & Compliance Manager'];
      } else if (highest.scale === EnneagramScale.TYPE_2) {
        careerArchetype = 'The Supportive Mentor (Type 2)';
        careerDescription = 'Empathetic, nurturing, and deeply relationship-oriented. Naturally builds high trust, psychological safety, and supportive peer coaching networks.';
        recommendedRoles = ['VP of Human Resources', 'Employee Success Coach', 'Community Manager'];
      } else if (highest.scale === EnneagramScale.TYPE_3) {
        careerArchetype = 'The Performance Catalyst (Type 3)';
        careerDescription = 'Highly goal-oriented, status-conscious, and performance-driven. Exceptionally skilled at hitting ambitious benchmarks and executing targets.';
        recommendedRoles = ['VP of Sales', 'Growth Director', 'Startup Scale-up Leader'];
      } else if (highest.scale === EnneagramScale.TYPE_4) {
        careerArchetype = 'The Creative Visionary (Type 4)';
        careerDescription = 'Deeply creative, authentic, and expressive. Seeks to inject unique design aesthetic, depth, and pioneering concept models into every deliverable.';
        recommendedRoles = ['Creative Director', 'Lead UI/UX Designer', 'Brand Strategist'];
      } else if (highest.scale === EnneagramScale.TYPE_5) {
        careerArchetype = 'The Knowledge Specialist (Type 5)';
        careerDescription = 'Intensely analytical, research-focused, and independent. Excavates deep solutions to complex technical issues and values intellectual autonomy.';
        recommendedRoles = ['Chief Architect', 'Lead Data Scientist', 'Deep Tech Researcher'];
      } else if (highest.scale === EnneagramScale.TYPE_6) {
        careerArchetype = 'The Risk Safeguard (Type 6)';
        careerDescription = 'Risk-conscious, loyal, and proactive about contingency planning. Ensures strong system resilience, team consensus, and hazard prevention.';
        recommendedRoles = ['Cybersecurity Director', 'Chief Risk Officer', 'Infrastructure Auditor'];
      } else if (highest.scale === EnneagramScale.TYPE_7) {
        careerArchetype = 'The Visionary Catalyst (Type 7)';
        careerDescription = 'Energetic, optimistic, and highly versatile. Thrives at initiating innovative concepts, brainstorming solutions, and pioneering rapid change.';
        recommendedRoles = ['Pioneering Consultant', 'R&D Lab Catalyst', 'Innovation Manager'];
      } else if (highest.scale === EnneagramScale.TYPE_8) {
        careerArchetype = 'The Decisive Commander (Type 8)';
        careerDescription = 'Assertive, authoritative, and fiercely protective of outcomes. Easily takes charge of chaotic situations to drive rapid execution and direct results.';
        recommendedRoles = ['Turnaround Executive', 'Crisis Operations Manager', 'Managing Director'];
      } else {
        careerArchetype = 'The Diplomatic Harmonizer (Type 9)';
        careerDescription = 'Calm, consensus-driven, and patient. Master of team diplomacy, building broad-based consensus, and maintaining a harmonious workspace.';
        recommendedRoles = ['Chief Mediator', 'Customer Relations Director', 'Cross-Functional Coordinator'];
      }
    } else {
      careerArchetype = 'Corporate Enneagram Generalist';
      careerDescription = 'Maintains a highly balanced subconscious driver profile, showing balanced versatility across diverse coping modes.';
      recommendedRoles = ['General Business Analyst', 'Corporate Advisor', 'Operations Specialist'];
    }
  } else if (isFacet5) {
    careerArchetype = 'Balanced Facet5 Professional';
    careerDescription = 'Demonstrates a balanced profile across Core factors, showing steady-state leadership and adaptability.';
    recommendedRoles = ['Operations Generalist', 'Project Manager', 'Technical Lead'];
  } else if (isLumina) {
    careerArchetype = 'Adaptive Lumina Generalist';
    careerDescription = 'Exhibits balanced, co-present behavioral agility across opposing psychological poles.';
    recommendedRoles = ['Agile Coach', 'Change Consultant', 'Culture Program Lead'];
  } else if (isBelbin) {
    const sortedScales = [...scaleResults].sort((a, b) => b.percentage - a.percentage);
    const highest = sortedScales[0];

    if (highest) {
      if (highest.scale === BelbinScale.PLANT) {
        careerArchetype = 'The Creative Innovator (Plant)';
        careerDescription = 'Highly creative, imaginative, and unorthodox. Prefers solving complex, ambiguous challenges with innovative out-of-the-box conceptual breakthrough designs.';
        recommendedRoles = ['Chief Strategy Officer', 'Lead R&D Researcher', 'Product Innovation Director'];
      } else if (highest.scale === BelbinScale.RESOURCE_INVESTIGATOR) {
        careerArchetype = 'The Opportunity Explorer (Resource Investigator)';
        careerDescription = 'Outgoing, enthusiastic, and highly curious. Excels at networking, exploring outside options, identifying new business channels, and bringing valuable intelligence back to the team.';
        recommendedRoles = ['VP of Business Development', 'Enterprise Sales Lead', 'Strategic Alliance Manager'];
      } else if (highest.scale === BelbinScale.COORDINATOR) {
        careerArchetype = 'The Facilitative Leader (Coordinator)';
        careerDescription = 'Mature, confident, and a natural coordinator. Excels at clarifying team goals, promoting democratic decision-making, delegating tasks, and mobilizing team talents effectively.';
        recommendedRoles = ['Executive Program Director', 'Project Management Head', 'Scrum Master Lead'];
      } else if (highest.scale === BelbinScale.SHAPER) {
        careerArchetype = 'The Dynamic Catalyst (Shaper)';
        careerDescription = 'Challenging, dynamic, and intensely performance-driven. Thrives on pressure, acts as a catalyst for fast progress, and has the courage to bypass bureaucratic friction to achieve outcomes.';
        recommendedRoles = ['Startup Operations Lead', 'Turnaround Project Director', 'Crisis Operations Manager'];
      } else if (highest.scale === BelbinScale.MONITOR_EVALUATOR) {
        careerArchetype = 'The Analytical Guardian (Monitor Evaluator)';
        careerDescription = 'Sober, objective, and deeply analytical. Excels at risk evaluation, processing all alternative strategies logically, and judging issues with highly accurate strategic foresight.';
        recommendedRoles = ['Chief Risk Architect', 'Compliance Auditor', 'Financial Strategy Manager'];
      } else if (highest.scale === BelbinScale.TEAMWORKER) {
        careerArchetype = 'The Social Diplomat (Teamworker)';
        careerDescription = 'Co-operative, empathetic, and highly diplomatic. Listens deeply, defuses hidden team friction, supports workplace harmony, and builds high psychological safety.';
        recommendedRoles = ['HR Director', 'Customer Success VP', 'Organizational Change Consultant'];
      } else if (highest.scale === BelbinScale.IMPLEMENTER) {
        careerArchetype = 'The Execution Architect (Implementer)';
        careerDescription = 'Practical, systematic, and highly efficient. Translates vague conceptual visions or strategic ideas into concrete, step-by-step action plans, workflows, and operational systems.';
        recommendedRoles = ['Director of Logistics', 'Operations PMO Chief', 'Systems Implementation Lead'];
      } else {
        careerArchetype = 'The Quality Guardian (Completer Finisher)';
        careerDescription = 'Conscientious, painstaking, and precise. Driven by extreme quality standards to search out tiny errors, double-check all technical details, and guarantee flawless project delivery.';
        recommendedRoles = ['Senior QA Manager', 'Software Release Controller', 'Technical Compliance Specialist'];
      }
    } else {
      careerArchetype = 'Team Roles Generalist';
      careerDescription = 'Demonstrates a balanced profile across the team role spectrum, showing steady-state leadership and team-role adaptability.';
      recommendedRoles = ['Team Coordinator', 'Project Supervisor', 'General Business Partner'];
    }
  } else if (isMbti) {
    const eiVal = scalePercentMap.get(MbtiScale.EI) || 50;
    const snVal = scalePercentMap.get(MbtiScale.SN) || 50;
    const tfVal = scalePercentMap.get(MbtiScale.TF) || 50;
    const jpVal = scalePercentMap.get(MbtiScale.JP) || 50;

    const eOrI = eiVal > 50 ? 'E' : 'I';
    const sOrN = snVal > 50 ? 'S' : 'N';
    const tOrF = tfVal > 50 ? 'T' : 'F';
    const jOrP = jpVal > 50 ? 'J' : 'P';

    const mbtiType = `${eOrI}${sOrN}${tOrF}${jOrP}`;

    const mbtiArchetypes: Record<string, { name: string; desc: string; roles: string[] }> = {
      ISTJ: {
        name: "The Systematic Inspector (ISTJ)",
        desc: "Highly responsible, realistic, and systematic. You value order, procedural clarity, and factual integrity, excelling at implementing stable systems.",
        roles: ["Operations Manager", "Systems Auditor", "Logistics Coordinator", "Financial Director"]
      },
      ISFJ: {
        name: "The Devoted Protector (ISFJ)",
        desc: "Warm, dedicated, and highly dependable. You thrive on supporting others, ensuring team alignment, and preserving organizational standards.",
        roles: ["HR Specialist", "Customer Success Lead", "Office Administrator", "Employee Support Coach"]
      },
      INFJ: {
        name: "The Insightful Visionary (INFJ)",
        desc: "Idealistic, creative, and highly intuitive. Driven by deep inner values, you excel at understanding human potential and guiding strategic visions.",
        roles: ["Strategic Planner", "Organizational Consultant", "Talent Developer", "Corporate Therapist"]
      },
      INTJ: {
        name: "The Strategic Architect (INTJ)",
        desc: "Ambitious, strategic, and highly analytical. You enjoy solving complex theoretical problems and building structured, long-term roadmaps.",
        roles: ["Chief Technology Officer", "Systems Architect", "Lead Strategist", "Business Analyst"]
      },
      ISTP: {
        name: "The Pragmatic Operator (ISTP)",
        desc: "Observant, adaptable, and practical. You enjoy diagnostic problem-solving, hands-on experimentation, and finding efficient workarounds.",
        roles: ["Technical Specialist", "Forensics Auditor", "Operations Analyst", "Crisis Engineer"]
      },
      ISFP: {
        name: "The Harmonious Artisan (ISFP)",
        desc: "Quiet, gentle, and highly observant. You value personal authenticity, aesthetic beauty, and working in quiet, non-bureaucratic environments.",
        roles: ["Creative Specialist", "Visual Designer", "Brand Illustrator", "User Experience Researcher"]
      },
      INFP: {
        name: "The Idealistic Catalyst (INFP)",
        desc: "Empathetic, values-driven, and imaginative. You look for meaning and personal alignment in your work, acting as an advocate for growth.",
        roles: ["Creative Writer", "Culture Consultant", "Internal Communications Manager", "UX Writer"]
      },
      INTP: {
        name: "The Analytical Scholar (INTP)",
        desc: "Logical, theoretical, and intensely curious. You excel at deconstructing complex models, designing architectures, and critiquing flaws.",
        roles: ["Data Scientist", "Research Lead", "Systems Analyst", "Software Architect"]
      },
      ESTP: {
        name: "The Dynamic Catalyst (ESTP)",
        desc: "Action-oriented, energetic, and highly realistic. You excel at responding immediately to business emergencies and taking calculated risks.",
        roles: ["Sales Director", "Crisis Consultant", "Launch Lead", "Field Operations Specialist"]
      },
      ESFP: {
        name: "The Spontaneous Connector (ESFP)",
        desc: "Enthusiastic, cooperative, and fun-loving. You bring vibrant energy to team environments and excel at active communication and engagement.",
        roles: ["Public Relations Lead", "Event Manager", "Community Facilitator", "Customer Relationship Specialist"]
      },
      ENFP: {
        name: "The Creative Champion (ENFP)",
        desc: "Inspiring, imaginative, and warm. You see endless possibilities in people and ideas, acting as a powerful advocate for innovative change.",
        roles: ["Innovation Manager", "Venture Builder", "Brand Lead", "Marketing Strategist"]
      },
      ENTP: {
        name: "The Clever Innovator (ENTP)",
        desc: "Innovative, strategic, and intellectually playful. You love brainstorming bold ideas, debating theories, and challenging standard rules.",
        roles: ["Chief Innovation Officer", "Product Lead", "Management Consultant", "R&D Strategist"]
      },
      ESTJ: {
        name: "The Decisive Executive (ESTJ)",
        desc: "Practical, realistic, and natural organizer. You excel at taking charge of chaotic situations and running projects with military precision.",
        roles: ["Operations Lead", "General Manager", "Compliance Officer", "Program Manager"]
      },
      ESFJ: {
        name: "The Caring Facilitator (ESFJ)",
        desc: "Warm, collaborative, and deeply organized. You excel at managing client relationships, building community, and harmonizing teams.",
        roles: ["Customer Success Director", "Employee Relations Lead", "Account Manager", "Hospitality VP"]
      },
      ENFJ: {
        name: "The Charismatic Catalyst (ENFJ)",
        desc: "Inspiring, empathetic, and natural leader. You are skilled at consensus-building, guiding personal development, and rallying teams.",
        roles: ["VP of Human Resources", "Agile Transformation Lead", "Chief People Officer", "Advocacy Director"]
      },
      ENTJ: {
        name: "The Strategic Commander (ENTJ)",
        desc: "Assertive, decisive, and natural planner. You focus on efficiency, scale, and high-level execution, driving massive transformation.",
        roles: ["Chief Executive Officer", "Managing Director", "Management Consultant", "Turnaround Consultant"]
      }
    };

    const arch = mbtiArchetypes[mbtiType] || mbtiArchetypes.INTJ;
    careerArchetype = arch.name;
    careerDescription = arch.desc;
    recommendedRoles = arch.roles;
  }

  return {
    assessmentType,
    timestamp: Date.now(),
    responses,
    scaleResults,
    performance,
    careerArchetype,
    careerDescription,
    recommendedRoles
  };
}
