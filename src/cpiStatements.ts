/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HpiStatement, CpiScale } from './types';

const CPI_RAW_DATA: Record<CpiScale, { subscale: string; positives: string[]; negatives: string[] }> = {
  [CpiScale.DO]: {
    subscale: "Dominance",
    positives: [
      "I find it easy to take charge of a group and direct people's activities.",
      "I feel comfortable standing up in a meeting to express a strong opinion.",
      "I am naturally inclined to lead others rather than follow them.",
      "I have no trouble making decisions that affect an entire team.",
      "I find it easy to maintain my composure and focus when speaking in front of large crowds.",
      "I often step forward to guide projects when leadership is lacking.",
      "I enjoy debating ideas and convincing others of my perspective.",
      "I feel confident in my ability to organize and direct collaborative efforts.",
      "I thrive in positions that allow me to manage and coordinate team members."
    ],
    negatives: [
      "I often hesitate to express my opinions in large meetings.",
      "I prefer to let others make the major decisions during group projects.",
      "I find it difficult to deliver direct instructions or feedback to peers.",
      "I feel uncomfortable when I am put in a position of authority."
    ]
  },
  [CpiScale.CS]: {
    subscale: "Capacity for Status",
    positives: [
      "I am highly motivated to achieve a position of high status in my career.",
      "I actively seek out opportunities to expand my professional influence.",
      "I set very ambitious goals for my personal and professional future.",
      "I feel driven to excel and be recognized among the top performers in my field.",
      "I believe it is important to climb the organizational ladder.",
      "I enjoy networking with influential leaders and decision-makers.",
      "I am always looking for ways to advance my current status.",
      "I strive to gain prestige and reputation in my specialty.",
      "I want to achieve a standard of living that is highly respected."
    ],
    negatives: [
      "I am content with a simple, low-profile role without much responsibility.",
      "I do not care about holding a high-ranking title or status.",
      "I avoid competing with others for promotions or higher positions.",
      "I am perfectly satisfied working behind the scenes without public acclaim."
    ]
  },
  [CpiScale.SY]: {
    subscale: "Sociability",
    positives: [
      "I genuinely enjoy meeting new people and forming quick connections.",
      "I feel energized when participating in active social gatherings.",
      "I find it easy to initiate conversations with strangers.",
      "I consider myself an outgoing person who loves team collaboration.",
      "I seek out group activities rather than working completely alone.",
      "I am comfortable introducing myself to newcomers at events.",
      "I maintain a wide circle of friends and professional acquaintances.",
      "I thrive in environments that require continuous interpersonal contact.",
      "I enjoy engaging in friendly, lively chats with colleagues."
    ],
    negatives: [
      "I prefer to spend most of my free time in quiet solitude.",
      "I find large social gatherings to be quite draining and exhausting.",
      "I tend to keep to myself when attending corporate events.",
      "I would rather work on solo tasks than participate in group sessions."
    ]
  },
  [CpiScale.SP]: {
    subscale: "Social Presence",
    positives: [
      "I have a lot of poise and confidence in social situations.",
      "I find it easy to capture and hold the attention of a room.",
      "I am expressive, spontaneous, and lively in conversations.",
      "I enjoy being the center of attention in group environments.",
      "I feel very comfortable joking and laughing with others.",
      "I can speak confidently on short notice without much preparation.",
      "I have a strong, self-assured presence that others notice.",
      "I enjoy public speaking and interactive group presentations.",
      "I feel natural and comfortable in almost any social setting."
    ],
    negatives: [
      "I often feel self-conscious and shy when speaking in public.",
      "I prefer to blend into the background rather than stand out.",
      "I get nervous when attention is suddenly focused on me.",
      "I tend to be quiet and reserved in groups of people I don't know."
    ]
  },
  [CpiScale.SA]: {
    subscale: "Self-Acceptance",
    positives: [
      "I have a strong, positive sense of my own personal worth.",
      "I feel self-assured and confident in my decision-making.",
      "I accept myself fully, including my strengths and limitations.",
      "I rarely dwell on self-doubt or worry about my capabilities.",
      "I believe I have many excellent qualities to offer a team.",
      "I am comfortable voicing my achievements without feeling boastful.",
      "I bounce back quickly from personal criticism or setback.",
      "I trust my own judgment even when others disagree with me.",
      "I feel secure and content with who I am as a person."
    ],
    negatives: [
      "I frequently question whether my work is good enough.",
      "I find myself deeply affected by critical feedback from others.",
      "I tend to focus more on my flaws than on my accomplishments.",
      "I feel insecure when comparing my skills to those of my peers."
    ]
  },
  [CpiScale.IN]: {
    subscale: "Independence",
    positives: [
      "I enjoy working autonomously and making my own decisions.",
      "I am comfortable taking paths that differ from the group consensus.",
      "I rely on my own internal standards rather than peer approval.",
      "I feel fully comfortable voicing unpopular or unconventional views.",
      "I can easily motivate myself without needing external direction.",
      "I prefer solving problems my own way rather than following a script.",
      "I value my personal freedom and intellectual independence highly.",
      "I am confident in navigating tasks where guidelines are absent.",
      "I stand firm in my beliefs even under strong social pressure."
    ],
    negatives: [
      "I prefer having clear, step-by-step guidance from a supervisor.",
      "I feel anxious when I have to work completely on my own.",
      "I find it difficult to make decisions without consulting others first.",
      "I tend to align my opinions with the group to avoid conflict."
    ]
  },
  [CpiScale.EM]: {
    subscale: "Empathy",
    positives: [
      "I am highly intuitive about other people's feelings and needs.",
      "I naturally listen with deep compassion when others share their struggles.",
      "I can easily sense if someone in a meeting is feeling uncomfortable.",
      "I make a conscious effort to understand different personal perspectives.",
      "I am supportive and responsive to the emotional states of my colleagues.",
      "I naturally build warm, trusting bonds through mutual understanding.",
      "I believe showing empathy is a vital key to strong leadership.",
      "I am quick to offer a helping hand to peers who are stressed.",
      "I pay close attention to the subtle feelings behind people's words."
    ],
    negatives: [
      "I focus strictly on objective facts and try to ignore emotions.",
      "I find it difficult to understand why people get so easily upset.",
      "I prefer to stay out of other people's personal or emotional matters.",
      "I sometimes struggle to perceive subtle non-verbal emotional cues."
    ]
  },
  [CpiScale.RE]: {
    subscale: "Responsibility",
    positives: [
      "I take my duties and personal obligations extremely seriously.",
      "I can always be trusted to deliver on my promises and commitments.",
      "I believe in holding myself fully accountable for my mistakes.",
      "I respect deadlines and organize my schedule to meet them.",
      "I act with a high level of integrity and ethical standard.",
      "I feel a strong sense of duty toward my team and organization.",
      "I am dependable even when performing tedious or routine tasks.",
      "I believe in doing a thorough, complete job rather than cutting corners.",
      "I honor my agreements even if it requires extra personal effort."
    ],
    negatives: [
      "I occasionally let commitments slip when I am overloaded.",
      "I find it hard to stay motivated when duties get repetitive.",
      "I sometimes delay completing tasks until the absolute last minute.",
      "I prefer to avoid roles that carry high levels of personal liability."
    ]
  },
  [CpiScale.SO]: {
    subscale: "Socialization",
    positives: [
      "I strongly believe in respecting and following community rules.",
      "I find value in conforming to established organizational standards.",
      "I strive to fit in harmoniously with the social structure.",
      "I support rules that maintain order and consistency in society.",
      "I honor traditional procedures that have proven effective.",
      "I respect authority figures and value their professional guidance.",
      "I feel comfortable working within clear, defined policy frameworks.",
      "I believe that respecting social norms is key to team unity.",
      "I naturally align my actions with what is expected of me."
    ],
    negatives: [
      "I enjoy breaking minor rules just to see what will happen.",
      "I find traditional social customs and rules to be restrictive.",
      "I have a reputation for questioning authority and established norms.",
      "I prefer to disregard standard procedures if I find a faster shortcut."
    ]
  },
  [CpiScale.SC]: {
    subscale: "Self-Control",
    positives: [
      "I find it easy to manage my emotions and stay calm under pressure.",
      "I rarely lose my temper even when things go completely wrong.",
      "I am highly disciplined in controlling my sudden impulses.",
      "I can patiently tolerate delays without feeling frustrated.",
      "I think through the consequences before acting on a sudden urge.",
      "I maintain an even, balanced temperament throughout the workday.",
      "I stay focused on long-term goals rather than short-term temptations.",
      "I handle annoying interruptions with patience and poise.",
      "I keep my personal feelings from interfering with my work."
    ],
    negatives: [
      "I occasionally make hasty decisions when I feel frustrated.",
      "I find it hard to hide my irritation when others make mistakes.",
      "I struggle to stay calm when several things go wrong at once.",
      "I am prone to sudden mood swings when I am under stress."
    ]
  },
  [CpiScale.TO]: {
    subscale: "Tolerance",
    positives: [
      "I am highly accepting of people who hold different beliefs or values.",
      "I believe that diverse viewpoints enrich team problem-solving.",
      "I avoid judging others based on their background or lifestyle.",
      "I enjoy working with individuals from all walks of life.",
      "I stay patient and open when listening to opinions I disagree with.",
      "I believe in giving everyone a fair, unbiased opportunity to speak.",
      "I find beauty in different cultural customs and work styles.",
      "I maintain an open-minded attitude in all my interactions.",
      "I welcome constructive debate from colleagues with opposing views."
    ],
    negatives: [
      "I find it difficult to work with people who don't think like me.",
      "I occasionally get irritated by views that conflict with my own.",
      "I prefer working in environments where everyone shares similar values.",
      "I struggle to stay patient with people who hold traditional beliefs."
    ]
  },
  [CpiScale.GI]: {
    subscale: "Good Impression",
    positives: [
      "I strive to make a highly favorable impression on everyone I meet.",
      "I pay close attention to presenting myself in a polite, polished way.",
      "I make an effort to behave in a cooperative and pleasing manner.",
      "I want to make sure others view me as dependable and friendly.",
      "I choose my words carefully to avoid offending anyone.",
      "I find pleasure in helping others feel comfortable and valued.",
      "I value maintaining a pristine professional reputation.",
      "I naturally adjust my style to fit the social expectations.",
      "I am tactful and diplomatic when dealing with difficult clients."
    ],
    negatives: [
      "I do not worry much about what others think of my behavior.",
      "I am direct and blunt, even if it leaves a negative impression.",
      "I care little about polished manners or formal social etiquette.",
      "I believe in being completely myself, even if it offends some people."
    ]
  },
  [CpiScale.CM]: {
    subscale: "Communality",
    positives: [
      "I hold common, practical views that align with most people's.",
      "I find it easy to agree with general common sense reasoning.",
      "I share standard, typical values with my immediate peer group.",
      "I fit naturally into standard, conventional team workflows.",
      "I think in a practical way that is easily understood by everyone.",
      "I prefer typical, reliable solutions over speculative ideas.",
      "I feel closely aligned with the community's general outlook.",
      "I naturally support ideas that have broad, sensible appeal.",
      "I enjoy participating in standard, shared professional practices."
    ],
    negatives: [
      "I hold several eccentric ideas that others find hard to grasp.",
      "I often feel like an outsider who doesn't fit into normal groups.",
      "I prefer highly unconventional methods that puzzle my colleagues.",
      "I find standard, common-sense views to be uninspiring and dull."
    ]
  },
  [CpiScale.WB]: {
    subscale: "Well-Being",
    positives: [
      "I feel highly energetic and optimistic about my daily life.",
      "I maintain excellent physical vitality and a bright mental outlook.",
      "I handle standard stress beautifully and feel in great health.",
      "I wake up feeling enthusiastic and ready for the day's challenges.",
      "I maintain a positive, cheerful attitude even when times are tough.",
      "I feel satisfied and happy with my current career path.",
      "I have a strong, resilient sense of vitality and stamina.",
      "I focus on hope and solutions rather than worrying about risks.",
      "I enjoy a high level of overall life satisfaction and happiness."
    ],
    negatives: [
      "I frequently feel tired, drained, and lacking in vital energy.",
      "I often find myself worrying about my health or future stability.",
      "I struggle with feeling down or pessimistic about my work.",
      "I easily feel overwhelmed by standard daily responsibilities."
    ]
  },
  [CpiScale.AC]: {
    subscale: "Achievement via Conformance",
    positives: [
      "I excel in structured environments with clear rules and standards.",
      "I achieve my best results when I follow proven, set guidelines.",
      "I feel motivated when working within a well-defined system.",
      "I can deliver high-quality work by mastering established methods.",
      "I thrive in organized projects with explicit performance expectations.",
      "I find that adhering to systematic procedures leads to success.",
      "I enjoy tasks that have clear standards of right and wrong.",
      "I am highly disciplined when following corporate guidelines.",
      "I find structured training programs to be extremely beneficial."
    ],
    negatives: [
      "I feel constrained and bored when forced to follow strict rules.",
      "I struggle to perform when I have to work under close supervision.",
      "I prefer setting my own guidelines over following corporate rules.",
      "I find structured, repetitive procedures to be highly stifling."
    ]
  },
  [CpiScale.AI]: {
    subscale: "Achievement via Independence",
    positives: [
      "I achieve my best work in unstructured, open-ended environments.",
      "I enjoy solving complex problems that have no standard guidelines.",
      "I feel motivated when I have the freedom to pioneer new solutions.",
      "I can deliver exceptional results when working without direct oversight.",
      "I thrive in ambiguous situations where I can set my own direction.",
      "I find that independent thinking is the key to true innovation.",
      "I enjoy creating unique, custom answers to business challenges.",
      "I am highly resourceful when standard methods fail to work.",
      "I love projects that require creative, self-guided exploration."
    ],
    negatives: [
      "I feel anxious when a project lacks explicit, clear guidelines.",
      "I struggle to deliver when I have to figure out everything on my own.",
      "I prefer being told exactly how to do a task step-by-step.",
      "I find highly ambiguous, open-ended projects to be frustrating."
    ]
  },
  [CpiScale.IE]: {
    subscale: "Intellectual Efficiency",
    positives: [
      "I can organize my thoughts quickly and think clearly in crises.",
      "I grasp complex abstract systems and logical links with ease.",
      "I process large amounts of information rapidly and accurately.",
      "I feel intellectually sharp and capable of deep analytical work.",
      "I find it easy to identify the core logical issue in a debate.",
      "I make decisions based on clear, structured logical reasoning.",
      "I enjoy tackling highly analytical, brain-teasing problems.",
      "I maintain high focus and concentration on complex tasks.",
      "I can easily explain difficult, technical concepts to others."
    ],
    negatives: [
      "I sometimes struggle to clear my mind and focus on logical steps.",
      "I feel easily overwhelmed when presented with too much data.",
      "I find it difficult to think clearly when multiple people interrupt me.",
      "I take a long time to grasp highly abstract, complex models."
    ]
  },
  [CpiScale.PY]: {
    subscale: "Psychological Mindedness",
    positives: [
      "I am fascinated by what drives other people's behaviors.",
      "I naturally analyze the psychological motives behind team dynamics.",
      "I enjoy studying human nature and observing relationship patterns.",
      "I find it easy to decode why people react the way they do.",
      "I pay close attention to the underlying motives of colleagues.",
      "I believe understanding psychology is essential for leadership.",
      "I naturally look beyond actions to find the underlying intent.",
      "I enjoy discussions about human behavior and character traits.",
      "I am curious about the subtle emotional forces in organizations."
    ],
    negatives: [
      "I care little about the psychological motives behind people's actions.",
      "I find analyzing human behavior to be an unnecessary distraction.",
      "I focus purely on what people do rather than why they do it.",
      "I think psychological explanations for mistakes are often excuses."
    ]
  },
  [CpiScale.FX]: {
    subscale: "Flexibility",
    positives: [
      "I can easily pivot my strategy and adapt to sudden changes.",
      "I welcome unexpected alterations to my schedule or tasks.",
      "I thrive in fast-changing, highly dynamic environments.",
      "I find it exciting to explore new ways of doing things.",
      "I am comfortable adjusting my plans at a moment's notice.",
      "I consider myself a highly flexible, open-minded professional.",
      "I enjoy variety and change in my daily working routine.",
      "I can quickly let go of old methods when a better one arrives.",
      "I adjust beautifully to changes in leadership or direction."
    ],
    negatives: [
      "I feel frustrated when sudden changes disrupt my working plan.",
      "I prefer sticking to a predictable, highly consistent schedule.",
      "I resist moving away from proven, long-standing routines.",
      "I find rapid organizational changes to be unsettling and stressful."
    ]
  },
  [CpiScale.FE]: {
    subscale: "Femininity/Masculinity",
    positives: [
      "I prioritize team harmony and nurturing personal relationships.",
      "I bring a gentle, compassionate, and supportive tone to debates.",
      "I value warmth, collaboration, and mutual care in team settings.",
      "I am highly responsive to the personal well-being of colleagues.",
      "I believe a supportive, caring work environment is most productive.",
      "I naturally seek to defuse tension and create peaceful agreements.",
      "I enjoy mentoring and nurturing the growth of junior staff.",
      "I prioritize emotional intelligence and relationship health.",
      "I am soft-hearted and deeply sympathetic to others' problems."
    ],
    negatives: [
      "I believe business should be purely objective, without soft feelings.",
      "I focus strictly on raw performance rather than personal comfort.",
      "I care little about emotional harmony when driving for results.",
      "I prefer a tough-minded, highly competitive working style."
    ]
  }
};

// Programmatically build and export the CPI statements array
export const CPI_STATEMENTS: HpiStatement[] = [];

let currentId = 8001;

Object.entries(CPI_RAW_DATA).forEach(([scaleKey, scaleData]) => {
  const scale = scaleKey as CpiScale;
  
  // Combine 9 positives and 4 negatives to make exactly 13 items per scale
  scaleData.positives.forEach(text => {
    CPI_STATEMENTS.push({
      id: currentId++,
      text,
      scale,
      subscale: scaleData.subscale,
      reverseScored: false
    });
  });

  scaleData.negatives.forEach(text => {
    CPI_STATEMENTS.push({
      id: currentId++,
      text,
      scale,
      subscale: scaleData.subscale,
      reverseScored: true
    });
  });
});
