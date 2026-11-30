# Historical Pattern Analysis

> Regenerated from `data/records.json` on 2026-11-30. Descriptive historical statistics only—not a guaranteed prediction or betting signal. Past frequencies do not determine future outcomes.

## 1. Dataset scope and integrity
- Records: **582**
- Issue range: `20261130100010001` to `20261130100010582`
- Time range: **5:31 AM–3:12 PM**
- Elapsed time: **581 minutes**; inclusive records: **582**
- Missing issue ranges: **none**
- Number sum: **2670**; mean: **4.5876**
- Odd / even: **290 / 292** (49.8% / 50.2%)
- Big (5–9) / Small (0–4): **300 / 282** (51.5% / 48.5%)
- JSON integrity: valid; duplicate issue IDs: 0; all classifications and timestamps checked.

## 2. Number frequency
| Number | Count | Share |
|---:|---:|---:|
| 0 | 61 | 10.5% |
| 1 | 61 | 10.5% |
| 2 | 49 | 8.4% |
| 3 | 60 | 10.3% |
| 4 | 51 | 8.8% |
| 5 | 51 | 8.8% |
| 6 | 62 | 10.7% |
| 7 | 57 | 9.8% |
| 8 | 69 | 11.9% |
| 9 | 61 | 10.5% |

## 3. Conditional next-result history by current number
Each row uses records where the current number is followed by an observed next record.
| Current | Samples | Next Big | Next Small | Big rate | Most common next numbers |
|---:|---:|---:|---:|---:|---|
| 0 | 61 | 27 | 34 | 44.3% | 1 (8), 3 (8), 4 (7) |
| 1 | 61 | 29 | 32 | 47.5% | 9 (10), 0 (9), 3 (8) |
| 2 | 49 | 30 | 19 | 61.2% | 2 (7), 8 (7), 1 (6) |
| 3 | 59 | 23 | 36 | 39.0% | 4 (9), 0 (8), 3 (8) |
| 4 | 51 | 29 | 22 | 56.9% | 6 (10), 3 (7), 8 (6) |
| 5 | 51 | 26 | 25 | 51.0% | 0 (8), 4 (7), 5 (7) |
| 6 | 62 | 33 | 29 | 53.2% | 8 (10), 0 (8), 2 (7) |
| 7 | 57 | 27 | 30 | 47.4% | 1 (10), 3 (8), 9 (8) |
| 8 | 69 | 36 | 33 | 52.2% | 0 (9), 8 (9), 4 (8) |
| 9 | 61 | 40 | 21 | 65.6% | 8 (11), 6 (9), 7 (7) |

## 4. Most common consecutive number pairs
| Pair | Count |
|---|---:|
| 9→8 | 11 |
| 4→6 | 10 |
| 7→1 | 10 |
| 6→8 | 10 |
| 1→9 | 10 |
| 3→4 | 9 |
| 1→0 | 9 |
| 9→6 | 9 |
| 8→8 | 9 |
| 8→0 | 9 |
| 3→3 | 8 |
| 8→4 | 8 |
| 0→3 | 8 |
| 7→9 | 8 |
| 6→0 | 8 |
| 0→1 | 8 |
| 7→3 | 8 |
| 8→6 | 8 |
| 5→0 | 8 |
| 1→3 | 8 |

## 5. Big/Small and Odd/Even transitions
### Big/Small
| Transition | Count |
|---|---:|
| Big → Big | 162 |
| Big → Small | 138 |
| Small → Big | 138 |
| Small → Small | 143 |

Longest Big streak: **15**; longest Small streak: **8**.

### Odd/Even
| Transition | Count |
|---|---:|
| Odd → Odd | 148 |
| Odd → Even | 141 |
| Even → Odd | 142 |
| Even → Even | 150 |

## 6. Repeat-gap analysis
Gap is the number of records between consecutive appearances. Current gap is the number of records since the latest appearance.
| Number | Occurrences | Mean gap | Median gap | Maximum gap | Current gap |
|---:|---:|---:|---:|---:|---:|
| 0 | 61 | 8.92 | 8 | 34 | 21 |
| 1 | 61 | 9.07 | 5 | 49 | 4 |
| 2 | 49 | 11.81 | 5 | 76 | 14 |
| 3 | 60 | 9.66 | 8 | 32 | 0 |
| 4 | 51 | 11.16 | 9 | 40 | 19 |
| 5 | 51 | 10.80 | 7 | 67 | 24 |
| 6 | 62 | 9.41 | 6 | 33 | 2 |
| 7 | 57 | 10.11 | 8 | 31 | 12 |
| 8 | 69 | 8.31 | 6 | 47 | 1 |
| 9 | 61 | 9.38 | 8 | 28 | 9 |

## 7. Recent rolling windows
| Last N | Big | Small | Odd | Even | Top numbers |
|---:|---:|---:|---:|---:|---|
| 10 | 6 | 4 | 5 | 5 | 3 (3), 8 (3), 6 (2) |
| 20 | 12 | 8 | 10 | 10 | 6 (4), 9 (4), 3 (3) |
| 30 | 16 | 14 | 16 | 14 | 9 (5), 1 (4), 6 (4) |
| 50 | 23 | 27 | 27 | 23 | 1 (7), 9 (7), 3 (6) |
| 100 | 50 | 50 | 49 | 51 | 0 (14), 8 (14), 9 (14) |

## 8. Non-overlapping 50-record blocks
| Positions | Big | Small | Odd | Even | Most frequent numbers |
|---|---:|---:|---:|---:|---|
| 1–50 | 25 | 25 | 22 | 28 | 2 (9), 4 (7) |
| 51–100 | 36 | 14 | 26 | 24 | 8 (11), 5 (9) |
| 101–150 | 26 | 24 | 28 | 22 | 4 (6), 5 (6) |
| 151–200 | 26 | 24 | 22 | 28 | 0 (8), 8 (6) |
| 201–250 | 23 | 27 | 23 | 27 | 1 (8), 6 (7) |
| 251–300 | 26 | 24 | 29 | 21 | 1 (9), 7 (7) |
| 301–350 | 28 | 22 | 24 | 26 | 6 (8), 8 (8) |
| 351–400 | 29 | 21 | 27 | 23 | 0 (7), 5 (7) |
| 401–450 | 18 | 32 | 21 | 29 | 2 (12), 3 (6) |
| 451–500 | 20 | 30 | 29 | 21 | 1 (8), 3 (7) |
| 501–550 | 27 | 23 | 22 | 28 | 8 (10), 0 (8) |
| 551–582 | 16 | 16 | 17 | 15 | 1 (5), 9 (5) |

## 9. Repeated-number runs
- Longest identical-number run: **3**
- Run-length distribution:
| Run length | Number of runs |
|---:|---:|
| 1 | 459 |
| 2 | 51 |
| 3 | 7 |

## 10. Historical matches for the current ending sequence
The final record itself has no known next result. Earlier matching suffixes only:
| Ending length | Current sequence | Earlier matches | Next Big | Next Small | Historical next numbers |
|---:|---|---:|---:|---:|---|
| 1 | 3 | 59 | 23 | 36 | 4 (9), 0 (8), 3 (8), 8 (7), 1 (6), 7 (6), 2 (5), 6 (4), 5 (3), 9 (3) |
| 2 | 8→3 | 4 | 1 | 3 | 0 (1), 1 (1), 2 (1), 8 (1) |
| 3 | 6→8→3 | 0 | 0 | 0 | — |

## 11. Three-number sequence patterns
Only triples observed at least twice are shown.
| Previous 3 numbers | Samples | Next Big | Next Small | Top next numbers |
|---|---:|---:|---:|---|
| 1→0→1 | 4 | 1 | 3 | 0 (1), 1 (1), 3 (1) |
| 1→7→3 | 3 | 2 | 1 | 3 (1), 7 (1), 8 (1) |
| 1→9→2 | 3 | 1 | 2 | 1 (2), 9 (1) |
| 1→9→6 | 3 | 1 | 2 | 2 (2), 6 (1) |
| 3→0→9 | 3 | 3 | 0 | 9 (2), 6 (1) |
| 3→3→4 | 3 | 1 | 2 | 0 (1), 3 (1), 9 (1) |
| 3→4→6 | 3 | 2 | 1 | 9 (2), 3 (1) |
| 3→6→8 | 3 | 2 | 1 | 3 (1), 7 (1), 8 (1) |
| 3→8→6 | 3 | 1 | 2 | 1 (1), 2 (1), 7 (1) |
| 5→4→6 | 3 | 2 | 1 | 7 (2), 4 (1) |
| 6→1→3 | 3 | 2 | 1 | 3 (1), 6 (1), 9 (1) |
| 6→8→4 | 3 | 2 | 1 | 3 (1), 8 (1), 9 (1) |
| 7→9→8 | 3 | 2 | 1 | 1 (1), 8 (1), 9 (1) |
| 8→4→8 | 3 | 1 | 2 | 0 (1), 1 (1), 8 (1) |
| 8→6→0 | 3 | 1 | 2 | 3 (1), 4 (1), 6 (1) |
| 8→8→5 | 3 | 2 | 1 | 1 (1), 5 (1), 7 (1) |
| 9→6→6 | 3 | 2 | 1 | 2 (1), 8 (1), 9 (1) |
| 9→9→8 | 3 | 1 | 2 | 0 (1), 3 (1), 6 (1) |
| 0→0→6 | 2 | 0 | 2 | 0 (1), 3 (1) |
| 0→1→0 | 2 | 1 | 1 | 4 (1), 8 (1) |
| 0→3→4 | 2 | 2 | 0 | 5 (1), 6 (1) |
| 0→5→4 | 2 | 0 | 2 | 1 (1), 3 (1) |
| 0→6→3 | 2 | 1 | 1 | 2 (1), 7 (1) |
| 0→7→1 | 2 | 0 | 2 | 1 (1), 2 (1) |
| 0→8→8 | 2 | 2 | 0 | 5 (1), 7 (1) |

## 12. Lag autocorrelation of raw number values
Pearson correlation between the sequence and itself shifted by the stated lag.
| Lag | Paired observations | Correlation |
|---:|---:|---:|
| 1 | 581 | 0.0568 |
| 2 | 580 | -0.0008 |
| 3 | 579 | -0.0415 |
| 4 | 578 | 0.0145 |
| 5 | 577 | 0.0247 |
| 6 | 576 | 0.0169 |
| 7 | 575 | 0.0363 |
| 8 | 574 | -0.0012 |
| 9 | 573 | 0.0247 |
| 10 | 572 | -0.0385 |
| 11 | 571 | -0.0441 |
| 12 | 570 | 0.0531 |
| 13 | 569 | -0.0062 |
| 14 | 568 | -0.0774 |
| 15 | 567 | -0.0514 |
| 16 | 566 | -0.0550 |
| 17 | 565 | 0.0469 |
| 18 | 564 | 0.0788 |
| 19 | 563 | -0.0269 |
| 20 | 562 | -0.0471 |

## 13. Number-frequency entropy
- Shannon entropy: **3.3145 bits**
- Maximum for 10 equally frequent digits: **3.3219 bits**
- Relative to maximum: **99.8%**
- Entropy describes the spread of observed frequencies, not future predictability.

## 14. Classification rules
- 0–4 = Small; 5–9 = Big
- Odd = Green; even = Red
- 0 = Red + Violet; 5 = Green + Violet

## Interpretation and limitations
- All values are calculated from the complete 582-record ordered dataset.
- Conditional frequencies, pair/triple counts, streaks, repeat gaps, and autocorrelations describe this sample only.
- Small sequence sample sizes make percentages unstable; multiple comparisons can produce apparently notable patterns by chance.
- A digit's historical frequency or repeat gap does not make it due.
- This report is retrospective descriptive analysis, not a reliable prediction model or betting recommendation.

## Source
`data/records.json` (main branch). Reproducible from the ordered records in that file.
