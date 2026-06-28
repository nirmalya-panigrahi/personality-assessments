/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HPI_STATEMENTS } from './statements';
import { HDS_STATEMENTS } from './hdsStatements';
import { PF16_STATEMENTS } from './pf16Statements';
import { calculateScores } from './utils/scoring';
import { HpiScale, HdsScale, UserResponse } from './types';

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ ASSERTION FAILED: ${message}`);
    process.exit(1);
  }
  console.log(`✅ ${message}`);
}

console.log("=== STARTING PSYCHOMETRIC ENGINE TESTS ===");

// 1. Verify HPI statement size
assert(HPI_STATEMENTS.length === 200, "HPI Statement Count should be exactly 200");

// 2. Verify HDS statement size
assert(HDS_STATEMENTS.length === 168, "HDS Statement Count should be exactly 168");

// 3. Verify Unique IDs
const hpiIds = new Set(HPI_STATEMENTS.map(s => s.id));
assert(hpiIds.size === 200, "HPI Statement IDs should be unique");

const hdsIds = new Set(HDS_STATEMENTS.map(s => s.id));
assert(hdsIds.size === 168, "HDS Statement IDs should be unique");

// 4. Test HPI Scoring
const mockHpiResponses: UserResponse[] = HPI_STATEMENTS.map(s => ({
  statementId: s.id,
  agree: true, // all agree
  latencyMs: 1200,
  timestamp: Date.now()
}));

const hpiReport = calculateScores(mockHpiResponses, 'HPI');
assert(hpiReport.assessmentType === 'HPI', "Report type should be HPI");
assert(hpiReport.scaleResults.length === 7, "HPI should have exactly 7 scale results");

// 5. Test HDS Scoring
const mockHdsResponses: UserResponse[] = HDS_STATEMENTS.map(s => ({
  statementId: s.id,
  agree: true, // all agree
  latencyMs: 1100,
  timestamp: Date.now()
}));

const hdsReport = calculateScores(mockHdsResponses, 'HDS');
assert(hdsReport.assessmentType === 'HDS', "Report type should be HDS");
assert(hdsReport.scaleResults.length === 11, "HDS should have exactly 11 scale results");

// 6. Test Decision Coherence calculation with perfectly coherent responses
const coherentHdsResponses: UserResponse[] = HDS_STATEMENTS.map(s => ({
  statementId: s.id,
  agree: !s.reverseScored, // perfectly coherent answers matching polarity
  latencyMs: 1200,
  timestamp: Date.now()
}));

const coherentHdsReport = calculateScores(coherentHdsResponses, 'HDS');
assert(coherentHdsReport.performance.decisionCoherence === 100, "Decision Coherence for perfectly coherent answers should evaluate to 100 on HDS");

// 7. Test PF16 Scoring
assert(PF16_STATEMENTS.length === 16, "PF16 Statement Count should be exactly 16");
const pf16Ids = new Set(PF16_STATEMENTS.map(s => s.id));
assert(pf16Ids.size === 16, "PF16 Statement IDs should be unique");

const mockPf16Responses: UserResponse[] = PF16_STATEMENTS.map(s => ({
  statementId: s.id,
  agree: true,
  likertValue: 2, // In-between (neutral choice on 3-point scale)
  latencyMs: 950,
  timestamp: Date.now()
}));

const pf16Report = calculateScores(mockPf16Responses, 'PF16');
assert(pf16Report.assessmentType === 'PF16', "Report type should be PF16");
assert(pf16Report.scaleResults.length === 16, "PF16 should have exactly 16 scale results");

// 8. Test Facet5 Scoring
import { FACET5_STATEMENTS } from './facet5Statements';
assert(FACET5_STATEMENTS.length === 8, "Facet5 Statement Count should be exactly 8");
const facet5Ids = new Set(FACET5_STATEMENTS.map(s => s.id));
assert(facet5Ids.size === 8, "Facet5 Statement IDs should be unique");

const mockFacet5Responses: UserResponse[] = FACET5_STATEMENTS.map(s => ({
  statementId: s.id,
  facet5Value: 65, // slightly right biased
  latencyMs: 1120,
  timestamp: Date.now()
}));

const facet5Report = calculateScores(mockFacet5Responses, 'FACET5');
assert(facet5Report.assessmentType === 'FACET5', "Report type should be FACET5");
assert(facet5Report.scaleResults.length === 5, "Facet5 should have exactly 5 scale results");

// 9. Test Enneagram Scoring
import { ENNEAGRAM_STATEMENTS } from './enneagramStatements';
assert(ENNEAGRAM_STATEMENTS.length === 18, "Enneagram Statement Count should be exactly 18");
const enneagramIds = new Set(ENNEAGRAM_STATEMENTS.map(s => s.id));
assert(enneagramIds.size === 18, "Enneagram Statement IDs should be unique");

const mockEnneagramResponses: UserResponse[] = ENNEAGRAM_STATEMENTS.map(s => ({
  statementId: s.id,
  agree: true,
  likertValue: 5, // Strongly Agree
  latencyMs: 1400,
  timestamp: Date.now()
}));

const enneagramReport = calculateScores(mockEnneagramResponses, 'ENNEAGRAM');
assert(enneagramReport.assessmentType === 'ENNEAGRAM', "Report type should be ENNEAGRAM");
assert(enneagramReport.scaleResults.length === 9, "Enneagram should have exactly 9 scale results");
assert(enneagramReport.careerArchetype !== undefined, "Enneagram should resolve a career archetype");

// 10. Test Belbin Scoring
import { BELBIN_STATEMENTS } from './belbinStatements';
assert(BELBIN_STATEMENTS.length === 24, "Belbin Statement Count should be exactly 24");
const belbinIds = new Set(BELBIN_STATEMENTS.map(s => s.id));
assert(belbinIds.size === 24, "Belbin Statement IDs should be unique");

const mockBelbinResponses: UserResponse[] = BELBIN_STATEMENTS.map(s => ({
  statementId: s.id,
  belbinPoints: s.id % 8 === 0 ? 5 : (s.id % 8 === 1 ? 5 : 0), // Allocate 10 points per set (since ids in each set of 8 will have unique mod 8 values)
  latencyMs: 1250,
  timestamp: Date.now()
}));

const belbinReport = calculateScores(mockBelbinResponses, 'BELBIN');
assert(belbinReport.assessmentType === 'BELBIN', "Report type should be BELBIN");
assert(belbinReport.scaleResults.length === 8, "Belbin should have exactly 8 scale results");
assert(belbinReport.careerArchetype !== undefined, "Belbin should resolve a career archetype");
console.log(`Resolved Belbin Archetype: ${belbinReport.careerArchetype}`);

// 11. Test MBTI Scoring
import { MBTI_STATEMENTS } from './mbtiStatements';
assert(MBTI_STATEMENTS.length === 16, "MBTI Statement Count should be exactly 16");
const mbtiIds = new Set(MBTI_STATEMENTS.map(s => s.id));
assert(mbtiIds.size === 16, "MBTI Statement IDs should be unique");

// Let's answer with "Strongly Agree" (5) for all statements.
// Given statement definitions, reverseScored will alternate and lead to balanced scores or clear leans.
const mockMbtiResponses: UserResponse[] = MBTI_STATEMENTS.map(s => ({
  statementId: s.id,
  likertValue: 4, // Mostly Agree (4)
  latencyMs: 1100,
  timestamp: Date.now()
}));

const mbtiReport = calculateScores(mockMbtiResponses, 'MBTI');
assert(mbtiReport.assessmentType === 'MBTI', "Report type should be MBTI");
assert(mbtiReport.scaleResults.length === 4, "MBTI should have exactly 4 scale results");
assert(mbtiReport.careerArchetype !== undefined, "MBTI should resolve a career archetype");
console.log(`Resolved MBTI Archetype: ${mbtiReport.careerArchetype}`);

console.log("\n🎉 ALL PROGRAMMATIC PSYCHOMETRIC ASSERTIONS PASSED PERFECTLY!");
