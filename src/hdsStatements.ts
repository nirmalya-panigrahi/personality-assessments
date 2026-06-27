/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HdsScale, HpiStatement } from './types';

export const HDS_STATEMENTS: HpiStatement[] = [
  // ==========================================
  // EXCITABLE (1 to 16) - Easily annoyed, disappointed, quitting under pressure
  // ==========================================
  { id: 1, text: "I get easily frustrated when people do not keep up with my speed.", scale: HdsScale.EXCITABLE, subscale: "Easily Disappointed", reverseScored: false },
  { id: 2, text: "When projects encounter friction, my initial reaction is to walk away.", scale: HdsScale.EXCITABLE, subscale: "No Direction", reverseScored: false },
  { id: 3, text: "I find myself getting highly emotional when work outcomes are less than ideal.", scale: HdsScale.EXCITABLE, subscale: "Moody", reverseScored: false },
  { id: 4, text: "I quickly lose enthusiasm for new initiatives when they lose their initial momentum.", scale: HdsScale.EXCITABLE, subscale: "Easily Disappointed", reverseScored: false },
  { id: 5, text: "I rarely raise my voice or show visible frustration in business meetings.", scale: HdsScale.EXCITABLE, subscale: "Moody", reverseScored: true },
  { id: 6, text: "When under pressure, I occasionally express my irritation quite loudly.", scale: HdsScale.EXCITABLE, subscale: "Moody", reverseScored: false },
  { id: 7, text: "I tend to regret my emotional reactions to work setbacks after the fact.", scale: HdsScale.EXCITABLE, subscale: "Moody", reverseScored: false },
  { id: 8, text: "I can stay highly focused on a broken process without getting impatient.", scale: HdsScale.EXCITABLE, subscale: "Easily Disappointed", reverseScored: true },
  { id: 9, text: "Others have told me that I can be temperamental when projects go off-track.", scale: HdsScale.EXCITABLE, subscale: "Moody", reverseScored: false },
  { id: 10, text: "I find myself wanting to quit assignments when team members argue constantly.", scale: HdsScale.EXCITABLE, subscale: "No Direction", reverseScored: false },
  { id: 11, text: "I maintain a perfectly consistent level of enthusiasm, regardless of setbacks.", scale: HdsScale.EXCITABLE, subscale: "Easily Disappointed", reverseScored: true },
  { id: 12, text: "I get deeply disappointed in colleagues who fail to meet my expectations.", scale: HdsScale.EXCITABLE, subscale: "Easily Disappointed", reverseScored: false },
  { id: 13, text: "I tend to overreact to small administrative delays when facing deadlines.", scale: HdsScale.EXCITABLE, subscale: "Moody", reverseScored: false },
  { id: 14, text: "I am patient with colleagues who need extra time to adapt to changes.", scale: HdsScale.EXCITABLE, subscale: "Moody", reverseScored: true },
  { id: 15, text: "When stressed, I tend to jump from one task to another without completing any.", scale: HdsScale.EXCITABLE, subscale: "No Direction", reverseScored: false },
  { id: 16, text: "I find it hard to hide my disappointment when my ideas are rejected.", scale: HdsScale.EXCITABLE, subscale: "Easily Disappointed", reverseScored: false },

  // ==========================================
  // SKEPTICAL (17 to 31) - Suspicious, cynical, sensitive to feedback
  // ==========================================
  { id: 17, text: "When under intense delivery stress, I become suspicious of other teams' motives.", scale: HdsScale.SKEPTICAL, subscale: "Mistrusting", reverseScored: false },
  { id: 18, text: "I believe that most people cooperate only because they want something in return.", scale: HdsScale.SKEPTICAL, subscale: "Cynical", reverseScored: false },
  { id: 19, text: "I find myself looking for hidden agendas behind management announcements.", scale: HdsScale.SKEPTICAL, subscale: "Mistrusting", reverseScored: false },
  { id: 20, text: "I tend to remember negative feedback much longer than positive comments.", scale: HdsScale.SKEPTICAL, subscale: "Grudge Holding", reverseScored: false },
  { id: 21, text: "I believe that political alignment is more important than hard work in this company.", scale: HdsScale.SKEPTICAL, subscale: "Cynical", reverseScored: false },
  { id: 22, text: "I trust that most of my colleagues are completely honest with me.", scale: HdsScale.SKEPTICAL, subscale: "Mistrusting", reverseScored: true },
  { id: 23, text: "I often feel that people are trying to take credit for my contributions.", scale: HdsScale.SKEPTICAL, subscale: "Cynical", reverseScored: false },
  { id: 24, text: "I find it hard to forgive a coworker who has previously let me down.", scale: HdsScale.SKEPTICAL, subscale: "Grudge Holding", reverseScored: false },
  { id: 25, text: "I tend to expect the worst from people when starting a new corporate alliance.", scale: HdsScale.SKEPTICAL, subscale: "Mistrusting", reverseScored: false },
  { id: 26, text: "I believe that senior leadership has genuine concern for lower-level employees.", scale: HdsScale.SKEPTICAL, subscale: "Cynical", reverseScored: true },
  { id: 27, text: "I am quick to spot insincerity in others' compliments.", scale: HdsScale.SKEPTICAL, subscale: "Mistrusting", reverseScored: false },
  { id: 28, text: "I feel that criticism of my work is often motivated by personal jealousy.", scale: HdsScale.SKEPTICAL, subscale: "Cynical", reverseScored: false },
  { id: 29, text: "I assume that people will double-cross me if it benefits their career.", scale: HdsScale.SKEPTICAL, subscale: "Mistrusting", reverseScored: false },
  { id: 30, text: "I can easily put aside past conflicts and collaborate with old rivals.", scale: HdsScale.SKEPTICAL, subscale: "Grudge Holding", reverseScored: true },
  { id: 31, text: "I worry that colleagues talk negatively about my performance behind my back.", scale: HdsScale.SKEPTICAL, subscale: "Cynical", reverseScored: false },

  // ==========================================
  // CAUTIOUS (32 to 46) - Overly risk-averse, fearful of failure, slow to act
  // ==========================================
  { id: 32, text: "I prefer to miss an opportunity rather than make a costly mistake.", scale: HdsScale.CAUTIOUS, subscale: "Avoids Risk", reverseScored: false },
  { id: 33, text: "I worry extensively about failing before I begin a new major project.", scale: HdsScale.CAUTIOUS, subscale: "Fearful", reverseScored: false },
  { id: 34, text: "I delay making decisions until I have gathered every single piece of data.", scale: HdsScale.CAUTIOUS, subscale: "Slow to Act", reverseScored: false },
  { id: 35, text: "I feel highly comfortable taking bold, uncalculated commercial risks.", scale: HdsScale.CAUTIOUS, subscale: "Avoids Risk", reverseScored: true },
  { id: 36, text: "I worry that a single poor decision could permanently ruin my career reputation.", scale: HdsScale.CAUTIOUS, subscale: "Fearful", reverseScored: false },
  { id: 37, text: "I prefer to wait for others to test a new system before I adopt it.", scale: HdsScale.CAUTIOUS, subscale: "Slow to Act", reverseScored: false },
  { id: 38, text: "I am willing to speak up even if my opinions are unpopular.", scale: HdsScale.CAUTIOUS, subscale: "Fearful", reverseScored: true },
  { id: 39, text: "I avoid volunteering for high-visibility projects where success is not guaranteed.", scale: HdsScale.CAUTIOUS, subscale: "Avoids Risk", reverseScored: false },
  { id: 40, text: "I find myself second-guessing my choices even after they have been approved.", scale: HdsScale.CAUTIOUS, subscale: "Slow to Act", reverseScored: false },
  { id: 41, text: "I prefer standard operating procedures over trying novel, unproven ideas.", scale: HdsScale.CAUTIOUS, subscale: "Avoids Risk", reverseScored: false },
  { id: 42, text: "I feel anxious when I have to make a choice without senior approval.", scale: HdsScale.CAUTIOUS, subscale: "Fearful", reverseScored: false },
  { id: 43, text: "I can easily make high-impact decisions under tight deadlines without hesitation.", scale: HdsScale.CAUTIOUS, subscale: "Slow to Act", reverseScored: true },
  { id: 44, text: "I tend to over-analyze potential negative scenarios before starting anything.", scale: HdsScale.CAUTIOUS, subscale: "Fearful", reverseScored: false },
  { id: 45, text: "I would rather follow a safe path than push for a revolutionary transformation.", scale: HdsScale.CAUTIOUS, subscale: "Avoids Risk", reverseScored: false },
  { id: 46, text: "I worry about being blamed if a team project fails, even if it wasn't my fault.", scale: HdsScale.CAUTIOUS, subscale: "Fearful", reverseScored: false },

  // ==========================================
  // RESERVED (47 to 61) - Aloof, detached, uncommunicative
  // ==========================================
  { id: 47, text: "Under high stress, I withdraw and prefer to work entirely alone.", scale: HdsScale.RESERVED, subscale: "Aloof", reverseScored: false },
  { id: 48, text: "I believe that business relationships should remain strictly cold and transactional.", scale: HdsScale.RESERVED, subscale: "Detached", reverseScored: false },
  { id: 49, text: "I rarely share my personal thoughts or feelings with my coworkers.", scale: HdsScale.RESERVED, subscale: "Uncommunicative", reverseScored: false },
  { id: 50, text: "I easily empathize with colleagues when they are going through personal troubles.", scale: HdsScale.RESERVED, subscale: "Detached", reverseScored: true },
  { id: 51, text: "Others have described me as aloof, cold, or hard to read under pressure.", scale: HdsScale.RESERVED, subscale: "Aloof", reverseScored: false },
  { id: 52, text: "I find it exhausting to maintain continuous social contact throughout the workday.", scale: HdsScale.RESERVED, subscale: "Aloof", reverseScored: false },
  { id: 53, text: "I make a conscious effort to greet and socialize with my teammates daily.", scale: HdsScale.RESERVED, subscale: "Aloof", reverseScored: true },
  { id: 54, text: "I tend to ignore office politics and social dynamics entirely.", scale: HdsScale.RESERVED, subscale: "Detached", reverseScored: false },
  { id: 55, text: "I respond slowly to emails or chat messages when I am focused on my work.", scale: HdsScale.RESERVED, subscale: "Uncommunicative", reverseScored: false },
  { id: 56, text: "I prefer to hide my feelings rather than let others see my vulnerability.", scale: HdsScale.RESERVED, subscale: "Uncommunicative", reverseScored: false },
  { id: 57, text: "I find that dealing with other people's emotional issues at work is a distraction.", scale: HdsScale.RESERVED, subscale: "Detached", reverseScored: false },
  { id: 58, text: "I am highly approachable and love mentoring junior staff members.", scale: HdsScale.RESERVED, subscale: "Aloof", reverseScored: true },
  { id: 59, text: "I keep my office door closed or wear headphones to discourage casual chats.", scale: HdsScale.RESERVED, subscale: "Aloof", reverseScored: false },
  { id: 60, text: "I find it difficult to express warmth or enthusiasm when delivering feedback.", scale: HdsScale.RESERVED, subscale: "Uncommunicative", reverseScored: false },
  { id: 61, text: "I would rather deal with a server crash than a team interpersonal dispute.", scale: HdsScale.RESERVED, subscale: "Detached", reverseScored: false },

  // ==========================================
  // LEISURELY (62 to 76) - Passive-aggressive, stubborn, unappreciated
  // ==========================================
  { id: 62, text: "I privately disagree with company directives while outwardly appearing to conform.", scale: HdsScale.LEISURELY, subscale: "Passive-Aggressive", reverseScored: false },
  { id: 63, text: "I feel that my unique contributions are rarely appreciated by senior management.", scale: HdsScale.LEISURELY, subscale: "Unappreciated", reverseScored: false },
  { id: 64, text: "I become highly resistant when people try to rush my delivery speed.", scale: HdsScale.LEISURELY, subscale: "Resistant", reverseScored: false },
  { id: 65, text: "I believe that most supervisors do not understand the reality of our daily work.", scale: HdsScale.LEISURELY, subscale: "Unappreciated", reverseScored: false },
  { id: 66, text: "I am quick to voice my disagreements directly to my boss.", scale: HdsScale.LEISURELY, subscale: "Passive-Aggressive", reverseScored: true },
  { id: 67, text: "I tend to work at my own pace, regardless of external urgency or pressure.", scale: HdsScale.LEISURELY, subscale: "Resistant", reverseScored: false },
  { id: 68, text: "I feel annoyed when people ask me to justify how I spend my working hours.", scale: HdsScale.LEISURELY, subscale: "Resistant", reverseScored: false },
  { id: 69, text: "I feel that I get blamed for project delays that are actually others' fault.", scale: HdsScale.LEISURELY, subscale: "Unappreciated", reverseScored: false },
  { id: 70, text: "I am fully open to changing my work habits when given constructive feedback.", scale: HdsScale.LEISURELY, subscale: "Resistant", reverseScored: true },
  { id: 71, text: "I sometimes delay tasks on purpose when I feel the request is unreasonable.", scale: HdsScale.LEISURELY, subscale: "Passive-Aggressive", reverseScored: false },
  { id: 72, text: "I believe that hard work in this organization is met with more work, not reward.", scale: HdsScale.LEISURELY, subscale: "Unappreciated", reverseScored: false },
  { id: 73, text: "I find myself complying with rules on the surface while finding ways around them.", scale: HdsScale.LEISURELY, subscale: "Passive-Aggressive", reverseScored: false },
  { id: 74, text: "I respect authority figures and carry out their decisions without private resentment.", scale: HdsScale.LEISURELY, subscale: "Resistant", reverseScored: true },
  { id: 75, text: "I feel that my career progress has been unfairly restricted by bad managers.", scale: HdsScale.LEISURELY, subscale: "Unappreciated", reverseScored: false },
  { id: 76, text: "I prefer to work independently so I don't have to deal with others' micro-management.", scale: HdsScale.LEISURELY, subscale: "Resistant", reverseScored: false },

  // ==========================================
  // BOLD (77 to 91) - Arrogant, entitled, defensive
  // ==========================================
  { id: 77, text: "I believe that I possess superior strategic skills compared to most of my peers.", scale: HdsScale.BOLD, subscale: "Arrogant", reverseScored: false },
  { id: 78, text: "I find it highly difficult to admit when I have made an operational mistake.", scale: HdsScale.BOLD, subscale: "Arrogant", reverseScored: false },
  { id: 79, text: "I expect to be promoted rapidly because of my obvious talent and drive.", scale: HdsScale.BOLD, subscale: "Entitled", reverseScored: false },
  { id: 80, text: "I am highly receptive to constructive criticism and change my approach immediately.", scale: HdsScale.BOLD, subscale: "Arrogant", reverseScored: true },
  { id: 81, text: "I believe I am destined for an executive leadership role in this industry.", scale: HdsScale.BOLD, subscale: "Overconfident", reverseScored: false },
  { id: 82, text: "I sometimes ignore standard processes because they restrict my creative output.", scale: HdsScale.BOLD, subscale: "Entitled", reverseScored: false },
  { id: 83, text: "I value input from my colleagues and believe everyone's opinion has equal merit.", scale: HdsScale.BOLD, subscale: "Arrogant", reverseScored: true },
  { id: 84, text: "I tend to dominate group discussions because my ideas are usually the most logical.", scale: HdsScale.BOLD, subscale: "Overconfident", reverseScored: false },
  { id: 85, text: "I feel that I deserve special flexibility in my working hours and responsibilities.", scale: HdsScale.BOLD, subscale: "Entitled", reverseScored: false },
  { id: 86, text: "I have no doubt in my ability to turn around any failing business department.", scale: HdsScale.BOLD, subscale: "Overconfident", reverseScored: false },
  { id: 87, text: "I occasionally feel that my talents are far too big for my current job scope.", scale: HdsScale.BOLD, subscale: "Entitled", reverseScored: false },
  { id: 88, text: "I believe that apologizing to subordinates can undermine a leader's authority.", scale: HdsScale.BOLD, subscale: "Arrogant", reverseScored: false },
  { id: 89, text: "I am perfectly comfortable delegating high-stakes strategy to other team members.", scale: HdsScale.BOLD, subscale: "Overconfident", reverseScored: true },
  { id: 90, text: "I am confident that I can out-negotiate almost anyone in a commercial deal.", scale: HdsScale.BOLD, subscale: "Overconfident", reverseScored: false },
  { id: 91, text: "I feel that my achievements speak for themselves and I should not have to self-promote.", scale: HdsScale.BOLD, subscale: "Entitled", reverseScored: false },

  // ==========================================
  // MISCHIEVOUS (92 to 106) - Boundary-testing, impulsive, risk-seeking
  // ==========================================
  { id: 92, text: "I enjoy testing the limits of company policies to see what is permissible.", scale: HdsScale.MISCHIEVOUS, subscale: "Limit Testing", reverseScored: false },
  { id: 93, text: "I make major decisions based on raw intuition rather than waiting for formal data.", scale: HdsScale.MISCHIEVOUS, subscale: "Impulsive", reverseScored: false },
  { id: 94, text: "I thrive on the thrill of high-stakes, risky commercial deals.", scale: HdsScale.MISCHIEVOUS, subscale: "Risk Seeking", reverseScored: false },
  { id: 95, text: "I prefer a highly structured environment with strict rules and boundaries.", scale: HdsScale.MISCHIEVOUS, subscale: "Limit Testing", reverseScored: true },
  { id: 96, text: "I can easily charm or talk my way out of difficult situations at work.", scale: HdsScale.MISCHIEVOUS, subscale: "Limit Testing", reverseScored: false },
  { id: 97, text: "I get bored rapidly with routine execution and look for excitement elsewhere.", scale: HdsScale.MISCHIEVOUS, subscale: "Risk Seeking", reverseScored: false },
  { id: 98, text: "I carefully evaluate the long-term consequences before taking any business action.", scale: HdsScale.MISCHIEVOUS, subscale: "Impulsive", reverseScored: true },
  { id: 99, text: "I am highly comfortable bypassing standard approval channels to close a deal.", scale: HdsScale.MISCHIEVOUS, subscale: "Limit Testing", reverseScored: false },
  { id: 100, text: "I enjoy the feeling of adrenaline when handling a major operating emergency.", scale: HdsScale.MISCHIEVOUS, subscale: "Risk Seeking", reverseScored: false },
  { id: 101, text: "I believe that asking for forgiveness is much better than waiting for permission.", scale: HdsScale.MISCHIEVOUS, subscale: "Limit Testing", reverseScored: false },
  { id: 102, text: "I make promises to clients or stakeholders even if I am not sure we can deliver.", scale: HdsScale.MISCHIEVOUS, subscale: "Impulsive", reverseScored: false },
  { id: 103, text: "I am highly disciplined and never act on sudden whims or impulses.", scale: HdsScale.MISCHIEVOUS, subscale: "Impulsive", reverseScored: true },
  { id: 104, text: "I enjoy pitching highly experimental and risky business concepts to investors.", scale: HdsScale.MISCHIEVOUS, subscale: "Risk Seeking", reverseScored: false },
  { id: 105, text: "I have sometimes broken corporate rules to achieve what I believed was a better result.", scale: HdsScale.MISCHIEVOUS, subscale: "Limit Testing", reverseScored: false },
  { id: 106, text: "I find the details of compliance audits to be extremely boring and restrictive.", scale: HdsScale.MISCHIEVOUS, subscale: "Limit Testing", reverseScored: false },

  // ==========================================
  // COLORFUL (107 to 121) - Expressive, dramatic, attention-seeking
  // ==========================================
  { id: 107, text: "I love being the center of attention during company gatherings and presentations.", scale: HdsScale.COLORFUL, subscale: "Attention Seeking", reverseScored: false },
  { id: 108, text: "I tend to express my opinions with high drama and vivid language.", scale: HdsScale.COLORFUL, subscale: "Dramatic", reverseScored: false },
  { id: 109, text: "I find it easy to captivate a large audience with spontaneous storytelling.", scale: HdsScale.COLORFUL, subscale: "Expressive", reverseScored: false },
  { id: 110, text: "I prefer to listen quietly and avoid drawing any attention to myself.", scale: HdsScale.COLORFUL, subscale: "Attention Seeking", reverseScored: true },
  { id: 111, text: "I enjoy wearing eye-catching clothing or accessories in a professional setting.", scale: HdsScale.COLORFUL, subscale: "Expressive", reverseScored: false },
  { id: 112, text: "I sometimes exaggerate my achievements to make my stories more engaging.", scale: HdsScale.COLORFUL, subscale: "Dramatic", reverseScored: false },
  { id: 113, text: "I feel highly uncomfortable when I have to speak in front of a large group.", scale: HdsScale.COLORFUL, subscale: "Attention Seeking", reverseScored: true },
  { id: 114, text: "I love hosting corporate events, celebrations, and team-building workshops.", scale: HdsScale.COLORFUL, subscale: "Expressive", reverseScored: false },
  { id: 115, text: "I find it easy to energize a room when spirits are low.", scale: HdsScale.COLORFUL, subscale: "Expressive", reverseScored: false },
  { id: 116, text: "I struggle to work in an isolated environment where I cannot interact with others.", scale: HdsScale.COLORFUL, subscale: "Attention Seeking", reverseScored: false },
  { id: 117, text: "I tend to over-communicate and send detailed narrative updates to my team.", scale: HdsScale.COLORFUL, subscale: "Expressive", reverseScored: false },
  { id: 118, text: "I prefer simple, matter-of-fact data exchanges over elaborate presentations.", scale: HdsScale.COLORFUL, subscale: "Dramatic", reverseScored: true },
  { id: 119, text: "I thrive when given the opportunity to present my team's success to executives.", scale: HdsScale.COLORFUL, subscale: "Attention Seeking", reverseScored: false },
  { id: 120, text: "I sometimes interrupt colleagues during meetings because of my intense energy.", scale: HdsScale.COLORFUL, subscale: "Dramatic", reverseScored: false },
  { id: 121, text: "I enjoy sharing personal stories about my hobbies and adventures with clients.", scale: HdsScale.COLORFUL, subscale: "Expressive", reverseScored: false },

  // ==========================================
  // IMAGINATIVE (122 to 136) - Eccentric, creative, overcomplicating simple matters
  // ==========================================
  { id: 122, text: "I often come up with highly unconventional ideas that others find hard to grasp.", scale: HdsScale.IMAGINATIVE, subscale: "Eccentric", reverseScored: false },
  { id: 123, text: "I tend to overcomplicate simple tasks by looking for hidden, advanced solutions.", scale: HdsScale.IMAGINATIVE, subscale: "Overcomplicating", reverseScored: false },
  { id: 124, text: "I am fascinated by abstract, visionary concepts that have no immediate utility.", scale: HdsScale.IMAGINATIVE, subscale: "Creative", reverseScored: false },
  { id: 125, text: "I prefer straightforward, practical solutions over high-concept innovations.", scale: HdsScale.IMAGINATIVE, subscale: "Creative", reverseScored: true },
  { id: 126, text: "I think about business problems in highly unique ways compared to standard industry models.", scale: HdsScale.IMAGINATIVE, subscale: "Eccentric", reverseScored: false },
  { id: 127, text: "I easily lose interest in projects once the main creative problem has been solved.", scale: HdsScale.IMAGINATIVE, subscale: "Creative", reverseScored: false },
  { id: 128, text: "I always structure my proposals using standard corporate layouts and paradigms.", scale: HdsScale.IMAGINATIVE, subscale: "Eccentric", reverseScored: true },
  { id: 129, text: "I believe that traditional corporate structures are obsolete and should be disrupted.", scale: HdsScale.IMAGINATIVE, subscale: "Eccentric", reverseScored: false },
  { id: 130, text: "I occasionally suggest eccentric ideas just to see how the team will react.", scale: HdsScale.IMAGINATIVE, subscale: "Eccentric", reverseScored: false },
  { id: 131, text: "I enjoy writing theoretical think-pieces or strategic whitepapers about the future.", scale: HdsScale.IMAGINATIVE, subscale: "Creative", reverseScored: false },
  { id: 132, text: "I am highly focused on immediate delivery and ignore long-term futuristic trends.", scale: HdsScale.IMAGINATIVE, subscale: "Creative", reverseScored: true },
  { id: 133, text: "I find myself daydreaming about revolutionary startup models during routine work.", scale: HdsScale.IMAGINATIVE, subscale: "Creative", reverseScored: false },
  { id: 134, text: "I occasionally introduce unnecessary complex technology to solve basic problems.", scale: HdsScale.IMAGINATIVE, subscale: "Overcomplicating", reverseScored: false },
  { id: 135, text: "I believe that logic is often less powerful than intuitive, creative leaps.", scale: HdsScale.IMAGINATIVE, subscale: "Creative", reverseScored: false },
  { id: 136, text: "I find standard operational meetings to be an intellectual waste of time.", scale: HdsScale.IMAGINATIVE, subscale: "Eccentric", reverseScored: false },

  // ==========================================
  // DILIGENT (137 to 152) - Micro-managing, perfectionistic, picky, demanding
  // ==========================================
  { id: 137, text: "I cannot tolerate minor formatting errors or typos in any team document.", scale: HdsScale.DILIGENT, subscale: "Perfectionistic", reverseScored: false },
  { id: 138, text: "I find it highly difficult to delegate important tasks because others might make mistakes.", scale: HdsScale.DILIGENT, subscale: "Micro-managing", reverseScored: false },
  { id: 139, text: "I hold myself and my team to exceptionally high, uncompromising standards.", scale: HdsScale.DILIGENT, subscale: "Picky", reverseScored: false },
  { id: 140, text: "I am comfortable submitting draft-quality work to get quick early feedback.", scale: HdsScale.DILIGENT, subscale: "Perfectionistic", reverseScored: true },
  { id: 141, text: "I feel the need to supervise subordinates closely to ensure quality standards.", scale: HdsScale.DILIGENT, subscale: "Micro-managing", reverseScored: false },
  { id: 142, text: "I get highly anxious when work is completed outside of the predefined format.", scale: HdsScale.DILIGENT, subscale: "Picky", reverseScored: false },
  { id: 143, text: "I value rapid delivery much more than absolute perfection in operations.", scale: HdsScale.DILIGENT, subscale: "Perfectionistic", reverseScored: true },
  { id: 144, text: "I keep highly detailed lists and tracking sheets for all project components.", scale: HdsScale.DILIGENT, subscale: "Perfectionistic", reverseScored: false },
  { id: 145, text: "I often find myself micro-managing colleagues to prevent project failures.", scale: HdsScale.DILIGENT, subscale: "Micro-managing", reverseScored: false },
  { id: 146, text: "I spend substantial extra hours polishing details that others rarely notice.", scale: HdsScale.DILIGENT, subscale: "Perfectionistic", reverseScored: false },
  { id: 147, text: "I trust my team to deliver their tasks without any oversight from me.", scale: HdsScale.DILIGENT, subscale: "Micro-managing", reverseScored: true },
  { id: 148, text: "I tend to point out minor flaws in others' performance immediately.", scale: HdsScale.DILIGENT, subscale: "Picky", reverseScored: false },
  { id: 149, text: "I find it very stressful when my structured calendar is disrupted by sudden changes.", scale: HdsScale.DILIGENT, subscale: "Picky", reverseScored: false },
  { id: 150, text: "I believe that high performance is born from exhaustive planning and documentation.", scale: HdsScale.DILIGENT, subscale: "Perfectionistic", reverseScored: false },
  { id: 151, text: "I am highly comfortable with unstructured, organic team workflows.", scale: HdsScale.DILIGENT, subscale: "Picky", reverseScored: true },
  { id: 152, text: "I get irritated when team members submit slides with misaligned text blocks.", scale: HdsScale.DILIGENT, subscale: "Picky", reverseScored: false },

  // ==========================================
  // DUTIFUL (153 to 168) - Overly compliant, eager to please, lacks autonomy
  // ==========================================
  { id: 153, text: "I make sure to obtain my supervisor's explicit approval before any standard action.", scale: HdsScale.DUTIFUL, subscale: "Eager to Please", reverseScored: false },
  { id: 154, text: "I strictly follow corporate guidelines, even when they seem slow and inefficient.", scale: HdsScale.DUTIFUL, subscale: "Conformist", reverseScored: false },
  { id: 155, text: "I place a very high value on corporate loyalty and staying aligned with superiors.", scale: HdsScale.DUTIFUL, subscale: "Loyal", reverseScored: false },
  { id: 156, text: "I am highly comfortable making major business decisions entirely on my own.", scale: HdsScale.DUTIFUL, subscale: "Eager to Please", reverseScored: true },
  { id: 157, text: "I avoid arguing with my supervisor, even when I am certain their decision is wrong.", scale: HdsScale.DUTIFUL, subscale: "Eager to Please", reverseScored: false },
  { id: 158, text: "I work hard to fit in with the corporate culture and adopt its values.", scale: HdsScale.DUTIFUL, subscale: "Conformist", reverseScored: false },
  { id: 159, text: "I am willing to challenge leadership directives when they are counterproductive.", scale: HdsScale.DUTIFUL, subscale: "Eager to Please", reverseScored: true },
  { id: 160, text: "I feel highly anxious when I have to represent my team in a high-stakes executive forum.", scale: HdsScale.DUTIFUL, subscale: "Eager to Please", reverseScored: false },
  { id: 161, text: "I always defer to the opinions of more senior colleagues during key discussions.", scale: HdsScale.DUTIFUL, subscale: "Conformist", reverseScored: false },
  { id: 162, text: "I pride myself on being an exceptionally loyal company citizen.", scale: HdsScale.DUTIFUL, subscale: "Loyal", reverseScored: false },
  { id: 163, text: "I prefer working on tasks where the instructions and goals are completely clear.", scale: HdsScale.DUTIFUL, subscale: "Conformist", reverseScored: false },
  { id: 164, text: "I enjoy breaking traditional rules to establish a new operational paradigm.", scale: HdsScale.DUTIFUL, subscale: "Conformist", reverseScored: true },
  { id: 165, text: "I find comfort in knowing that senior executives are responsible for our high-level strategy.", scale: HdsScale.DUTIFUL, subscale: "Loyal", reverseScored: false },
  { id: 166, text: "I worry about expressing thoughts that could disrupt my relationship with management.", scale: HdsScale.DUTIFUL, subscale: "Eager to Please", reverseScored: false },
  { id: 167, text: "I prefer to follow established protocols rather than taking individual initiatives.", scale: HdsScale.DUTIFUL, subscale: "Conformist", reverseScored: false },
  { id: 168, text: "I seek continuous feedback from my supervisor to ensure I am meeting their vision.", scale: HdsScale.DUTIFUL, subscale: "Eager to Please", reverseScored: false }
];
