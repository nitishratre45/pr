# Automated Pattern Analysis

> Generated 2026-11-30T11:20:28.735502+00:00. Descriptive statistics only; historical patterns do not guarantee future outcomes.

## Dataset
- Records: **680**
- Issue range: 20261130100010001 to 20261130100010680
- Time range: **5:31 AM–4:50 PM**
- Missing issue ranges declared in source: **[]**

## Overall distribution
- Big: **348 (51.18%)**; Small: **332 (48.82%)**
- Odd: **344**; Even: **336**
- Mean: **4.5471**; Sum: **3092**; Shannon entropy: **3.3141 bits**

| Number | Count | Share |
|---:|---:|---:|
| 0 | 71 | 10.44% |
| 1 | 74 | 10.88% |
| 2 | 57 | 8.38% |
| 3 | 73 | 10.74% |
| 4 | 57 | 8.38% |
| 5 | 62 | 9.12% |
| 6 | 74 | 10.88% |
| 7 | 64 | 9.41% |
| 8 | 77 | 11.32% |
| 9 | 71 | 10.44% |

## Rolling windows

| Window | Big | Small |
|---:|---:|---:|
| 20 | 6 | 14 |
| 50 | 23 | 27 |
| 100 | 49 | 51 |

## Results historically following latest number (3)

Sample size: **72**

| Next number | Count |
|---:|---:|
| 0 | 11 |
| 1 | 7 |
| 2 | 6 |
| 3 | 8 |
| 4 | 9 |
| 5 | 3 |
| 6 | 6 |
| 7 | 6 |
| 8 | 9 |
| 9 | 7 |

## Most common consecutive pairs

| Pair | Count |
|---|---:|
| 9 → 8 | 13 |
| 4 → 6 | 11 |
| 7 → 1 | 11 |
| 0 → 3 | 11 |
| 3 → 0 | 11 |
| 6 → 8 | 10 |
| 9 → 6 | 10 |
| 6 → 0 | 10 |
| 1 → 9 | 10 |
| 6 → 6 | 10 |

## Interpretation guardrails
- Each row is a historical observation, not a forecast.
- Do not treat streaks, frequencies, or conditional counts as evidence that an outcome is due.
- Random outcomes can remain unpredictable even when historical frequencies are uneven.

## Practice update — actual 10680 and target issue 20261130100010682

- Actual result for **10680: 3** (4:50 PM, green, Small). Dataset now contains **680** records through 10680.
- Earlier 10680 Top-3 forecast **3, 1, 5** = **Hit** (rank 1).
- Earlier 10681 forecast **3, 8, 1** remains **PENDING**; actual 10681 has not been supplied.
- Rolling digit frequencies through 10680:
  - Last 10: 3 (4x), 1 (2x), 0/5/8/9 (1x each).
  - Last 20: 3 (6x), 0/1 (3x each), 2/8 (2x each).
  - Last 30: 3 (8x), 1/6 (4x each), 0/2/7 (3x each).
  - Last 50: 3 (10x), 1 (8x), 0/6 (6x), 8 (5x).
  - Last 100: 3 (14x), 1 (13x), 6 (12x), 5 (11x).
  - Last 200: 3 (25x), 0/9 (24x each), 1/6/8 (22x each).
  - Full history leaders: 8 (77), 1/6 (74), 3 (73), 0/9 (71).
- Historical transitions after 3 (72 samples): 0 (11), 4/8 (9 each), 3 (8), 1 (7).
- **Practice ranking for 10682: 3 → 0 → 1.**
- Rationale: 3 is the strongest digit in recent windows; 0 leads historical transitions after 3 and is strong in the last 200; 1 is consistently strong across recent and full-history counts. Descriptive ranking only; no guarantee of future outcomes.
- Status: **PENDING**.

| Target issue | Prediction (Top 3) | Actual | Hit? | Notes |
|---|---|---|---|---|
| 20261130100010682 | 3, 0, 1 | Pending | Pending | Rolling windows + full history + transition after 3 |
