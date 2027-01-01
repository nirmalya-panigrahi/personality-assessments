# Personality Assessment Suites

![React](https://img.shields.io/badge/React-19-1e293b?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-1e293b?style=flat-square)
![Vite](https://img.shields.io/badge/Vite-6-1e293b?style=flat-square)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-1e293b?style=flat-square)
![Client-Side](https://img.shields.io/badge/Execution-Client--Side_Only-0f766e?style=flat-square)

A client-side psychometric web application containing 15 interactive personality, motive, and workplace role assessments. All scoring, response latency checks, and JSON exports run locally in the browser with no backend or tracking.

## Included Instruments

| Instrument | Items | Format | Focus |
| --- | ---: | --- | --- |
| HPI | 200 | Binary | 7 everyday reputation scales |
| HDS | 168 | Binary | 11 stress-induced derailer scales |
| MVPI | 80 | Binary | 10 core motive and value scales |
| NEO-PI-3 | 240 | 5-point Likert | 5 Big Five domains, 30 facets |
| HEXACO-PI-R | 48 | 5-point Likert | 6 factors including Honesty-Humility |
| Saville Wave | 16 | Likert + ranking | 4 clusters and forced-choice tiebreaker |
| 16PF | 16 | 3-point Likert | 16 primary personality factors |
| CPI | 260 | Binary list | 20 folk-concept scales |
| OPQ32 | 8 sets | Forced choice | Most/least selection across 4 scales |
| Birkman Method | 10 | Dual binary | Self-view vs. expectation framing |
| Facet5 | 8 | Continuous slider | 5 core workplace factors |
| Lumina Spark | 4 pairs | Dual sliders | Polar-trait co-presence mapping |
| Enneagram | 18 | 5-point Likert | 9 workplace motivation types |
| Belbin Team Roles | 3 sets | Point pool (10 pts) | 8 team role contributions |
| MBTI Typology | 16 | 5-point Likert | 4 cognitive preference dimensions |

## Architecture

```mermaid
flowchart TD
    A[index.html] --> B[src/App.tsx]
    B --> C{Assessment Format}
    C -->|HPI, HDS, MVPI| D[BinaryTriage]
    C -->|NEO-PI-3, HEXACO, 16PF, Saville, Facet5, Enneagram, MBTI| E[LinearScaler]
    C -->|CPI| F[CpiListTriage]
    C -->|Birkman| G[BirkmanTriage]
    C -->|OPQ32, Belbin, Saville tiebreak| H[ForcedChoice]
    C -->|Lumina Spark| I[LuminaDualSlider]
    D & E & F & G & H & I --> J[src/utils/scoring.ts]
    J --> K[ResultsDashboard]
    B --> L[SelfTestSuite]
    L --> J
```

## Getting Started

```bash
npm install
npm run dev      # Dev server on port 3000
npm test         # Run scoring checks (tsx src/test-scoring.ts)
npm run lint     # Type-check with tsc --noEmit
npm run build    # Production build to dist/
```

## Privacy

Responses, reaction-time measurements, and computed profiles remain in browser memory and are discarded on reload unless exported manually as JSON.
