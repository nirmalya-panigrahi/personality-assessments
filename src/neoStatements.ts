/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HpiStatement, NeopiScale } from './types';

// NEO-PI-3 30 facets mapped across 5 major domains. 8 items per facet = 240 items.
export const NEO_STATEMENTS: HpiStatement[] = [
  // --- NEUROTICISM (Scale 1) ---
  // Anxiety (N1)
  { id: 4001, text: "I often feel tense, jittery, or apprehensive without any clear reason.", scale: NeopiScale.NEUROTICISM, subscale: "Anxiety (N1)", reverseScored: false },
  { id: 4002, text: "I worry a lot about potential mistakes or future complications.", scale: NeopiScale.NEUROTICISM, subscale: "Anxiety (N1)", reverseScored: false },
  { id: 4003, text: "I rarely experience persistent worries or general apprehension.", scale: NeopiScale.NEUROTICISM, subscale: "Anxiety (N1)", reverseScored: true },
  { id: 4004, text: "In stressful conditions, I find it easy to maintain an internal calm.", scale: NeopiScale.NEUROTICISM, subscale: "Anxiety (N1)", reverseScored: true },
  { id: 4005, text: "I am easily startled by sudden changes in my environment.", scale: NeopiScale.NEUROTICISM, subscale: "Anxiety (N1)", reverseScored: false },
  { id: 4006, text: "I fear the worst in uncertain professional situations.", scale: NeopiScale.NEUROTICISM, subscale: "Anxiety (N1)", reverseScored: false },
  { id: 4007, text: "I feel secure about my personal safety and career progress.", scale: NeopiScale.NEUROTICISM, subscale: "Anxiety (N1)", reverseScored: true },
  { id: 4008, text: "Even when things go wrong, I do not get anxious or flustered.", scale: NeopiScale.NEUROTICISM, subscale: "Anxiety (N1)", reverseScored: true },

  // Angry Hostility (N2)
  { id: 4009, text: "I get frustrated easily when things do not go according to plan.", scale: NeopiScale.NEUROTICISM, subscale: "Angry Hostility (N2)", reverseScored: false },
  { id: 4010, text: "It takes very little to make me feel resentful or irritated.", scale: NeopiScale.NEUROTICISM, subscale: "Angry Hostility (N2)", reverseScored: false },
  { id: 4011, text: "I am known as a patient person who rarely gets angry.", scale: NeopiScale.NEUROTICISM, subscale: "Angry Hostility (N2)", reverseScored: true },
  { id: 4012, text: "I can easily overlook other people's annoying habits.", scale: NeopiScale.NEUROTICISM, subscale: "Angry Hostility (N2)", reverseScored: true },
  { id: 4013, text: "I sometimes feel quite angry when people treat me unfairly.", scale: NeopiScale.NEUROTICISM, subscale: "Angry Hostility (N2)", reverseScored: false },
  { id: 4014, text: "I have a hot temper that can flare up quickly.", scale: NeopiScale.NEUROTICISM, subscale: "Angry Hostility (N2)", reverseScored: false },
  { id: 4015, text: "I rarely lose my temper, even under intense provocation.", scale: NeopiScale.NEUROTICISM, subscale: "Angry Hostility (N2)", reverseScored: true },
  { id: 4016, text: "I am gentle and slow to anger in all my personal dealings.", scale: NeopiScale.NEUROTICISM, subscale: "Angry Hostility (N2)", reverseScored: true },

  // Depression (N3)
  { id: 4017, text: "I often feel sad, discouraged, or downhearted.", scale: NeopiScale.NEUROTICISM, subscale: "Depression (N3)", reverseScored: false },
  { id: 4018, text: "Sometimes I feel completely worthless or hopeless about the future.", scale: NeopiScale.NEUROTICISM, subscale: "Depression (N3)", reverseScored: false },
  { id: 4019, text: "I am generally cheerful and optimistic about life.", scale: NeopiScale.NEUROTICISM, subscale: "Depression (N3)", reverseScored: true },
  { id: 4020, text: "I rarely feel lonely, blue, or emotionally dejected.", scale: NeopiScale.NEUROTICISM, subscale: "Depression (N3)", reverseScored: true },
  { id: 4021, text: "I tend to focus on the negative aspects of my current circumstances.", scale: NeopiScale.NEUROTICISM, subscale: "Depression (N3)", reverseScored: false },
  { id: 4022, text: "I feel a sense of melancholy when looking back on my life.", scale: NeopiScale.NEUROTICISM, subscale: "Depression (N3)", reverseScored: false },
  { id: 4023, text: "I find it easy to recover my spirits when things go wrong.", scale: NeopiScale.NEUROTICISM, subscale: "Depression (N3)", reverseScored: true },
  { id: 4024, text: "I feel full of life and rarely experience low moods.", scale: NeopiScale.NEUROTICISM, subscale: "Depression (N3)", reverseScored: true },

  // Self-Consciousness (N4)
  { id: 4025, text: "I feel extremely self-conscious and awkward around strangers.", scale: NeopiScale.NEUROTICISM, subscale: "Self-Consciousness (N4)", reverseScored: false },
  { id: 4026, text: "I worry a great deal about looking foolish or saying the wrong thing.", scale: NeopiScale.NEUROTICISM, subscale: "Self-Consciousness (N4)", reverseScored: false },
  { id: 4027, text: "I feel perfectly comfortable in social settings and large crowds.", scale: NeopiScale.NEUROTICISM, subscale: "Self-Consciousness (N4)", reverseScored: true },
  { id: 4028, text: "I have no trouble speaking up or standing out in public meetings.", scale: NeopiScale.NEUROTICISM, subscale: "Self-Consciousness (N4)", reverseScored: true },
  { id: 4029, text: "I am very sensitive to criticism or perceived social rejection.", scale: NeopiScale.NEUROTICISM, subscale: "Self-Consciousness (N4)", reverseScored: false },
  { id: 4030, text: "I worry that other people are constantly evaluating or judging me.", scale: NeopiScale.NEUROTICISM, subscale: "Self-Consciousness (N4)", reverseScored: false },
  { id: 4031, text: "I am confident that my social presentation is well-received.", scale: NeopiScale.NEUROTICISM, subscale: "Self-Consciousness (N4)", reverseScored: true },
  { id: 4032, text: "I feel relaxed and unbothered even when all eyes are on me.", scale: NeopiScale.NEUROTICISM, subscale: "Self-Consciousness (N4)", reverseScored: true },

  // Impulsiveness (N5)
  { id: 4033, text: "I struggle to resist urges or cravings when I set my mind to something.", scale: NeopiScale.NEUROTICISM, subscale: "Impulsiveness (N5)", reverseScored: false },
  { id: 4034, text: "I often buy things or make decisions on the spur of the moment.", scale: NeopiScale.NEUROTICISM, subscale: "Impulsiveness (N5)", reverseScored: false },
  { id: 4035, text: "I have strong self-control and rarely give in to temptation.", scale: NeopiScale.NEUROTICISM, subscale: "Impulsiveness (N5)", reverseScored: true },
  { id: 4036, text: "I can easily postpone gratification to achieve long-term objectives.", scale: NeopiScale.NEUROTICISM, subscale: "Impulsiveness (N5)", reverseScored: true },
  { id: 4037, text: "When I want something, I want it immediately and find it hard to wait.", scale: NeopiScale.NEUROTICISM, subscale: "Impulsiveness (N5)", reverseScored: false },
  { id: 4038, text: "I sometimes overindulge in foods, drinks, or leisure activities.", scale: NeopiScale.NEUROTICISM, subscale: "Impulsiveness (N5)", reverseScored: false },
  { id: 4039, text: "I have a calm, disciplined approach to managing my cravings.", scale: NeopiScale.NEUROTICISM, subscale: "Impulsiveness (N5)", reverseScored: true },
  { id: 4040, text: "I rarely regret my immediate purchasing or eating habits.", scale: NeopiScale.NEUROTICISM, subscale: "Impulsiveness (N5)", reverseScored: true },

  // Vulnerability (N6)
  { id: 4041, text: "I panic or feel helpless when facing unexpected emergencies.", scale: NeopiScale.NEUROTICISM, subscale: "Vulnerability (N6)", reverseScored: false },
  { id: 4042, text: "Under extreme pressure, I find it difficult to think clearly or decide.", scale: NeopiScale.NEUROTICISM, subscale: "Vulnerability (N6)", reverseScored: false },
  { id: 4043, text: "I can handle crises and stressful situations with high competence.", scale: NeopiScale.NEUROTICISM, subscale: "Vulnerability (N6)", reverseScored: true },
  { id: 4044, text: "I feel steady and dependable even during a corporate disaster.", scale: NeopiScale.NEUROTICISM, subscale: "Vulnerability (N6)", reverseScored: true },
  { id: 4045, text: "I lean heavily on others for direction when things go wrong.", scale: NeopiScale.NEUROTICISM, subscale: "Vulnerability (N6)", reverseScored: false },
  { id: 4046, text: "I feel overwhelmed when several complex demands occur at once.", scale: NeopiScale.NEUROTICISM, subscale: "Vulnerability (N6)", reverseScored: false },
  { id: 4047, text: "I consider myself emotionally resilient and hard to rattle.", scale: NeopiScale.NEUROTICISM, subscale: "Vulnerability (N6)", reverseScored: true },
  { id: 4048, text: "I am confident in my ability to handle any critical challenge.", scale: NeopiScale.NEUROTICISM, subscale: "Vulnerability (N6)", reverseScored: true },

  // --- EXTRAVERSION (Scale 2) ---
  // Warmth (E1)
  { id: 4049, text: "I am a warm, affectionate, and genuinely friendly person.", scale: NeopiScale.EXTRAVERSION, subscale: "Warmth (E1)", reverseScored: false },
  { id: 4050, text: "I show a lot of appreciation and positive emotion toward others.", scale: NeopiScale.EXTRAVERSION, subscale: "Warmth (E1)", reverseScored: false },
  { id: 4051, text: "I am somewhat cold, distant, or formal in my social relations.", scale: NeopiScale.EXTRAVERSION, subscale: "Warmth (E1)", reverseScored: true },
  { id: 4052, text: "I prefer keeping a professional distance from colleagues.", scale: NeopiScale.EXTRAVERSION, subscale: "Warmth (E1)", reverseScored: true },
  { id: 4053, text: "I enjoy greeting others with enthusiasm and genuine happiness.", scale: NeopiScale.EXTRAVERSION, subscale: "Warmth (E1)", reverseScored: false },
  { id: 4054, text: "I find it easy to express affection and closeness to friends.", scale: NeopiScale.EXTRAVERSION, subscale: "Warmth (E1)", reverseScored: false },
  { id: 4055, text: "I am reserved and slow to show warm feelings to new people.", scale: NeopiScale.EXTRAVERSION, subscale: "Warmth (E1)", reverseScored: true },
  { id: 4056, text: "I find highly emotional and affectionate displays uncomfortable.", scale: NeopiScale.EXTRAVERSION, subscale: "Warmth (E1)", reverseScored: true },

  // Gregariousness (E2)
  { id: 4057, text: "I love being surrounded by crowds, social mixers, and parties.", scale: NeopiScale.EXTRAVERSION, subscale: "Gregariousness (E2)", reverseScored: false },
  { id: 4058, text: "I enjoy active social gathering environments with lots of chatter.", scale: NeopiScale.EXTRAVERSION, subscale: "Gregariousness (E2)", reverseScored: false },
  { id: 4059, text: "I prefer quiet, solitary evenings over busy social events.", scale: NeopiScale.EXTRAVERSION, subscale: "Gregariousness (E2)", reverseScored: true },
  { id: 4060, text: "I actively avoid large social gatherings where I have to mingle.", scale: NeopiScale.EXTRAVERSION, subscale: "Gregariousness (E2)", reverseScored: true },
  { id: 4061, text: "I feel energized and alive when interacting in a group.", scale: NeopiScale.EXTRAVERSION, subscale: "Gregariousness (E2)", reverseScored: false },
  { id: 4062, text: "I quickly make friends with people I have just met.", scale: NeopiScale.EXTRAVERSION, subscale: "Gregariousness (E2)", reverseScored: false },
  { id: 4063, text: "I require plenty of alone time to recharge my social battery.", scale: NeopiScale.EXTRAVERSION, subscale: "Gregariousness (E2)", reverseScored: true },
  { id: 4064, text: "I find large groups of people exhausting and distracting.", scale: NeopiScale.EXTRAVERSION, subscale: "Gregariousness (E2)", reverseScored: true },

  // Assertiveness (E3)
  { id: 4065, text: "I readily take charge of projects and direct others.", scale: NeopiScale.EXTRAVERSION, subscale: "Assertiveness (E3)", reverseScored: false },
  { id: 4066, text: "I am a dominant person who speaks up forcefully in meetings.", scale: NeopiScale.EXTRAVERSION, subscale: "Assertiveness (E3)", reverseScored: false },
  { id: 4067, text: "I prefer to let others make final decisions and lead.", scale: NeopiScale.EXTRAVERSION, subscale: "Assertiveness (E3)", reverseScored: true },
  { id: 4068, text: "I am quiet and tend to stay in the background during group work.", scale: NeopiScale.EXTRAVERSION, subscale: "Assertiveness (E3)", reverseScored: true },
  { id: 4069, text: "I easily assert my opinions and do not get intimidated by authority.", scale: NeopiScale.EXTRAVERSION, subscale: "Assertiveness (E3)", reverseScored: false },
  { id: 4070, text: "I would describe myself as a natural leader and influencer.", scale: NeopiScale.EXTRAVERSION, subscale: "Assertiveness (E3)", reverseScored: false },
  { id: 4071, text: "I prefer keeping my opinions to myself to avoid arguments.", scale: NeopiScale.EXTRAVERSION, subscale: "Assertiveness (E3)", reverseScored: true },
  { id: 4072, text: "I tend to back down when others display strong aggression.", scale: NeopiScale.EXTRAVERSION, subscale: "Assertiveness (E3)", reverseScored: true },

  // Activity (E4)
  { id: 4073, text: "I live a fast-paced, high-energy life with a busy schedule.", scale: NeopiScale.EXTRAVERSION, subscale: "Activity (E4)", reverseScored: false },
  { id: 4074, text: "I am always on the go and have high physical vitality.", scale: NeopiScale.EXTRAVERSION, subscale: "Activity (E4)", reverseScored: false },
  { id: 4075, text: "I prefer a relaxed, slow-paced lifestyle with lots of leisure.", scale: NeopiScale.EXTRAVERSION, subscale: "Activity (E4)", reverseScored: true },
  { id: 4076, text: "I work slowly and systematically without rushing.", scale: NeopiScale.EXTRAVERSION, subscale: "Activity (E4)", reverseScored: true },
  { id: 4077, text: "I enjoy keeping busy and fill my day with active tasks.", scale: NeopiScale.EXTRAVERSION, subscale: "Activity (E4)", reverseScored: false },
  { id: 4078, text: "I wake up filled with energy and ready to execute.", scale: NeopiScale.EXTRAVERSION, subscale: "Activity (E4)", reverseScored: false },
  { id: 4079, text: "I tire easily and prefer low-intensity hobbies.", scale: NeopiScale.EXTRAVERSION, subscale: "Activity (E4)", reverseScored: true },
  { id: 4080, text: "I like to take my time and dislike hectic situations.", scale: NeopiScale.EXTRAVERSION, subscale: "Activity (E4)", reverseScored: true },

  // Excitement-Seeking (E5)
  { id: 4081, text: "I thrive on high adventure, physical risks, and intense thrills.", scale: NeopiScale.EXTRAVERSION, subscale: "Excitement-Seeking (E5)", reverseScored: false },
  { id: 4082, text: "I love bright lights, loud music, and wild sensory inputs.", scale: NeopiScale.EXTRAVERSION, subscale: "Excitement-Seeking (E5)", reverseScored: false },
  { id: 4083, text: "I prefer quiet, safe, and highly predictable environments.", scale: NeopiScale.EXTRAVERSION, subscale: "Excitement-Seeking (E5)", reverseScored: true },
  { id: 4084, text: "I have no desire to participate in extreme sports or dangerous events.", scale: NeopiScale.EXTRAVERSION, subscale: "Excitement-Seeking (E5)", reverseScored: true },
  { id: 4085, text: "I get bored quickly when everything is safe and routine.", scale: NeopiScale.EXTRAVERSION, subscale: "Excitement-Seeking (E5)", reverseScored: false },
  { id: 4086, text: "I enjoy the adrenaline rush of high-stakes gambling or competitive risk.", scale: NeopiScale.EXTRAVERSION, subscale: "Excitement-Seeking (E5)", reverseScored: false },
  { id: 4087, text: "I prefer quiet family dinners to wild nights out in the city.", scale: NeopiScale.EXTRAVERSION, subscale: "Excitement-Seeking (E5)", reverseScored: true },
  { id: 4088, text: "I find sudden, loud thrills to be stressful rather than fun.", scale: NeopiScale.EXTRAVERSION, subscale: "Excitement-Seeking (E5)", reverseScored: true },

  // Positive Emotions (E6)
  { id: 4089, text: "I am generally high-spirited, joyful, and optimistic.", scale: NeopiScale.EXTRAVERSION, subscale: "Positive Emotions (E6)", reverseScored: false },
  { id: 4090, text: "I laugh easily and seek out cheerful company.", scale: NeopiScale.EXTRAVERSION, subscale: "Positive Emotions (E6)", reverseScored: false },
  { id: 4091, text: "I am rarely high-spirited or particularly enthusiastic.", scale: NeopiScale.EXTRAVERSION, subscale: "Positive Emotions (E6)", reverseScored: true },
  { id: 4092, text: "I take life very seriously and rarely engage in silly humor.", scale: NeopiScale.EXTRAVERSION, subscale: "Positive Emotions (E6)", reverseScored: true },
  { id: 4093, text: "I feel a sense of wonder and happiness on a daily basis.", scale: NeopiScale.EXTRAVERSION, subscale: "Positive Emotions (E6)", reverseScored: false },
  { id: 4094, text: "I love sharing jokes, smiling, and spreading joy to others.", scale: NeopiScale.EXTRAVERSION, subscale: "Positive Emotions (E6)", reverseScored: false },
  { id: 4095, text: "I am a solemn, quiet person who keeps feelings under tight control.", scale: NeopiScale.EXTRAVERSION, subscale: "Positive Emotions (E6)", reverseScored: true },
  { id: 4096, text: "I rarely express high excitement even when good things happen.", scale: NeopiScale.EXTRAVERSION, subscale: "Positive Emotions (E6)", reverseScored: true },

  // --- OPENNESS TO EXPERIENCE (Scale 3) ---
  // Fantasy (O1)
  { id: 4097, text: "I have a highly active imagination and daydream frequently.", scale: NeopiScale.OPENNESS, subscale: "Fantasy (O1)", reverseScored: false },
  { id: 4098, text: "I love exploring rich fantasy worlds, science fiction, or myths.", scale: NeopiScale.OPENNESS, subscale: "Fantasy (O1)", reverseScored: false },
  { id: 4099, text: "I focus strictly on reality and rarely waste time daydreaming.", scale: NeopiScale.OPENNESS, subscale: "Fantasy (O1)", reverseScored: true },
  { id: 4100, text: "I prefer concrete facts and actual observations to speculation.", scale: NeopiScale.OPENNESS, subscale: "Fantasy (O1)", reverseScored: true },
  { id: 4101, text: "I enjoy creating elaborate stories or imagining alternate futures.", scale: NeopiScale.OPENNESS, subscale: "Fantasy (O1)", reverseScored: false },
  { id: 4102, text: "I sometimes lose myself in deep speculative thoughts.", scale: NeopiScale.OPENNESS, subscale: "Fantasy (O1)", reverseScored: false },
  { id: 4103, text: "I am a highly practical, down-to-earth person with zero fantasy interest.", scale: NeopiScale.OPENNESS, subscale: "Fantasy (O1)", reverseScored: true },
  { id: 4104, text: "I find daydreaming to be a foolish waste of mental energy.", scale: NeopiScale.OPENNESS, subscale: "Fantasy (O1)", reverseScored: true },

  // Aesthetics (O2)
  { id: 4105, text: "I am deeply moved by music, poetry, and fine art.", scale: NeopiScale.OPENNESS, subscale: "Aesthetics (O2)", reverseScored: false },
  { id: 4106, text: "I find aesthetic design and balance essential for my life.", scale: NeopiScale.OPENNESS, subscale: "Aesthetics (O2)", reverseScored: false },
  { id: 4107, text: "I have very little interest in visiting museums or art galleries.", scale: NeopiScale.OPENNESS, subscale: "Aesthetics (O2)", reverseScored: true },
  { id: 4108, text: "I look at things purely for utility rather than artistic value.", scale: NeopiScale.OPENNESS, subscale: "Aesthetics (O2)", reverseScored: true },
  { id: 4109, text: "Watching a beautiful theatrical play or concert is a profound experience.", scale: NeopiScale.OPENNESS, subscale: "Aesthetics (O2)", reverseScored: false },
  { id: 4110, text: "I appreciate architectural beauty and complex landscapes.", scale: NeopiScale.OPENNESS, subscale: "Aesthetics (O2)", reverseScored: false },
  { id: 4111, text: "I consider most modern art to be a pretentious waste of time.", scale: NeopiScale.OPENNESS, subscale: "Aesthetics (O2)", reverseScored: true },
  { id: 4112, text: "I do not pay attention to the design or style of my surroundings.", scale: NeopiScale.OPENNESS, subscale: "Aesthetics (O2)", reverseScored: true },

  // Feelings (O3)
  { id: 4113, text: "I experience a wide range of intense, deep emotional states.", scale: NeopiScale.OPENNESS, subscale: "Feelings (O3)", reverseScored: false },
  { id: 4114, text: "I pay close attention to my inner feelings and emotional shifts.", scale: NeopiScale.OPENNESS, subscale: "Feelings (O3)", reverseScored: false },
  { id: 4115, text: "I rarely experience intense emotions and remain neutral.", scale: NeopiScale.OPENNESS, subscale: "Feelings (O3)", reverseScored: true },
  { id: 4116, text: "I think emotional discussions are counterproductive in business.", scale: NeopiScale.OPENNESS, subscale: "Feelings (O3)", reverseScored: true },
  { id: 4117, text: "I easily empathize with other people's deep emotional pains.", scale: NeopiScale.OPENNESS, subscale: "Feelings (O3)", reverseScored: false },
  { id: 4118, text: "I am highly receptive to my gut feelings and intuition.", scale: NeopiScale.OPENNESS, subscale: "Feelings (O3)", reverseScored: false },
  { id: 4119, text: "I try to keep my emotional reactions completely shut down.", scale: NeopiScale.OPENNESS, subscale: "Feelings (O3)", reverseScored: true },
  { id: 4120, text: "I find it hard to comprehend how people can be so emotional.", scale: NeopiScale.OPENNESS, subscale: "Feelings (O3)", reverseScored: true },

  // Actions (O4)
  { id: 4121, text: "I love trying new hobbies, foreign cuisines, and travel routes.", scale: NeopiScale.OPENNESS, subscale: "Actions (O4)", reverseScored: false },
  { id: 4122, text: "I look for novelty and variety in my daily operating routines.", scale: NeopiScale.OPENNESS, subscale: "Actions (O4)", reverseScored: false },
  { id: 4123, text: "I prefer sticking to familiar routines and places I know well.", scale: NeopiScale.OPENNESS, subscale: "Actions (O4)", reverseScored: true },
  { id: 4124, text: "I am uncomfortable with sudden, unannounced changes in schedules.", scale: NeopiScale.OPENNESS, subscale: "Actions (O4)", reverseScored: true },
  { id: 4125, text: "I enjoy rearranging my furniture or trying new tools on a whim.", scale: NeopiScale.OPENNESS, subscale: "Actions (O4)", reverseScored: false },
  { id: 4126, text: "I actively seek out fresh, unconventional experiences in life.", scale: NeopiScale.OPENNESS, subscale: "Actions (O4)", reverseScored: false },
  { id: 4127, text: "I find comfort in predictable, structured, repetitive habits.", scale: NeopiScale.OPENNESS, subscale: "Actions (O4)", reverseScored: true },
  { id: 4128, text: "I dislike travelling to places where I don't speak the language.", scale: NeopiScale.OPENNESS, subscale: "Actions (O4)", reverseScored: true },

  // Ideas (O5)
  { id: 4129, text: "I enjoy solving complex intellectual riddles, puzzles, or codes.", scale: NeopiScale.OPENNESS, subscale: "Ideas (O5)", reverseScored: false },
  { id: 4130, text: "I love discussing abstract philosophical theories and models.", scale: NeopiScale.OPENNESS, subscale: "Ideas (O5)", reverseScored: false },
  { id: 4131, text: "I have very little patience for highly abstract or theoretical talk.", scale: NeopiScale.OPENNESS, subscale: "Ideas (O5)", reverseScored: true },
  { id: 4132, text: "I prefer focused, immediate practical tasks to strategic speculation.", scale: NeopiScale.OPENNESS, subscale: "Ideas (O5)", reverseScored: true },
  { id: 4133, text: "I am highly curious about scientific innovations and new discoveries.", scale: NeopiScale.OPENNESS, subscale: "Ideas (O5)", reverseScored: false },
  { id: 4134, text: "I regularly read complex articles on diverse scientific subjects.", scale: NeopiScale.OPENNESS, subscale: "Ideas (O5)", reverseScored: false },
  { id: 4135, text: "I find deep philosophical debates to be tedious and useless.", scale: NeopiScale.OPENNESS, subscale: "Ideas (O5)", reverseScored: true },
  { id: 4136, text: "I prefer dealing with simple, plain facts rather than complex theories.", scale: NeopiScale.OPENNESS, subscale: "Ideas (O5)", reverseScored: true },

  // Values (O6)
  { id: 4137, text: "I believe that moral values should evolve as society progresses.", scale: NeopiScale.OPENNESS, subscale: "Values (O6)", reverseScored: false },
  { id: 4138, text: "I am highly open to questioning traditional religious or political views.", scale: NeopiScale.OPENNESS, subscale: "Values (O6)", reverseScored: false },
  { id: 4139, text: "I believe in absolute, unchanging moral laws and traditions.", scale: NeopiScale.OPENNESS, subscale: "Values (O6)", reverseScored: true },
  { id: 4140, text: "I prefer following established parental and societal moral guidelines.", scale: NeopiScale.OPENNESS, subscale: "Values (O6)", reverseScored: true },
  { id: 4141, text: "I enjoy hearing diverse viewpoints even if they challenge my core beliefs.", scale: NeopiScale.OPENNESS, subscale: "Values (O6)", reverseScored: false },
  { id: 4142, text: "I think absolute obedience to established authorities is vital.", scale: NeopiScale.OPENNESS, subscale: "Values (O6)", reverseScored: true },
  { id: 4143, text: "I support radical reform of outdated social and political policies.", scale: NeopiScale.OPENNESS, subscale: "Values (O6)", reverseScored: false },
  { id: 4144, text: "I think questioning national heritage or morals leads to chaos.", scale: NeopiScale.OPENNESS, subscale: "Values (O6)", reverseScored: true },

  // --- AGREEABLENESS (Scale 4) ---
  // Trust (A1)
  { id: 4145, text: "I believe that most people have good intentions and can be trusted.", scale: NeopiScale.AGREEABLENESS, subscale: "Trust (A1)", reverseScored: false },
  { id: 4146, text: "I am generally trusting and slow to suspect hidden motives.", scale: NeopiScale.AGREEABLENESS, subscale: "Trust (A1)", reverseScored: false },
  { id: 4147, text: "I believe that people will take advantage of me if I am too trusting.", scale: NeopiScale.AGREEABLENESS, subscale: "Trust (A1)", reverseScored: true },
  { id: 4148, text: "I am highly skeptical of statements made by strangers or corporate salespeople.", scale: NeopiScale.AGREEABLENESS, subscale: "Trust (A1)", reverseScored: true },
  { id: 4149, text: "I assume that colleagues are cooperative and supportive by default.", scale: NeopiScale.AGREEABLENESS, subscale: "Trust (A1)", reverseScored: false },
  { id: 4150, text: "I feel safe sharing my private thoughts, believing they won't be abused.", scale: NeopiScale.AGREEABLENESS, subscale: "Trust (A1)", reverseScored: false },
  { id: 4151, text: "I suspect that most people are fundamentally selfish and deceitful.", scale: NeopiScale.AGREEABLENESS, subscale: "Trust (A1)", reverseScored: true },
  { id: 4152, text: "I always look for hidden agendas in political or social actions.", scale: NeopiScale.AGREEABLENESS, subscale: "Trust (A1)", reverseScored: true },

  // Straightforwardness (A2)
  { id: 4153, text: "I am a blunt, honest person who does not use manipulative flattery.", scale: NeopiScale.AGREEABLENESS, subscale: "Straightforwardness (A2)", reverseScored: false },
  { id: 4154, text: "I tell the exact truth even if it is uncomfortable or inconvenient.", scale: NeopiScale.AGREEABLENESS, subscale: "Straightforwardness (A2)", reverseScored: false },
  { id: 4155, text: "I will occasionally flatter or manipulate people to achieve my objectives.", scale: NeopiScale.AGREEABLENESS, subscale: "Straightforwardness (A2)", reverseScored: true },
  { id: 4156, text: "I think it is smart to conceal critical facts to preserve my leverage.", scale: NeopiScale.AGREEABLENESS, subscale: "Straightforwardness (A2)", reverseScored: true },
  { id: 4157, text: "I believe in absolute transparency and dislike double-dealing.", scale: NeopiScale.AGREEABLENESS, subscale: "Straightforwardness (A2)", reverseScored: false },
  { id: 4158, text: "I find it easy to express my true thoughts directly to anyone.", scale: NeopiScale.AGREEABLENESS, subscale: "Straightforwardness (A2)", reverseScored: false },
  { id: 4159, text: "I sometimes exaggerate my accomplishments to secure a professional advantage.", scale: NeopiScale.AGREEABLENESS, subscale: "Straightforwardness (A2)", reverseScored: true },
  { id: 4160, text: "I am comfortable telling 'white lies' to maintain office harmony.", scale: NeopiScale.AGREEABLENESS, subscale: "Straightforwardness (A2)", reverseScored: true },

  // Altruism (A3)
  { id: 4161, text: "I find deep satisfaction in actively helping people in need.", scale: NeopiScale.AGREEABLENESS, subscale: "Altruism (A3)", reverseScored: false },
  { id: 4162, text: "I would go out of my way to support a struggling colleague.", scale: NeopiScale.AGREEABLENESS, subscale: "Altruism (A3)", reverseScored: false },
  { id: 4163, text: "I think people should solve their own problems instead of seeking charity.", scale: NeopiScale.AGREEABLENESS, subscale: "Altruism (A3)", reverseScored: true },
  { id: 4164, text: "I prioritize my personal goals over supporting others' needs.", scale: NeopiScale.AGREEABLENESS, subscale: "Altruism (A3)", reverseScored: true },
  { id: 4165, text: "I regularly volunteer my time or money for community causes.", scale: NeopiScale.AGREEABLENESS, subscale: "Altruism (A3)", reverseScored: false },
  { id: 4166, text: "I feel deep compassion for disadvantaged populations.", scale: NeopiScale.AGREEABLENESS, subscale: "Altruism (A3)", reverseScored: false },
  { id: 4167, text: "I find public fundraising or charity drives to be irritating.", scale: NeopiScale.AGREEABLENESS, subscale: "Altruism (A3)", reverseScored: true },
  { id: 4168, text: "I prefer focusing entirely on personal wealth and security.", scale: NeopiScale.AGREEABLENESS, subscale: "Altruism (A3)", reverseScored: true },

  // Compliance (A4)
  { id: 4169, text: "I prefer to compromise and accommodate others rather than argue.", scale: NeopiScale.AGREEABLENESS, subscale: "Compliance (A4)", reverseScored: false },
  { id: 4170, text: "I am highly cooperative and avoid confrontations at all costs.", scale: NeopiScale.AGREEABLENESS, subscale: "Compliance (A4)", reverseScored: false },
  { id: 4171, text: "I am a competitive person who will fight aggressively to win.", scale: NeopiScale.AGREEABLENESS, subscale: "Compliance (A4)", reverseScored: true },
  { id: 4172, text: "I will loudly voice my disagreement if I think a decision is foolish.", scale: NeopiScale.AGREEABLENESS, subscale: "Compliance (A4)", reverseScored: true },
  { id: 4173, text: "I find it easy to yield to other people's desires to maintain peace.", scale: NeopiScale.AGREEABLENESS, subscale: "Compliance (A4)", reverseScored: false },
  { id: 4174, text: "I am forgiving of past offenses and rarely hold grudges.", scale: NeopiScale.AGREEABLENESS, subscale: "Compliance (A4)", reverseScored: false },
  { id: 4175, text: "I am stubborn when my principles or decisions are challenged.", scale: NeopiScale.AGREEABLENESS, subscale: "Compliance (A4)", reverseScored: true },
  { id: 4176, text: "I enjoy intellectual arguments and testing other people's views.", scale: NeopiScale.AGREEABLENESS, subscale: "Compliance (A4)", reverseScored: true },

  // Modesty (A5)
  { id: 4177, text: "I prefer keeping a low profile and rarely brag about my accomplishments.", scale: NeopiScale.AGREEABLENESS, subscale: "Modesty (A5)", reverseScored: false },
  { id: 4178, text: "I think I am a humble person who is no better than anyone else.", scale: NeopiScale.AGREEABLENESS, subscale: "Modesty (A5)", reverseScored: false },
  { id: 4179, text: "I am superior to most people in terms of intellect or capability.", scale: NeopiScale.AGREEABLENESS, subscale: "Modesty (A5)", reverseScored: true },
  { id: 4180, text: "I love displaying my awards, credentials, and achievements.", scale: NeopiScale.AGREEABLENESS, subscale: "Modesty (A5)", reverseScored: true },
  { id: 4181, text: "I feel awkward when people shower me with excessive praise.", scale: NeopiScale.AGREEABLENESS, subscale: "Modesty (A5)", reverseScored: false },
  { id: 4182, text: "I am content to let my quiet contributions speak for themselves.", scale: NeopiScale.AGREEABLENESS, subscale: "Modesty (A5)", reverseScored: false },
  { id: 4183, text: "I enjoy being the center of attention and showing off my skills.", scale: NeopiScale.AGREEABLENESS, subscale: "Modesty (A5)", reverseScored: true },
  { id: 4184, text: "I believe that self-promotion is crucial for modern career survival.", scale: NeopiScale.AGREEABLENESS, subscale: "Modesty (A5)", reverseScored: true },

  // Tender-Mindedness (A6)
  { id: 4185, text: "I am highly sensitive to societal injustice and human suffering.", scale: NeopiScale.AGREEABLENESS, subscale: "Tender-Mindedness (A6)", reverseScored: false },
  { id: 4186, text: "I believe sympathy, warmth, and mercy should guide our laws.", scale: NeopiScale.AGREEABLENESS, subscale: "Tender-Mindedness (A6)", reverseScored: false },
  { id: 4187, text: "I think we spend too much time coddling people who refuse to work.", scale: NeopiScale.AGREEABLENESS, subscale: "Tender-Mindedness (A6)", reverseScored: true },
  { id: 4188, text: "I prefer cold hard facts and efficiency metrics to social sympathy.", scale: NeopiScale.AGREEABLENESS, subscale: "Tender-Mindedness (A6)", reverseScored: true },
  { id: 4189, text: "I feel deep sympathy for homeless or destitute populations.", scale: NeopiScale.AGREEABLENESS, subscale: "Tender-Mindedness (A6)", reverseScored: false },
  { id: 4190, text: "A leader's core trait should be empathy and compassionate care.", scale: NeopiScale.AGREEABLENESS, subscale: "Tender-Mindedness (A6)", reverseScored: false },
  { id: 4191, text: "I think soft-hearted sympathy often breeds weak execution.", scale: NeopiScale.AGREEABLENESS, subscale: "Tender-Mindedness (A6)", reverseScored: true },
  { id: 4192, text: "I am highly pragmatic and unsentimental when firing poor performers.", scale: NeopiScale.AGREEABLENESS, subscale: "Tender-Mindedness (A6)", reverseScored: true },

  // --- CONSCIENTIOUSNESS (Scale 5) ---
  // Competence (C1)
  { id: 4193, text: "I am an exceptionally competent, efficient, and capable person.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Competence (C1)", reverseScored: false },
  { id: 4194, text: "I have high confidence in my professional skills and judgement.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Competence (C1)", reverseScored: false },
  { id: 4195, text: "I often feel unprepared, incapable, or out of my depth.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Competence (C1)", reverseScored: true },
  { id: 4196, text: "I struggle to execute simple analytical tasks correctly.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Competence (C1)", reverseScored: true },
  { id: 4197, text: "I quickly master new software systems or operating procedures.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Competence (C1)", reverseScored: false },
  { id: 4198, text: "My colleagues frequently consult me for expert professional advice.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Competence (C1)", reverseScored: false },
  { id: 4199, text: "I find it hard to comprehend complex corporate plans or strategies.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Competence (C1)", reverseScored: true },
  { id: 4200, text: "I consider myself a generalist who lacks specialized capability.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Competence (C1)", reverseScored: true },

  // Order (C2)
  { id: 4201, text: "I keep all my personal and digital files meticulously organized.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Order (C2)", reverseScored: false },
  { id: 4202, text: "I love using daily schedules, planners, and checklist protocols.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Order (C2)", reverseScored: false },
  { id: 4203, text: "I operate perfectly fine in a messy, disorganized workspace.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Order (C2)", reverseScored: true },
  { id: 4204, text: "I hate spending time organizing my desk or files.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Order (C2)", reverseScored: true },
  { id: 4205, text: "I have a systematic method for organizing everything I own.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Order (C2)", reverseScored: false },
  { id: 4206, text: "I feel highly uncomfortable when working in chaotic, messy offices.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Order (C2)", reverseScored: false },
  { id: 4207, text: "I tend to lose my keys, documents, or digital passwords.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Order (C2)", reverseScored: true },
  { id: 4208, text: "I prefer working spontaneously rather than sticking to tight schedules.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Order (C2)", reverseScored: true },

  // Dutifulness (C3)
  { id: 4209, text: "I strictly adhere to my moral principles and promises.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Dutifulness (C3)", reverseScored: false },
  { id: 4210, text: "I am a highly dependable, honest, and ethical employee.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Dutifulness (C3)", reverseScored: false },
  { id: 4211, text: "I will occasionally break rules or bypass procedures to get things done.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Dutifulness (C3)", reverseScored: true },
  { id: 4212, text: "I find strict ethical policies and regulations to be restrictive.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Dutifulness (C3)", reverseScored: true },
  { id: 4213, text: "I pay high respect to organizational hierarchies and rules.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Dutifulness (C3)", reverseScored: false },
  { id: 4214, text: "I always pay back debts on time and respect property.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Dutifulness (C3)", reverseScored: false },
  { id: 4215, text: "I consider regulations and codes of conduct to be secondary to profit.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Dutifulness (C3)", reverseScored: true },
  { id: 4216, text: "I am comfortable letting standards slide when under a tight deadline.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Dutifulness (C3)", reverseScored: true },

  // Achievement Striving (C4)
  { id: 4217, text: "I work extremely hard to achieve my highly ambitious goals.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Achievement Striving (C4)", reverseScored: false },
  { id: 4218, text: "I am driven to be the absolute top performer in my organization.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Achievement Striving (C4)", reverseScored: false },
  { id: 4219, text: "I prefer a relaxed lifestyle and seek just enough success to get by.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Achievement Striving (C4)", reverseScored: true },
  { id: 4220, text: "I am easily satisfied with average performance and dislike stress.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Achievement Striving (C4)", reverseScored: true },
  { id: 4221, text: "I spend my personal weekends or nights studying for career progress.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Achievement Striving (C4)", reverseScored: false },
  { id: 4222, text: "I constantly push myself to exceed my previous performance limits.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Achievement Striving (C4)", reverseScored: false },
  { id: 4223, text: "I am content with a steady, low-impact job with zero ambition.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Achievement Striving (C4)", reverseScored: true },
  { id: 4224, text: "I prefer general happiness and hobbies over climbing the corporate ladder.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Achievement Striving (C4)", reverseScored: true },

  // Self-Discipline (C5)
  { id: 4225, text: "I have high willpower and easily complete tasks I start.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Self-Discipline (C5)", reverseScored: false },
  { id: 4226, text: "I am highly focused and resist distractions when working.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Self-Discipline (C5)", reverseScored: false },
  { id: 4227, text: "I procrastinate a great deal and struggle to begin boring projects.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Self-Discipline (C5)", reverseScored: true },
  { id: 4228, text: "I easily lose focus and abandon projects before they are complete.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Self-Discipline (C5)", reverseScored: true },
  { id: 4229, text: "I can force myself to execute tasks even when I am extremely tired.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Self-Discipline (C5)", reverseScored: false },
  { id: 4230, text: "I maintain healthy, disciplined exercise and sleep schedules.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Self-Discipline (C5)", reverseScored: false },
  { id: 4231, text: "I easily lose interest in hobbies or courses within a few weeks.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Self-Discipline (C5)", reverseScored: true },
  { id: 4232, text: "I waste hours scrolling online instead of doing critical work.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Self-Discipline (C5)", reverseScored: true },

  // Deliberation (C6)
  { id: 4233, text: "I think extremely carefully before making any significant decision.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Deliberation (C6)", reverseScored: false },
  { id: 4234, text: "I weigh all pros and cons systematically to avoid mistakes.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Deliberation (C6)", reverseScored: false },
  { id: 4235, text: "I often act on immediate impulses and suffer consequences.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Deliberation (C6)", reverseScored: true },
  { id: 4236, text: "I make choices rapidly based on intuition without much analysis.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Deliberation (C6)", reverseScored: true },
  { id: 4237, text: "I create detailed backup plans for major travel or work events.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Deliberation (C6)", reverseScored: false },
  { id: 4238, text: "I double-check legal contracts or figures to prevent tiny errors.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Deliberation (C6)", reverseScored: false },
  { id: 4239, text: "I enjoy being reckless occasionally and ignoring the risks.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Deliberation (C6)", reverseScored: true },
  { id: 4240, text: "I speak spontaneously without considering how people will react.", scale: NeopiScale.CONSCIENTIOUSNESS, subscale: "Deliberation (C6)", reverseScored: true }
];
