/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HpiStatement, MvpiScale } from './types';

export const MVPI_STATEMENTS: HpiStatement[] = [
  // AESTHETIC
  {
    id: 3001,
    text: "Artistic design and appearance are just as important as functional utility in products.",
    scale: MvpiScale.AESTHETIC,
    subscale: "Beliefs",
    reverseScored: false
  },
  {
    id: 3002,
    text: "I place a high value on self-expression and creative freedom in my daily work.",
    scale: MvpiScale.AESTHETIC,
    subscale: "Lifestyle",
    reverseScored: false
  },
  {
    id: 3003,
    text: "A beautiful, well-designed office workspace is essential for my professional satisfaction.",
    scale: MvpiScale.AESTHETIC,
    subscale: "Occupational Preferences",
    reverseScored: false
  },
  {
    id: 3004,
    text: "I would actively avoid working in an organization that has no appreciation for design or art.",
    scale: MvpiScale.AESTHETIC,
    subscale: "Aversions",
    reverseScored: false
  },
  {
    id: 3005,
    text: "I regularly seek out artistic, musical, or literary experiences in my spare time.",
    scale: MvpiScale.AESTHETIC,
    subscale: "Lifestyle",
    reverseScored: false
  },
  {
    id: 3006,
    text: "I think organizations spend far too much time worrying about branding and appearance.",
    scale: MvpiScale.AESTHETIC,
    subscale: "Beliefs",
    reverseScored: true
  },
  {
    id: 3007,
    text: "I prefer working on dry technical specs rather than creative styling or marketing materials.",
    scale: MvpiScale.AESTHETIC,
    subscale: "Occupational Preferences",
    reverseScored: true
  },
  {
    id: 3008,
    text: "I find self-expression to be secondary compared to standardized procedures.",
    scale: MvpiScale.AESTHETIC,
    subscale: "Beliefs",
    reverseScored: true
  },

  // AFFILIATION
  {
    id: 3009,
    text: "Meeting new people and building social networks is one of my favorite professional activities.",
    scale: MvpiScale.AFFILIATION,
    subscale: "Lifestyle",
    reverseScored: false
  },
  {
    id: 3010,
    text: "I believe that strong, friendly workplace relationships are key to overall business success.",
    scale: MvpiScale.AFFILIATION,
    subscale: "Beliefs",
    reverseScored: false
  },
  {
    id: 3011,
    text: "I prefer jobs that require constant teamwork over working completely independently.",
    scale: MvpiScale.AFFILIATION,
    subscale: "Occupational Preferences",
    reverseScored: false
  },
  {
    id: 3012,
    text: "I would feel very uncomfortable in an organization where employees rarely socialize.",
    scale: MvpiScale.AFFILIATION,
    subscale: "Aversions",
    reverseScored: false
  },
  {
    id: 3013,
    text: "I actively participate in social events, team lunches, and professional gatherings.",
    scale: MvpiScale.AFFILIATION,
    subscale: "Lifestyle",
    reverseScored: false
  },
  {
    id: 3014,
    text: "I find after-hours corporate social events to be a waste of valuable personal time.",
    scale: MvpiScale.AFFILIATION,
    subscale: "Aversions",
    reverseScored: true
  },
  {
    id: 3015,
    text: "I produce my best work when left alone in a quiet room with zero interruptions.",
    scale: MvpiScale.AFFILIATION,
    subscale: "Occupational Preferences",
    reverseScored: true
  },
  {
    id: 3016,
    text: "Social networking is highly overrated compared to deep execution.",
    scale: MvpiScale.AFFILIATION,
    subscale: "Beliefs",
    reverseScored: true
  },

  // ALTRUISTIC
  {
    id: 3017,
    text: "Helping other people and serving society is my primary motivator for working.",
    scale: MvpiScale.ALTRUISTIC,
    subscale: "Beliefs",
    reverseScored: false
  },
  {
    id: 3018,
    text: "I regularly dedicate my time or resources to charity and community support services.",
    scale: MvpiScale.ALTRUISTIC,
    subscale: "Lifestyle",
    reverseScored: false
  },
  {
    id: 3019,
    text: "I prefer working in non-profits, public service, or deeply mission-driven companies.",
    scale: MvpiScale.ALTRUISTIC,
    subscale: "Occupational Preferences",
    reverseScored: false
  },
  {
    id: 3020,
    text: "I cannot tolerate organizations that prioritize profits at the clear expense of human welfare.",
    scale: MvpiScale.ALTRUISTIC,
    subscale: "Aversions",
    reverseScored: false
  },
  {
    id: 3021,
    text: "A leader's main duty is to support and develop their team members' well-being.",
    scale: MvpiScale.ALTRUISTIC,
    subscale: "Beliefs",
    reverseScored: false
  },
  {
    id: 3022,
    text: "In business, soft-hearted managers often cause more problems than they solve.",
    scale: MvpiScale.ALTRUISTIC,
    subscale: "Beliefs",
    reverseScored: true
  },
  {
    id: 3023,
    text: "People should take complete responsibility for themselves rather than expecting help.",
    scale: MvpiScale.ALTRUISTIC,
    subscale: "Beliefs",
    reverseScored: true
  },
  {
    id: 3024,
    text: "I prefer focusing on corporate financial strategy over employee charity campaigns.",
    scale: MvpiScale.ALTRUISTIC,
    subscale: "Occupational Preferences",
    reverseScored: true
  },

  // COMMERCE
  {
    id: 3025,
    text: "Financial performance metrics should be the primary indicator of an organization's success.",
    scale: MvpiScale.COMMERCE,
    subscale: "Beliefs",
    reverseScored: false
  },
  {
    id: 3026,
    text: "I am highly motivated by performance-based bonuses, commissions, and investment returns.",
    scale: MvpiScale.COMMERCE,
    subscale: "Lifestyle",
    reverseScored: false
  },
  {
    id: 3027,
    text: "I prefer business-focused roles where my success can be directly measured in revenue or savings.",
    scale: MvpiScale.COMMERCE,
    subscale: "Occupational Preferences",
    reverseScored: false
  },
  {
    id: 3028,
    text: "I actively monitor stock markets, budget updates, and commercial trends.",
    scale: MvpiScale.COMMERCE,
    subscale: "Lifestyle",
    reverseScored: false
  },
  {
    id: 3029,
    text: "I would be bored working in an environment that has no clear bottom-line profit objectives.",
    scale: MvpiScale.COMMERCE,
    subscale: "Aversions",
    reverseScored: false
  },
  {
    id: 3030,
    text: "I believe that focusing purely on money ruins professional and artistic integrity.",
    scale: MvpiScale.COMMERCE,
    subscale: "Beliefs",
    reverseScored: true
  },
  {
    id: 3031,
    text: "I would rather work on a highly satisfying scientific project than a highly profitable retail product.",
    scale: MvpiScale.COMMERCE,
    subscale: "Occupational Preferences",
    reverseScored: true
  },
  {
    id: 3032,
    text: "I find talking about financial margins, sales pipelines, and budgets to be dry and unappealing.",
    scale: MvpiScale.COMMERCE,
    subscale: "Aversions",
    reverseScored: true
  },

  // HEDONISM
  {
    id: 3033,
    text: "Having fun, enjoying life, and being entertained is just as important as working hard.",
    scale: MvpiScale.HEDONISM,
    subscale: "Beliefs",
    reverseScored: false
  },
  {
    id: 3034,
    text: "I look for jobs that offer high excitement, novelty, playfulness, and casual settings.",
    scale: MvpiScale.HEDONISM,
    subscale: "Occupational Preferences",
    reverseScored: false
  },
  {
    id: 3035,
    text: "I love exploring new restaurants, trendy hobbies, and leisure activities.",
    scale: MvpiScale.HEDONISM,
    subscale: "Lifestyle",
    reverseScored: false
  },
  {
    id: 3036,
    text: "I would quickly resign from a job that is overly formal, strict, or dull.",
    scale: MvpiScale.HEDONISM,
    subscale: "Aversions",
    reverseScored: false
  },
  {
    id: 3037,
    text: "Work environments should prioritize employee happiness, humor, and casual dress codes.",
    scale: MvpiScale.HEDONISM,
    subscale: "Beliefs",
    reverseScored: false
  },
  {
    id: 3038,
    text: "I believe that professional work demands absolute seriousness and formal etiquette.",
    scale: MvpiScale.HEDONISM,
    subscale: "Beliefs",
    reverseScored: true
  },
  {
    id: 3039,
    text: "I am perfectly content with a repetitive, predictable job if it is highly stable.",
    scale: MvpiScale.HEDONISM,
    subscale: "Occupational Preferences",
    reverseScored: true
  },
  {
    id: 3040,
    text: "I find office pranks, dynamic social mixers, and workplace games to be quite irritating.",
    scale: MvpiScale.HEDONISM,
    subscale: "Aversions",
    reverseScored: true
  },

  // POWER
  {
    id: 3041,
    text: "I am highly motivated by opportunities to lead projects, influence others, and win competitions.",
    scale: MvpiScale.POWER,
    subscale: "Lifestyle",
    reverseScored: false
  },
  {
    id: 3042,
    text: "I believe that strong, authoritative, and competitive leaders drive the best organizational results.",
    scale: MvpiScale.POWER,
    subscale: "Beliefs",
    reverseScored: false
  },
  {
    id: 3043,
    text: "I actively seek out promotions and career paths that lead to executive decision-making power.",
    scale: MvpiScale.POWER,
    subscale: "Occupational Preferences",
    reverseScored: false
  },
  {
    id: 3044,
    text: "I enjoy entering competitive environments where there are clear winners and losers.",
    scale: MvpiScale.POWER,
    subscale: "Lifestyle",
    reverseScored: false
  },
  {
    id: 3045,
    text: "I hate working in passive roles where I have absolutely zero authority or direct impact.",
    scale: MvpiScale.POWER,
    subscale: "Aversions",
    reverseScored: false
  },
  {
    id: 3046,
    text: "I prefer working behind the scenes rather than being the ultimate leader in charge.",
    scale: MvpiScale.POWER,
    subscale: "Occupational Preferences",
    reverseScored: true
  },
  {
    id: 3047,
    text: "Competing with colleagues is unhealthy; we should strive for absolute equality and harmony.",
    scale: MvpiScale.POWER,
    subscale: "Beliefs",
    reverseScored: true
  },
  {
    id: 3048,
    text: "I find political maneuvering and climbing the corporate ladder to be deeply exhausting.",
    scale: MvpiScale.POWER,
    subscale: "Aversions",
    reverseScored: true
  },

  // RECOGNITION
  {
    id: 3049,
    text: "Being publicly recognized and appreciated for my achievements is extremely important to me.",
    scale: MvpiScale.RECOGNITION,
    subscale: "Lifestyle",
    reverseScored: false
  },
  {
    id: 3050,
    text: "I believe organizations should host award ceremonies and actively celebrate top performers.",
    scale: MvpiScale.RECOGNITION,
    subscale: "Beliefs",
    reverseScored: false
  },
  {
    id: 3051,
    text: "I prefer highly visible roles where my achievements are noticed by top executives.",
    scale: MvpiScale.RECOGNITION,
    subscale: "Occupational Preferences",
    reverseScored: false
  },
  {
    id: 3052,
    text: "I enjoy public speaking, presenting, and being in the spotlight.",
    scale: MvpiScale.RECOGNITION,
    subscale: "Lifestyle",
    reverseScored: false
  },
  {
    id: 3053,
    text: "I would be extremely demotivated working in a background role where no one knows my name.",
    scale: MvpiScale.RECOGNITION,
    subscale: "Aversions",
    reverseScored: false
  },
  {
    id: 3054,
    text: "I prefer to let my work speak for itself without any public praise or fanfare.",
    scale: MvpiScale.RECOGNITION,
    subscale: "Beliefs",
    reverseScored: true
  },
  {
    id: 3055,
    text: "I find corporate awards, employee-of-the-month plaques, and public applause embarrassing.",
    scale: MvpiScale.RECOGNITION,
    subscale: "Aversions",
    reverseScored: true
  },
  {
    id: 3056,
    text: "I am completely content working quietly behind the scenes on complex tasks.",
    scale: MvpiScale.RECOGNITION,
    subscale: "Occupational Preferences",
    reverseScored: true
  },

  // SCIENCE
  {
    id: 3057,
    text: "All critical business decisions must be backed by hard empirical data and scientific analysis.",
    scale: MvpiScale.SCIENCE,
    subscale: "Beliefs",
    reverseScored: false
  },
  {
    id: 3058,
    text: "I spend my spare time reading about technology, science, and technical innovations.",
    scale: MvpiScale.SCIENCE,
    subscale: "Lifestyle",
    reverseScored: false
  },
  {
    id: 3059,
    text: "I prefer technical, research-heavy, or analytical problem-solving roles.",
    scale: MvpiScale.SCIENCE,
    subscale: "Occupational Preferences",
    reverseScored: false
  },
  {
    id: 3060,
    text: "I would feel very frustrated working in an organization that relies entirely on gut feelings.",
    scale: MvpiScale.SCIENCE,
    subscale: "Aversions",
    reverseScored: false
  },
  {
    id: 3061,
    text: "I enjoy digging deep into advanced algorithms, research models, and scientific concepts.",
    scale: MvpiScale.SCIENCE,
    subscale: "Lifestyle",
    reverseScored: false
  },
  {
    id: 3062,
    text: "I find scientific formulas and statistical data modeling to be dry and uninspiring.",
    scale: MvpiScale.SCIENCE,
    subscale: "Aversions",
    reverseScored: true
  },
  {
    id: 3063,
    text: "Intuition and emotional intelligence are far more important in leadership than data models.",
    scale: MvpiScale.SCIENCE,
    subscale: "Beliefs",
    reverseScored: true
  },
  {
    id: 3064,
    text: "I prefer focusing on human relations, artistic styling, or direct sales over technical analytics.",
    scale: MvpiScale.SCIENCE,
    subscale: "Occupational Preferences",
    reverseScored: true
  },

  // SECURITY
  {
    id: 3065,
    text: "Maintaining stability, structure, and job security is far more important than rapid growth.",
    scale: MvpiScale.SECURITY,
    subscale: "Beliefs",
    reverseScored: false
  },
  {
    id: 3066,
    text: "I prefer organizations with highly predictable retirement plans, structured benefits, and long-term security.",
    scale: MvpiScale.SECURITY,
    subscale: "Occupational Preferences",
    reverseScored: false
  },
  {
    id: 3067,
    text: "I actively plan my career years in advance to minimize financial and employment risks.",
    scale: MvpiScale.SECURITY,
    subscale: "Lifestyle",
    reverseScored: false
  },
  {
    id: 3068,
    text: "I prefer standardized procedures with clear guidelines rather than open-ended experiments.",
    scale: MvpiScale.SECURITY,
    subscale: "Occupational Preferences",
    reverseScored: false
  },
  {
    id: 3069,
    text: "I would feel extremely anxious working in a chaotic start-up environment with high turnover.",
    scale: MvpiScale.SECURITY,
    subscale: "Aversions",
    reverseScored: false
  },
  {
    id: 3070,
    text: "I enjoy taking high-stakes career risks, starting businesses, and embracing uncertainty.",
    scale: MvpiScale.SECURITY,
    subscale: "Lifestyle",
    reverseScored: true
  },
  {
    id: 3071,
    text: "Strict corporate policies, detailed handbooks, and standard structures feel suffocating to me.",
    scale: MvpiScale.SECURITY,
    subscale: "Aversions",
    reverseScored: true
  },
  {
    id: 3072,
    text: "I think organizations should focus on innovative disruption rather than playing it safe.",
    scale: MvpiScale.SECURITY,
    subscale: "Beliefs",
    reverseScored: true
  },

  // TRADITION
  {
    id: 3073,
    text: "Respecting historical traditions, established morals, and legacy practices is key to social order.",
    scale: MvpiScale.TRADITION,
    subscale: "Beliefs",
    reverseScored: false
  },
  {
    id: 3074,
    text: "I highly value working in companies with deep heritage, history, and conservative standards.",
    scale: MvpiScale.TRADITION,
    subscale: "Occupational Preferences",
    reverseScored: false
  },
  {
    id: 3075,
    text: "I place a very high importance on traditional family values and moral principles in life.",
    scale: MvpiScale.TRADITION,
    subscale: "Lifestyle",
    reverseScored: false
  },
  {
    id: 3076,
    text: "I believe that employees should strictly adhere to established protocols without questioning legacy rules.",
    scale: MvpiScale.TRADITION,
    subscale: "Beliefs",
    reverseScored: false
  },
  {
    id: 3077,
    text: "I prefer working in conventional institutions (e.g., banking, law, military) rather than ultra-modern ones.",
    scale: MvpiScale.TRADITION,
    subscale: "Occupational Preferences",
    reverseScored: false
  },
  {
    id: 3078,
    text: "I believe that legacy institutions must be continuously dismantled and modernized.",
    scale: MvpiScale.TRADITION,
    subscale: "Beliefs",
    reverseScored: true
  },
  {
    id: 3079,
    text: "I prefer questioning conventional social norms rather than following standard traditions.",
    scale: MvpiScale.TRADITION,
    subscale: "Lifestyle",
    reverseScored: true
  },
  {
    id: 3080,
    text: "I find rigid, old-fashioned rules and ceremonial traditions to be obsolete and counterproductive.",
    scale: MvpiScale.TRADITION,
    subscale: "Aversions",
    reverseScored: true
  }
];
