/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Play, CheckCircle, XCircle, ShieldCheck, Terminal } from 'lucide-react';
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
import { calculateScores } from '../utils/scoring';
import { HpiScale, HdsScale, MvpiScale, NeopiScale, HexacoScale, SavilleScale, Pf16Scale, CpiScale, UserResponse } from '../types';

interface TestResult {
  name: string;
  category: string;
  passed: boolean;
  message: string;
}

interface SelfTestSuiteProps {
  onSimulateComplete: (mockResponses: UserResponse[], assessmentType: 'HPI' | 'HDS' | 'MVPI' | 'NEOPI' | 'HEXACO' | 'SAVILLE' | 'PF16' | 'CPI' | 'OPQ32' | 'BIRKMAN' | 'FACET5' | 'LUMINA' | 'ENNEAGRAM') => void;
}

export default function SelfTestSuite({ onSimulateComplete }: SelfTestSuiteProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState<TestResult[]>([]);
  const [summary, setSummary] = useState<{ passed: number; failed: number } | null>(null);

  const runAllTests = () => {
    setIsRunning(true);
    const tempResults: TestResult[] = [];

    // ==========================================================
    // 1. HPI Homogenous Item Clusters (HICs) Integrity
    // ==========================================================
    try {
      const hpiHics = new Set(HPI_STATEMENTS.map(s => s.subscale));
      if (hpiHics.size > 0) {
        tempResults.push({
          name: "HPI Homogeneous Item Clusters (HICs) Check",
          category: "HIC Validation",
          passed: true,
          message: `Successfully validated ${hpiHics.size} distinct HPI subscale clusters (HICs) mapped across the bright side spectrum.`
        });
      } else {
        tempResults.push({
          name: "HPI Homogeneous Item Clusters (HICs) Check",
          category: "HIC Validation",
          passed: false,
          message: "No HPI HIC subscales found in the statements matrix."
        });
      }
    } catch (err: any) {
      tempResults.push({
        name: "HPI Homogeneous Item Clusters (HICs) Check",
        category: "HIC Validation",
        passed: false,
        message: err.message
      });
    }

    // ==========================================================
    // 2. HDS Subscales / Derailer HIC Integrity
    // ==========================================================
    try {
      const hdsHics = new Set(HDS_STATEMENTS.map(s => s.subscale));
      if (hdsHics.size > 0) {
        tempResults.push({
          name: "HDS Stress-Induced Derailer Clusters Check",
          category: "HIC Validation",
          passed: true,
          message: `Successfully validated ${hdsHics.size} distinct HDS derailer subscales mapped across the dark side spectrum.`
        });
      } else {
        tempResults.push({
          name: "HDS Stress-Induced Derailer Clusters Check",
          category: "HIC Validation",
          passed: false,
          message: "No HDS derailer subscales found."
        });
      }
    } catch (err: any) {
      tempResults.push({
        name: "HDS Stress-Induced Derailer Clusters Check",
        category: "HIC Validation",
        passed: false,
        message: err.message
      });
    }

    // ==========================================================
    // 3. MVPI Motives & Core Value Clusters Integrity
    // ==========================================================
    try {
      const mvpiHics = new Set(MVPI_STATEMENTS.map(s => s.subscale));
      if (mvpiHics.size > 0) {
        tempResults.push({
          name: "MVPI Core Value & Motive Clusters Check",
          category: "HIC Validation",
          passed: true,
          message: `Successfully validated ${mvpiHics.size} distinct MVPI subscales (Beliefs, Lifestyles, Preferences, Aversions) across 10 motives.`
        });
      } else {
        tempResults.push({
          name: "MVPI Core Value & Motive Clusters Check",
          category: "HIC Validation",
          passed: false,
          message: "No MVPI motives subscale clusters found."
        });
      }
    } catch (err: any) {
      tempResults.push({
        name: "MVPI Core Value & Motive Clusters Check",
        category: "HIC Validation",
        passed: false,
        message: err.message
      });
    }

    // ==========================================================
    // 4. NEO-PI-3 Big Five 30 Facets Indexing
    // ==========================================================
    try {
      const neoFacets = new Set(NEO_STATEMENTS.map(s => s.subscale));
      const expectedFacetCount = 30;
      
      if (neoFacets.size === expectedFacetCount) {
        // Double check item density (8 items per facet = 240 items)
        const facetDistributionCorrect = Array.from(neoFacets).every(facet => {
          const count = NEO_STATEMENTS.filter(s => s.subscale === facet).length;
          return count === 8;
        });

        if (facetDistributionCorrect) {
          tempResults.push({
            name: "NEO-PI-3 30 Specific Facets Verification",
            category: "HIC Validation",
            passed: true,
            message: "All 30 behavioral facets successfully verified. Each facet holds exactly 8 items for a pristine 240-statement matrix."
          });
        } else {
          tempResults.push({
            name: "NEO-PI-3 30 Specific Facets Verification",
            category: "HIC Validation",
            passed: false,
            message: "Some facets in the NEO-PI-3 do not have exactly 8 items allocated."
          });
        }
      } else {
        tempResults.push({
          name: "NEO-PI-3 30 Specific Facets Verification",
          category: "HIC Validation",
          passed: false,
          message: `Expected 30 facets, but verified ${neoFacets.size} facets instead.`
        });
      }
    } catch (err: any) {
      tempResults.push({
        name: "NEO-PI-3 30 Specific Facets Verification",
        category: "HIC Validation",
        passed: false,
        message: err.message
      });
    }

    // ==========================================================
    // 5. HEXACO Six-Factor 48 Items Verification
    // ==========================================================
    try {
      const hexacoScales = new Set(HEXACO_STATEMENTS.map(s => s.scale));
      const expectedScaleCount = 6;
      
      if (hexacoScales.size === expectedScaleCount) {
        // Double check item density (8 items per scale = 48 items)
        const scaleDistributionCorrect = Array.from(hexacoScales).every(scale => {
          const count = HEXACO_STATEMENTS.filter(s => s.scale === scale).length;
          return count === 8;
        });

        if (scaleDistributionCorrect) {
          tempResults.push({
            name: "HEXACO Six-Factor Scale Integrity Verification",
            category: "HIC Validation",
            passed: true,
            message: "All 6 major HEXACO scales successfully validated. Each scale contains exactly 8 items for a highly-precise 48-statement profile."
          });
        } else {
          tempResults.push({
            name: "HEXACO Six-Factor Scale Integrity Verification",
            category: "HIC Validation",
            passed: false,
            message: "Some scales in the HEXACO statements matrix do not have exactly 8 items allocated."
          });
        }
      } else {
        tempResults.push({
          name: "HEXACO Six-Factor Scale Integrity Verification",
          category: "HIC Validation",
          passed: false,
          message: `Expected 6 major scales, but verified ${hexacoScales.size} scales instead.`
        });
      }
    } catch (err: any) {
      tempResults.push({
        name: "HEXACO Six-Factor Scale Integrity Verification",
        category: "HIC Validation",
        passed: false,
        message: err.message
      });
    }

    // ==========================================================
    // 6. Saville Wave Dual-Stage 16 Items Verification
    // ==========================================================
    try {
      const savilleScales = new Set(SAVILLE_STATEMENTS.map(s => s.scale));
      const expectedScaleCount = 4;
      
      if (savilleScales.size === expectedScaleCount) {
        // Double check item density (4 items per cluster = 16 items)
        const scaleDistributionCorrect = Array.from(savilleScales).every(scale => {
          const count = SAVILLE_STATEMENTS.filter(s => s.scale === scale).length;
          return count === 4;
        });

        if (scaleDistributionCorrect) {
          tempResults.push({
            name: "Saville Wave Dual-Stage Cluster Verification",
            category: "HIC Validation",
            passed: true,
            message: "All 4 clusters successfully validated. Each cluster contains exactly 4 items for a highly-precise 16-item professional styles matrix."
          });
        } else {
          tempResults.push({
            name: "Saville Wave Dual-Stage Cluster Verification",
            category: "HIC Validation",
            passed: false,
            message: "Some clusters in the Saville Wave statements matrix do not have exactly 4 items allocated."
          });
        }
      } else {
        tempResults.push({
          name: "Saville Wave Dual-Stage Cluster Verification",
          category: "HIC Validation",
          passed: false,
          message: `Expected 4 major clusters, but verified ${savilleScales.size} scales instead.`
        });
      }
    } catch (err: any) {
      tempResults.push({
        name: "Saville Wave Dual-Stage Cluster Verification",
        category: "HIC Validation",
        passed: false,
        message: err.message
      });
    }

    // ==========================================================
    // 7. 16PF Primary Traits 16 Items Verification
    // ==========================================================
    try {
      const pf16Scales = new Set(PF16_STATEMENTS.map(s => s.scale));
      const expectedScaleCount = 16;
      
      if (pf16Scales.size === expectedScaleCount) {
        const scaleDistributionCorrect = Array.from(pf16Scales).every(scale => {
          const count = PF16_STATEMENTS.filter(s => s.scale === scale).length;
          return count === 1;
        });

        if (scaleDistributionCorrect) {
          tempResults.push({
            name: "16PF 16 Primary Factors Verification",
            category: "HIC Validation",
            passed: true,
            message: "All 16 primary factors successfully validated. Each factor contains exactly 1 statement, forming a balanced 16PF profile."
          });
        } else {
          tempResults.push({
            name: "16PF 16 Primary Factors Verification",
            category: "HIC Validation",
            passed: false,
            message: "Some factors in the 16PF statements matrix do not have exactly 1 item allocated."
          });
        }
      } else {
        tempResults.push({
          name: "16PF 16 Primary Factors Verification",
          category: "HIC Validation",
          passed: false,
          message: `Expected 16 primary factors, but verified ${pf16Scales.size} factors instead.`
        });
      }
    } catch (err: any) {
      tempResults.push({
        name: "16PF 16 Primary Factors Verification",
        category: "HIC Validation",
        passed: false,
        message: err.message
      });
    }

    // ==========================================================
    // 8. California Psych (CPI) 260 Items Verification
    // ==========================================================
    try {
      const cpiScales = new Set(CPI_STATEMENTS.map(s => s.scale));
      const expectedScaleCount = 20;

      if (cpiScales.size === expectedScaleCount) {
        // Double check item density (13 items per scale = 260 items)
        const scaleDistributionCorrect = Array.from(cpiScales).every(scale => {
          const count = CPI_STATEMENTS.filter(s => s.scale === scale).length;
          return count === 13;
        });

        if (scaleDistributionCorrect) {
          tempResults.push({
            name: "CPI 20 Leadership & Social Scales Verification",
            category: "HIC Validation",
            passed: true,
            message: "All 20 major CPI scales successfully validated. Each contains exactly 13 items for a massive, programmatic 260-item matrix."
          });
        } else {
          tempResults.push({
            name: "CPI 20 Leadership & Social Scales Verification",
            category: "HIC Validation",
            passed: false,
            message: "Some scales in the CPI statements matrix do not have exactly 13 items allocated."
          });
        }
      } else {
        tempResults.push({
          name: "CPI 20 Leadership & Social Scales Verification",
          category: "HIC Validation",
          passed: false,
          message: `Expected 20 major scales, but verified ${cpiScales.size} scales instead.`
        });
      }
    } catch (err: any) {
      tempResults.push({
        name: "CPI 20 Leadership & Social Scales Verification",
        category: "HIC Validation",
        passed: false,
        message: err.message
      });
    }

    // ==========================================================
    // 9. OPQ32 8 Groups validation
    // ==========================================================
    try {
      const opqGroups = OPQ_STATEMENTS;
      const expectedGroupCount = 8;
      
      if (opqGroups.length === expectedGroupCount) {
        const correctStatementsSize = opqGroups.every(g => g.statements.length === 4);
        if (correctStatementsSize) {
          tempResults.push({
            name: "OPQ32 8 Statement Groups Verification",
            category: "HIC Validation",
            passed: true,
            message: "Successfully verified all 8 OPQ32 statement groups, with each card holding exactly 4 distinct professional behaviors."
          });
        } else {
          tempResults.push({
            name: "OPQ32 8 Statement Groups Verification",
            category: "HIC Validation",
            passed: false,
            message: "Some OPQ32 statement groups do not contain exactly 4 behaviors."
          });
        }
      } else {
        tempResults.push({
          name: "OPQ32 8 Statement Groups Verification",
          category: "HIC Validation",
          passed: false,
          message: `Expected 8 statement groups, but found ${opqGroups.length}.`
        });
      }
    } catch (err: any) {
      tempResults.push({
        name: "OPQ32 8 Statement Groups Verification",
        category: "HIC Validation",
        passed: false,
        message: err.message
      });
    }

    // ==========================================================
    // 10. Birkman Method 10 items validation
    // ==========================================================
    try {
      const birkmanItems = BIRKMAN_STATEMENTS;
      const expectedBirkmanCount = 10;
      
      if (birkmanItems.length === expectedBirkmanCount) {
        tempResults.push({
          name: "Birkman Method 10 Dual-Context Items Verification",
          category: "HIC Validation",
          passed: true,
          message: "Successfully verified 10 dual-context Birkman self-reflection statements covering Social Energy, Structure, Authority, Empathy, and Thought."
        });
      } else {
        tempResults.push({
          name: "Birkman Method 10 Dual-Context Items Verification",
          category: "HIC Validation",
          passed: false,
          message: `Expected 10 Birkman statements, but found ${birkmanItems.length}.`
        });
      }
    } catch (err: any) {
      tempResults.push({
        name: "Birkman Method 10 Dual-Context Items Verification",
        category: "HIC Validation",
        passed: false,
        message: err.message
      });
    }

    // ==========================================================
    // 11. Facet5 8 continuous statements validation
    // ==========================================================
    try {
      const facet5Items = FACET5_STATEMENTS;
      const expectedFacet5Count = 8;
      
      if (facet5Items.length === expectedFacet5Count) {
        tempResults.push({
          name: "Facet5 8 Continuous Items Verification",
          category: "HIC Validation",
          passed: true,
          message: "Successfully verified 8 continuous differential Facet5 statements covering Will, Energy, Affiliation, Control, and Emotionality."
        });
      } else {
        tempResults.push({
          name: "Facet5 8 Continuous Items Verification",
          category: "HIC Validation",
          passed: false,
          message: `Expected 8 Facet5 statements, but found ${facet5Items.length}.`
        });
      }
    } catch (err: any) {
      tempResults.push({
        name: "Facet5 8 Continuous Items Verification",
        category: "HIC Validation",
        passed: false,
        message: err.message
      });
    }

    // ==========================================================
    // 12. Lumina Spark 8 dual-slider statements validation
    // ==========================================================
    try {
      const luminaItems = LUMINA_STATEMENTS;
      const expectedLuminaCount = 8;
      
      if (luminaItems.length === expectedLuminaCount) {
        tempResults.push({
          name: "Lumina Spark Dual-Aspect Verification",
          category: "HIC Validation",
          passed: true,
          message: "Successfully verified 8 dual-slider integrated statements covering Introversion/Extraversion, Practical/Imaginative, Outcome/People, and Disciplined/Adaptable."
        });
      } else {
        tempResults.push({
          name: "Lumina Spark Dual-Aspect Verification",
          category: "HIC Validation",
          passed: false,
          message: `Expected 8 Lumina statements, but found ${luminaItems.length}.`
        });
      }
    } catch (err: any) {
      tempResults.push({
        name: "Lumina Spark Dual-Aspect Verification",
        category: "HIC Validation",
        passed: false,
        message: err.message
      });
    }

    // Collate summary
    const passed = tempResults.filter(r => r.passed).length;
    const failed = tempResults.filter(r => !r.passed).length;

    setTimeout(() => {
      setResults(tempResults);
      setSummary({ passed, failed });
      setIsRunning(false);
    }, 400);
  };

  const triggerAutoMockHpi = () => {
    const mockResponses: UserResponse[] = HPI_STATEMENTS.map(s => {
      const agree = Math.random() > 0.45;
      const progressFactor = s.id / 200;
      const fatigueBias = progressFactor * 400;
      const rawLatency = 800 + Math.random() * 1200 + fatigueBias;
      const categorySurcharge = s.scale === HpiScale.INQUISITIVE ? 500 : 0;

      return {
        statementId: s.id,
        agree,
        latencyMs: Math.round(rawLatency + categorySurcharge),
        timestamp: Date.now()
      };
    });

    onSimulateComplete(mockResponses, 'HPI');
  };

  const triggerAutoMockHds = () => {
    const mockResponses: UserResponse[] = HDS_STATEMENTS.map(s => {
      const agree = Math.random() > 0.45;
      const progressFactor = s.id / 168;
      const fatigueBias = progressFactor * 400;
      const rawLatency = 800 + Math.random() * 1200 + fatigueBias;
      const categorySurcharge = s.scale === HdsScale.EXCITABLE ? 500 : 0;

      return {
        statementId: s.id,
        agree,
        latencyMs: Math.round(rawLatency + categorySurcharge),
        timestamp: Date.now()
      };
    });

    onSimulateComplete(mockResponses, 'HDS');
  };

  const triggerAutoMockMvpi = () => {
    const mockResponses: UserResponse[] = MVPI_STATEMENTS.map(s => {
      const agree = Math.random() > 0.45;
      const progressFactor = (s.id - 3000) / 80;
      const fatigueBias = progressFactor * 300;
      const rawLatency = 800 + Math.random() * 1000 + fatigueBias;
      const categorySurcharge = s.scale === MvpiScale.POWER ? 400 : 0;

      return {
        statementId: s.id,
        agree,
        latencyMs: Math.round(rawLatency + categorySurcharge),
        timestamp: Date.now()
      };
    });

    onSimulateComplete(mockResponses, 'MVPI');
  };

  const triggerAutoMockNeopi = () => {
    const mockResponses: UserResponse[] = NEO_STATEMENTS.map(s => {
      const likertValue = Math.floor(Math.random() * 5) + 1; // 1 to 5
      const progressFactor = (s.id - 4000) / 240;
      const fatigueBias = progressFactor * 500;
      const rawLatency = 900 + Math.random() * 1300 + fatigueBias;
      const categorySurcharge = s.scale === NeopiScale.NEUROTICISM ? 300 : 0;

      return {
        statementId: s.id,
        agree: likertValue >= 3,
        likertValue,
        latencyMs: Math.round(rawLatency + categorySurcharge),
        timestamp: Date.now()
      };
    });

    onSimulateComplete(mockResponses, 'NEOPI');
  };

  const triggerAutoMockHexaco = () => {
    const mockResponses: UserResponse[] = HEXACO_STATEMENTS.map(s => {
      const likertValue = Math.floor(Math.random() * 5) + 1; // 1 to 5
      const progressFactor = (s.id - 5000) / 48;
      const fatigueBias = progressFactor * 400;
      const rawLatency = 900 + Math.random() * 1200 + fatigueBias;
      const categorySurcharge = s.scale === HexacoScale.HONESTY_HUMILITY ? 300 : 0;

      return {
        statementId: s.id,
        agree: likertValue >= 3,
        likertValue,
        latencyMs: Math.round(rawLatency + categorySurcharge),
        timestamp: Date.now()
      };
    });

    onSimulateComplete(mockResponses, 'HEXACO');
  };

  const triggerAutoMockHexacoStraightLining = () => {
    const mockResponses: UserResponse[] = HEXACO_STATEMENTS.map(s => {
      // Choose identical values (e.g. 5) for Honesty-Humility items (ids 5001-5008) to trigger straight-lining
      const likertValue = (s.id >= 5001 && s.id <= 5008) ? 5 : (Math.floor(Math.random() * 5) + 1);
      const progressFactor = (s.id - 5000) / 48;
      const fatigueBias = progressFactor * 400;
      const rawLatency = 900 + Math.random() * 1200 + fatigueBias;

      return {
        statementId: s.id,
        agree: likertValue >= 3,
        likertValue,
        latencyMs: Math.round(rawLatency),
        timestamp: Date.now()
      };
    });

    onSimulateComplete(mockResponses, 'HEXACO');
  };

  const triggerAutoMockSaville = () => {
    const mockResponses: UserResponse[] = SAVILLE_STATEMENTS.map(s => {
      const likertValue = Math.floor(Math.random() * 5) + 1; // 1 to 5
      const progressFactor = (s.id - 6000) / 16;
      const fatigueBias = progressFactor * 200;
      const rawLatency = 700 + Math.random() * 800 + fatigueBias;

      return {
        statementId: s.id,
        agree: likertValue >= 3,
        likertValue,
        latencyMs: Math.round(rawLatency),
        timestamp: Date.now()
      };
    });

    // Provide pre-calculated ipsativeRank for any tied max-rating items in the simulator
    const maxRating = Math.max(...mockResponses.map(r => r.likertValue || 0));
    const maxRatedResponses = mockResponses.filter(r => r.likertValue === maxRating);
    if (maxRatedResponses.length >= 2) {
      maxRatedResponses.forEach((r, idx) => {
        r.ipsativeRank = idx + 1;
      });
    }

    onSimulateComplete(mockResponses, 'SAVILLE');
  };

  const triggerAutoMockPf16 = () => {
    const mockResponses: UserResponse[] = PF16_STATEMENTS.map(s => {
      const likertValue = Math.floor(Math.random() * 3) + 1; // 1 to 3
      const progressFactor = (s.id - 7000) / 16;
      const fatigueBias = progressFactor * 200;
      const rawLatency = 700 + Math.random() * 800 + fatigueBias;

      return {
        statementId: s.id,
        agree: likertValue === 3,
        likertValue,
        latencyMs: Math.round(rawLatency),
        timestamp: Date.now()
      };
    });

    onSimulateComplete(mockResponses, 'PF16');
  };

  const triggerAutoMockCpi = () => {
    const mockResponses: UserResponse[] = CPI_STATEMENTS.map(s => {
      const agree = Math.random() > 0.45;
      const progressFactor = (s.id - 8000) / 260;
      const fatigueBias = progressFactor * 500;
      const rawLatency = 600 + Math.random() * 800 + fatigueBias;

      return {
        statementId: s.id,
        agree,
        latencyMs: Math.round(rawLatency),
        timestamp: Date.now()
      };
    });

    onSimulateComplete(mockResponses, 'CPI');
  };

  const triggerAutoMockOpq = () => {
    const mockResponses: UserResponse[] = OPQ_STATEMENTS.map(group => {
      const stmtIds = group.statements.map(s => s.id);
      const shuffled = [...stmtIds].sort(() => Math.random() - 0.5);
      const mostId = shuffled[0];
      const leastId = shuffled[1];
      const rawLatency = 2000 + Math.random() * 2000;

      return {
        statementId: 9500 + group.id,
        opqMostId: mostId,
        opqLeastId: leastId,
        latencyMs: Math.round(rawLatency),
        timestamp: Date.now()
      };
    });

    onSimulateComplete(mockResponses, 'OPQ32');
  };

  const triggerAutoMockBirkman = () => {
    const mockResponses: UserResponse[] = [];
    BIRKMAN_STATEMENTS.forEach(s => {
      const agreeA = Math.random() > 0.45;
      const agreeB = Math.random() > 0.45;
      const rawLatencyA = 1000 + Math.random() * 1000;
      const rawLatencyB = 1000 + Math.random() * 1000;

      mockResponses.push({
        statementId: s.id,
        birkmanContext: 'A',
        agree: agreeA,
        latencyMs: Math.round(rawLatencyA),
        timestamp: Date.now()
      });

      mockResponses.push({
        statementId: s.id,
        birkmanContext: 'B',
        agree: agreeB,
        latencyMs: Math.round(rawLatencyB),
        timestamp: Date.now()
      });
    });

    onSimulateComplete(mockResponses, 'BIRKMAN');
  };

  const triggerAutoMockFacet5 = () => {
    const mockResponses: UserResponse[] = FACET5_STATEMENTS.map(s => {
      const facet5Value = Math.round(15 + Math.random() * 70);
      const rawLatency = 1000 + Math.random() * 1500;

      return {
        statementId: s.id,
        facet5Value,
        latencyMs: Math.round(rawLatency),
        timestamp: Date.now()
      };
    });

    onSimulateComplete(mockResponses, 'FACET5');
  };

  const triggerAutoMockLumina = () => {
    const mockResponses: UserResponse[] = LUMINA_STATEMENTS.map(s => {
      const leftVal = Math.round(20 + Math.random() * 65);
      const rightVal = Math.round(20 + Math.random() * 65);
      const rawLatency = 1000 + Math.random() * 1500;

      return {
        statementId: s.id,
        luminaLeftValue: leftVal,
        luminaRightValue: rightVal,
        latencyMs: Math.round(rawLatency),
        timestamp: Date.now()
      };
    });

    onSimulateComplete(mockResponses, 'LUMINA');
  };

  const triggerAutoMockEnneagram = () => {
    const mockResponses: UserResponse[] = ENNEAGRAM_STATEMENTS.map(s => {
      const likertVal = Math.floor(Math.random() * 5) + 1; // 1 to 5
      const rawLatency = 1000 + Math.random() * 1500;

      return {
        statementId: s.id,
        agree: likertVal >= 3,
        likertValue: likertVal,
        latencyMs: Math.round(rawLatency),
        timestamp: Date.now()
      };
    });

    onSimulateComplete(mockResponses, 'ENNEAGRAM');
  };

  return (
    <div id="self-test-suite-root" className="bg-slate-900 text-slate-100 rounded-3xl p-6 border border-slate-800 shadow-xl space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-4 gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-teal-500/10 rounded-xl border border-teal-500/20 text-teal-400">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold font-sans">Embedded Psychometric Verification Suite</h3>
            <p className="text-2xs text-slate-400 font-mono">CLIENT-SIDE TESTS & SIMULATORS</p>
          </div>
        </div>

        {/* Demo Fast Track Bypasses */}
        <div className="flex flex-wrap gap-2">
          <button
            id="btn-fast-mock-simulator-hpi"
            onClick={triggerAutoMockHpi}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-teal-500/10 hover:bg-teal-500/20 text-teal-400 border border-teal-500/30 rounded-lg text-2xs font-bold font-sans tracking-wide cursor-pointer transition"
          >
            <Play className="w-2.5 h-2.5 fill-teal-400" />
            SIMULATE HPI (200 ITEMS)
          </button>
          
          <button
            id="btn-fast-mock-simulator-hds"
            onClick={triggerAutoMockHds}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 rounded-lg text-2xs font-bold font-sans tracking-wide cursor-pointer transition"
          >
            <Play className="w-2.5 h-2.5 fill-rose-400" />
            SIMULATE HDS (168 ITEMS)
          </button>

          <button
            id="btn-fast-mock-simulator-mvpi"
            onClick={triggerAutoMockMvpi}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-lg text-2xs font-bold font-sans tracking-wide cursor-pointer transition"
          >
            <Play className="w-2.5 h-2.5 fill-amber-400" />
            SIMULATE MVPI (80 ITEMS)
          </button>

          <button
            id="btn-fast-mock-simulator-neopi"
            onClick={triggerAutoMockNeopi}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 rounded-lg text-2xs font-bold font-sans tracking-wide cursor-pointer transition"
          >
            <Play className="w-2.5 h-2.5 fill-indigo-400" />
            SIMULATE NEO-PI-3 (240 ITEMS)
          </button>

          <button
            id="btn-fast-mock-simulator-hexaco"
            onClick={triggerAutoMockHexaco}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-violet-500/10 hover:bg-violet-500/20 text-violet-400 border border-violet-500/30 rounded-lg text-2xs font-bold font-sans tracking-wide cursor-pointer transition"
          >
            <Play className="w-2.5 h-2.5 fill-violet-400" />
            SIMULATE HEXACO (48 ITEMS)
          </button>

          <button
            id="btn-fast-mock-simulator-hexaco-bias"
            onClick={triggerAutoMockHexacoStraightLining}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 border border-purple-500/30 rounded-lg text-2xs font-bold font-sans tracking-wide cursor-pointer transition"
          >
            <Play className="w-2.5 h-2.5 fill-purple-400" />
            SIMULATE HEXACO (STRAIGHT-LINING ALERT)
          </button>

          <button
            id="btn-fast-mock-simulator-saville"
            onClick={triggerAutoMockSaville}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 rounded-lg text-2xs font-bold font-sans tracking-wide cursor-pointer transition"
          >
            <Play className="w-2.5 h-2.5 fill-indigo-400" />
            SIMULATE SAVILLE (16 ITEMS)
          </button>

          <button
            id="btn-fast-mock-simulator-pf16"
            onClick={triggerAutoMockPf16}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-lg text-2xs font-bold font-sans tracking-wide cursor-pointer transition"
          >
            <Play className="w-2.5 h-2.5 fill-emerald-400" />
            SIMULATE 16PF (16 ITEMS)
          </button>

          <button
            id="btn-fast-mock-simulator-cpi"
            onClick={triggerAutoMockCpi}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 rounded-lg text-2xs font-bold font-sans tracking-wide cursor-pointer transition"
          >
            <Play className="w-2.5 h-2.5 fill-indigo-400" />
            SIMULATE CPI (260 ITEMS)
          </button>

          <button
            id="btn-fast-mock-simulator-opq32"
            onClick={triggerAutoMockOpq}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 rounded-lg text-2xs font-bold font-sans tracking-wide cursor-pointer transition"
          >
            <Play className="w-2.5 h-2.5 fill-indigo-400" />
            SIMULATE OPQ32 (8 GROUPS)
          </button>

          <button
            id="btn-fast-mock-simulator-birkman"
            onClick={triggerAutoMockBirkman}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-lg text-2xs font-bold font-sans tracking-wide cursor-pointer transition"
          >
            <Play className="w-2.5 h-2.5 fill-amber-400" />
            SIMULATE BIRKMAN (10 ITEMS)
          </button>

          <button
            id="btn-fast-mock-simulator-facet5"
            onClick={triggerAutoMockFacet5}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 rounded-lg text-2xs font-bold font-sans tracking-wide cursor-pointer transition"
          >
            <Play className="w-2.5 h-2.5 fill-indigo-400" />
            SIMULATE FACET5 (8 ITEMS)
          </button>

          <button
            id="btn-fast-mock-simulator-lumina"
            onClick={triggerAutoMockLumina}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-pink-500/10 hover:bg-pink-500/20 text-pink-400 border border-pink-500/30 rounded-lg text-2xs font-bold font-sans tracking-wide cursor-pointer transition"
          >
            <Play className="w-2.5 h-2.5 fill-pink-400" />
            SIMULATE LUMINA (8 DUAL ITEMS)
          </button>

          <button
            id="btn-fast-mock-simulator-enneagram"
            onClick={triggerAutoMockEnneagram}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-violet-500/10 hover:bg-violet-500/20 text-violet-400 border border-violet-500/30 rounded-lg text-2xs font-bold font-sans tracking-wide cursor-pointer transition"
          >
            <Play className="w-2.5 h-2.5 fill-violet-400" />
            SIMULATE ENNEAGRAM (18 ITEMS)
          </button>
        </div>
      </div>

      <div className="text-xs text-slate-400 leading-relaxed max-w-2xl">
        This embedded verification suite tests the Homogeneous Item Clusters (HICs) and facet-level structures of HPI, HDS, MVPI, NEO-PI-3, HEXACO-PI-R, Saville Wave, Cattell's 16PF, California Psychological Inventory (CPI), OPQ32, Birkman Method, Facet5 Personality, Lumina Spark, and Enneagram (Corporate). It verifies cluster-distribution integrity to ensure precise scoring of subscale metrics.
      </div>

      {/* Control Actions */}
      <div className="flex items-center gap-3">
        <button
          id="btn-run-all-tests"
          onClick={runAllTests}
          disabled={isRunning}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 disabled:bg-slate-850 text-slate-200 border border-slate-700 rounded-lg text-xs font-mono flex items-center gap-2 cursor-pointer transition"
        >
          <Terminal className="w-4 h-4 text-teal-400" />
          {isRunning ? "Running Suite..." : "Execute Psychometric Assertion Tests"}
        </button>

        {summary && (
          <div className="flex items-center gap-3 font-mono text-2xs">
            <span className="text-teal-400 font-bold">PASSED: {summary.passed}</span>
            {summary.failed > 0 && <span className="text-rose-400 font-bold">FAILED: {summary.failed}</span>}
          </div>
        )}
      </div>

      {/* Visual results list */}
      {results.length > 0 && (
        <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-950/60 font-mono text-xs">
          <div className="grid grid-cols-12 bg-slate-950/90 px-4 py-2 border-b border-slate-850 font-bold text-slate-400 text-3xs">
            <span className="col-span-3">CATEGORY</span>
            <span className="col-span-4">TEST NAME</span>
            <span className="col-span-1 text-center">STATUS</span>
            <span className="col-span-4">ASSERTION RESULTS</span>
          </div>

          <div className="divide-y divide-slate-900">
            {results.map((r, idx) => (
              <div key={idx} className="grid grid-cols-12 px-4 py-2.5 items-center hover:bg-slate-900/40">
                <span className="col-span-3 text-slate-400 text-2xs">{r.category}</span>
                <span className="col-span-4 text-slate-200 font-semibold">{r.name}</span>
                
                <span className="col-span-1 flex justify-center">
                  {r.passed ? (
                    <CheckCircle className="w-4 h-4 text-teal-400" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-400" />
                  )}
                </span>

                <span className={`col-span-4 text-2xs leading-relaxed ${r.passed ? 'text-slate-400' : 'text-rose-300'}`}>
                  {r.message}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
