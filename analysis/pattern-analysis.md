# Comprehensive Pattern Analysis & Practice Log

> Descriptive analysis of historical outcomes. This document is for tracking and statistical review, not a guarantee of future results.

## Dataset status
- Records: **668**
- Issue range: **20261130100010001 – 20261130100010668**
- Latest result: **20261130100010668 = 8**

## Twenty analysis views
1. Full-history digit frequency
2. Last 10 results
3. Last 20 results
4. Last 30 results
5. Last 50 results
6. Last 100 results
7. Last 200 results
8. Exponential decay, half-life 10
9. Exponential decay, half-life 20
10. Exponential decay, half-life 50
11. Exponential decay, half-life 100
12. First-order Markov transitions (all history)
13. First-order Markov transitions (last 50)
14. Second-order Markov context
15. Third-order Markov context
16. Consecutive pair and triplet counts
17. Big/Small, Odd/Even and colour splits
18. Recurrence gaps and streaks
19. Shannon entropy and deviation from uniform
20. Ensemble comparison with correlated-method caution

## Digit frequency by window
| Digit | All | Last 10 | Last 20 | Last 30 | Last 50 | Last 100 | Last 200 |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 0 | 69 | 1 | 1 | 4 | 6 | 8 | 23 |
| 1 | 72 | 1 | 2 | 3 | 6 | 12 | 21 |
| 2 | 56 | 1 | 2 | 2 | 3 | 7 | 14 |
| 3 | 69 | 2 | 4 | 6 | 7 | 12 | 22 |
| 4 | 57 | 0 | 0 | 0 | 3 | 6 | 17 |
| 5 | 61 | 0 | 1 | 1 | 3 | 10 | 16 |
| 6 | 74 | 3 | 4 | 5 | 8 | 15 | 22 |
| 7 | 64 | 1 | 3 | 4 | 5 | 8 | 17 |
| 8 | 76 | 1 | 2 | 3 | 4 | 10 | 22 |
| 9 | 70 | 0 | 1 | 2 | 5 | 12 | 26 |

## Rolling categorical splits
| Window | Big | Small | Odd | Even |
|---:|---:|---:|---:|---:|
| 10 | 5 | 5 | 4 | 6 |
| 20 | 11 | 9 | 11 | 9 |
| 30 | 15 | 15 | 16 | 14 |
| 50 | 25 | 25 | 26 | 24 |
| 100 | 55 | 45 | 54 | 46 |
| 200 | 103 | 97 | 102 | 98 |

## Overall diagnostics
- Mean digit: 4.5719
- Shannon entropy: 3.3147 bits (maximum log₂(10) ≈ 3.3219)
- Big: 345/668; Small: 323/668
- Odd: 336/668; Even: 332/668

## Most common consecutive pairs
| Pair | Count |
|---|---:|
| 9→8 | 13 |
| 4→6 | 11 |
| 7→1 | 11 |
| 6→8 | 10 |
| 9→6 | 10 |
| 0→3 | 10 |
| 6→0 | 10 |
| 1→9 | 10 |
| 6→6 | 10 |
| 3→0 | 10 |
| 3→4 | 9 |
| 3→8 | 9 |
| 1→0 | 9 |
| 2→8 | 9 |
| 8→4 | 9 |

## Most common consecutive triplets
| Triplet | Count |
|---|---:|
| 7→9→8 | 4 |
| 1→0→1 | 4 |
| 9→6→6 | 4 |
| 5→1→1 | 4 |
| 6→1→3 | 4 |
| 4→6→4 | 3 |
| 3→3→4 | 3 |
| 6→8→4 | 3 |
| 8→8→5 | 3 |
| 3→6→8 | 3 |
| 1→9→6 | 3 |
| 0→5→4 | 3 |
| 1→7→3 | 3 |
| 8→6→0 | 3 |
| 1→3→0 | 3 |

## Recurrence-gap diagnostics
| Digit | Occurrences | Mean gap | Current gap |
|---:|---:|---:|---:|
| 0 | 69 | 9.41 | 2 |
| 1 | 72 | 8.87 | 4 |
| 2 | 56 | 12.02 | 6 |
| 3 | 69 | 9.63 | 1 |
| 4 | 57 | 11.14 | 39 |
| 5 | 61 | 10.67 | 10 |
| 6 | 74 | 9.00 | 5 |
| 7 | 64 | 10.43 | 7 |
| 8 | 76 | 8.69 | 0 |
| 9 | 70 | 9.26 | 19 |

## Conditional next-digit history
Latest observed digit: **8**; sample size: **75**
| Next digit | Count |
|---:|---:|
| 0 | 9 |
| 1 | 7 |
| 2 | 5 |
| 3 | 7 |
| 4 | 9 |
| 5 | 8 |
| 6 | 8 |
| 7 | 6 |
| 8 | 9 |
| 9 | 7 |

## Backtesting and model governance
- Evaluate walk-forward: each historical prediction uses only preceding records.
- Minimum warm-up: 200 records; recent evaluation window: up to 100 issues.
- Report Top-1 and Top-3 hit rates; reference levels under uniform independent digits are 10% and 30%.
- Compare simple baselines with Markov and window models; do not select a method solely on the same test period used to report its performance.
- Treat models that share the same input series as correlated; 20 methods do not equal 20 independent confirmations.
- Record every practice pick before the outcome, then grade it without changing the original prediction.

## Practice log
When the user says **practice**, add a dated/issue-targeted prediction before the result. When the user reports the actual result, fill Actual and Hit? while preserving the original pick.

| Target issue | Prediction (Top 3) | Actual | Hit? | Notes |
|---|---|---|---|---|
| — | No practice rows yet | — | — | Waiting for explicit practice request |

## Interpretation guardrails
- Historical frequencies, gaps, streaks and conditional counts are descriptive, not proof that a digit is due.
- For independent draws, prior outcomes do not change the next draw's probability.
- A ranking score is not a calibrated probability.
- When models disagree, show disagreement instead of forcing a strong single-digit claim.
