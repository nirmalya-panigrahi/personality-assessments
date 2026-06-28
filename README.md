# Hogan & Big Five Psychometric Suite (HPS)

An enterprise-grade, client-side interactive psychometric simulation engine that assesses professional reputation, everyday behavioral potential (HPI), career-limiting stress derailers (HDS), core motives and value drivers (MVPI), the Big Five domains of personality (NEO-PI-3), the six-dimensional HEXACO framework (HEXACO-PI-R), and the dual-stage Saville Wave assessment.

## 🌟 Key Features

- **Hogan Personality Inventory (HPI)**: Measures 7 primary scales of everyday interpersonal reputation over 200 high-volume behavioral self-report statements.
- **Hogan Development Survey (HDS)**: Evaluates 11 dark-side scales representing stress-induced derailers and counterproductive workplace behaviors over 168 targeted statements.
- **Hogan Motives, Values, Preferences Inventory (MVPI)**: Evaluates 10 core personal motives, values, and preferred organizational environments over 80 diagnostic statements.
- **NEO-PI-3 (Big Five Factors)**: Maps the 5 primary personality domains (Neuroticism, Extraversion, Openness, Agreeableness, Conscientiousness) across 30 specific behavioral facets on an elegant 5-point Likert scale over 240 statements.
- **HEXACO-PI-R (Six-Factor Personality)**: Integrates the core Big Five factors along with a dedicated sixth scale measuring **Honesty-Humility** dimensions (Sincerity, Fairness, Greed Avoidance, Modesty) over 48 carefully crafted items.
- **Saville Wave Professional Styles**: Evaluates professional motives and styles across 4 clusters (Thought, Influence, Adaptability, Delivery) and 16 subscales over 16 dual-stage items.
- **16PF Assessment (Primary Personality Factors)**: Measures Cattell's 16 primary personality trait factor statements on a neutral, descriptive tone using a specialized 3-button LinearScaler (Agree, In-Between, Disagree) over 16 statements.
- **California Psychological Inventory (CPI)**: Evaluates social interaction, leadership potential, self-management, and intellectual efficiency across 20 distinct scales (e.g. Dominance, Empathy, Tolerance) over a massive, programmatic matrix of 260 statements.
- **OPQ32 Personality (SHL Style)**: Evaluates professional traits across 4 scales (Relationships, Thinking, Feelings, Dynamism) over 8 statement groups. Deploys an ipsative `<ForcedChoice/>` layout requiring users to select exactly one "Most Like Me" and one "Least Like Me" behavioral choice.
- **Birkman Method**: Assesses dual-perspective self-reflection across 6 behavioral scales (Social Energy, Activity Level, Structure, Authority, Empathy, Thought) over 10 items. Employs a split-view `<BirkmanTriage/>` layout letting users toggle perspective frames: "How I typically act" versus "What I expect from my manager and team members".
- **Facet5 Personality**: Maps 5 core factors (Will, Energy, Affiliation, Control, Emotionality) over 8 continuous differential statements. Deploys a continuous, un-ruled horizontal slider track utilizing a raw pixel-coordinate selector that records precise placement.
- **Lumina Spark Personality**: Measures polar opposite behaviors (e.g., Introversion vs Extraversion, Down to Earth vs Big Picture, Outcome vs People Focused, Disciplined vs Inspiring Adaptable) simultaneously on parallel tracks. Deploys a specialized `<LuminaDualSlider/>` dual horizontal slider bar component that allows candidates to map out their comfort level across competing traits to capture adaptive behaviors and co-presence.
- **Enneagram (Corporate) Personality**: Explores subconscious core professional drivers, blind spots, and defense mechanisms across the 9 primary archetypes (e.g. Perfectionist, Helper, Achiever, etc.) over 18 targeted statements. Deploys the `<LinearScaler/>` component using standard 5-point Likert scale layout blocks to map candidate comfort levels.
- **Belbin Team Roles Personality**: Measures the 9 primary team role contributions (Plant, Resource Investigator, Co-ordinator, Shaper, Monitor Evaluator, Teamworker, Implementer, Completer Finisher) over 3 sets of 8 diagnostic statements. Deploys an ipsative `<ForcedChoice/>` configured with `allocationMode="point_pool"` and `poolSize="10"` requiring candidates to distribute 10 tokens per set across the contribution statements.
- **MBTI Typology**: Evaluates four core cognitive domains (Extraversion/Introversion, Sensing/Intuition, Thinking/Feeling, Judging/Perceiving) across 16 everyday scenarios using clear, accessible, everyday language. Deploys the `<LinearScaler/>` component configured with 5-step response increments, generating highly visual archetype profile cards.
- **Triage Interfaces**: 
  - **Binary Triage**: Minimalist, rapid-fire card-swiping container for HPI, HDS, and MVPI.
  - **Linear Scaler**: Clean, responsive 3/5-point Likert scale selector with direct keyboard selection for NEO-PI-3, HEXACO-PI-R, Saville Wave, and 16PF, as well as a continuous un-ruled slider line for Facet5 (`scaleSteps="0"`).
  - **LuminaDualSlider**: A parallel coordinate tracker layout bounding box rendering dual concurrent horizontal sliders to map comfort across competing behaviors simultaneously.
  - **Ipsative ForcedChoice Tiebreaker, Most/Least Selector & Point-Pool Allocator**: Handles priority-ranking tiebreakers for Saville, ipsative most/least behavior selections for OPQ32, and numeric point-pool distribution for Belbin.
  - **CpiListTriage**: A dedicated multi-column, infinite-scroll list view with inline True/False toggles and a progress tracker, custom-tailored for high-volume binary assessments.
  - **BirkmanTriage**: A specialized, dual-perspective split screen containing contextual toggle tabs and response switches.
- **Hardware Keyboard Acceleration**: Mapped arrow keys (`ArrowLeft` / `ArrowRight`) for binary tests and numerical keys (`1` through `5`) for Likert tests.
- **Cognitive Latency & Profile Tracking**: Measures reaction-times in milliseconds to calculate response velocity, hesitation indices per scale, carelessness probability, and mental fatigue curves.
- **Response Pattern & Straight-Lining Telemetry**: Built-in background validator telemetry script for HEXACO that monitors and alerts if a user selects identical options sequentially across Honesty-Humility item sets, detecting acquiescence bias or straight-lining responses.
- **Embedded Psychometric Verification Suite**: An automated, developer-accessible test runner that focuses on Homogeneous Item Clusters (HICs) and scale-level structure distributions across all assessments (including HEXACO, Saville Wave, 16PF, and CPI), complete with multi-assessment simulation profiles.
- **Custom Career Archetypes**: Generates detailed occupational profiles, recommended roles, developmental recommendations, and raw JSON export capabilities.

---

## 🛠️ Tech Stack & Architecture

- **Frontend**: React 19 + TypeScript + Vite
- **Animations**: `motion` (by Framer)
- **Styling**: Tailwind CSS 4.x
- **Icons**: Lucide React
- **Module Structure**:
  - `/src/types.ts`: Holds strong typing declarations and psychometric scales.
  - `/src/statements.ts`: Stores the 200 HPI statements.
  - `/src/hdsStatements.ts`: Stores the 168 HDS statements.
  - `/src/mvpiStatements.ts`: Stores the 80 MVPI statements.
  - `/src/neoStatements.ts`: Stores the 240 NEO-PI-3 statements.
  - `/src/hexacoStatements.ts`: Stores the 48 HEXACO-PI-R statements.
  - `/src/savilleStatements.ts`: Stores the 16 Saville Wave professional style statements.
  - `/src/pf16Statements.ts`: Stores the 16 PF16 primary personality factor statements.
  - `/src/cpiStatements.ts`: Holds programmatic generation and raw statement arrays of 260 CPI items.
  - `/src/opqStatements.ts`: Stores statement groups of 4 distinct professional behaviors for OPQ32.
  - `/src/birkmanStatements.ts`: Stores dual-perspective self-reflection items for Birkman Method.
  - `/src/facet5Statements.ts`: Stores continuous semantic differential statements for Facet5.
  - `/src/luminaStatements.ts`: Stores continuous, dual-perspective opposing aspects for Lumina Spark.
  - `/src/enneagramStatements.ts`: Stores targeted professional statements for Enneagram (Corporate).
  - `/src/belbinStatements.ts`: Stores sets of 8 diagnostic contribution statements for Belbin Team Roles.
  - `/src/mbtiStatements.ts`: Stores everyday scenarios for MBTI Typology.
  - `/src/utils/scoring.ts`: Psychometric engine calculating scores, coherence, latency, ipsative adjustments, and matching archetypes.
  - `/src/components/BinaryTriage.tsx`: Interactive question swiper for Hogan assessments.
  - `/src/components/LinearScaler.tsx`: Interactive 5-point Likert selector for Big Five, HEXACO, and Saville Wave.
  - `/src/components/LuminaDualSlider.tsx`: Parallel coordinate tracker layout rendering dual concurrent horizontal sliders.
  - `/src/components/ForcedChoice.tsx`: Priority-ranking card block for Saville Wave tiebreakers, ipsative Most/Least selector for OPQ32, and numeric point-pool allocator for Belbin.
  - `/src/components/CpiListTriage.tsx`: High-volume infinite-scroll row controller with inline T/F toggle switches.
  - `/src/components/BirkmanTriage.tsx`: Dual-perspective self-reflection selector for Birkman Method.
  - `/src/components/ResultsDashboard.tsx`: Deep-dive data visualization dashboard with behavioral pattern alerts.
  - `/src/components/SelfTestSuite.tsx`: Quality Assurance assertion runner and fast simulator.

---

## 🚀 Running the Project

To build and run the development environment, execute:

```bash
# Install dependencies
npm install

# Run the local development server
npm run dev
```

The dev server runs on port 3000. Open the browser to explore.

---

## 🔒 Confidentiality & Privacy

- **Offline Sandboxed Execution**: All calculations are computed entirely client-side.
- **No Cookies or Tracker Injections**: Your responses and duration latency logs are volatile and do not leave your terminal window unless actively exported as a `.JSON` report.
