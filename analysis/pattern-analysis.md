# Automated Pattern Analysis

> Generated 2026-11-30T11:16:44.980700+00:00. Descriptive statistics only; historical patterns do not guarantee future outcomes.

## Dataset
- Records: **676**
- Issue range: 20261130100010001 to 20261130100010676
- Time range: **5:31 AM–4:46 PM**
- Missing issue ranges declared in source: **[]**

## Overall distribution
- Big: **346 (51.18%)**; Small: **330 (48.82%)**
- Odd: **341**; Even: **335**
- Mean: **4.5488**; Sum: **3075**; Shannon entropy: **3.3145 bits**

| Number | Count | Share |
|---:|---:|---:|
| 0 | 71 | 10.50% |
| 1 | 73 | 10.80% |
| 2 | 57 | 8.43% |
| 3 | 72 | 10.65% |
| 4 | 57 | 8.43% |
| 5 | 61 | 9.02% |
| 6 | 74 | 10.95% |
| 7 | 64 | 9.47% |
| 8 | 76 | 11.24% |
| 9 | 71 | 10.50% |

## Rolling windows

| Window | Big | Small |
|---:|---:|---:|
| 20 | 7 | 13 |
| 50 | 22 | 28 |
| 100 | 49 | 51 |

## Results historically following latest number (3)

Sample size: **71**

| Next number | Count |
|---:|---:|
| 0 | 11 |
| 1 | 6 |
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

## Practice update — target issue 20261130100010678

- Actual result for 10676: **3**. Prediction **3, 1, 6** = **Hit** (rank 1).
- Issue 10677 was not supplied yet; do not mark its provisional forecast as actual.
- Dataset current through **10676**; total **676** records.
- Last 10: 3 (4x), 0 (2x).
- Last 20: 3 (5x), 0/1/6 (3x each).
- Last 30: 3 (7x), 6/7 (4x each).
- Last 50: 3 (10x), 1 (7x), 0/6 (6x each).
- Last 100: 3/6 (14x), 1 (13x).
- Last 200: 0/9 (25x), 3 (24x), 6 (22x).
- Full-history leaders: 8 (76), 6 (74), 1 (73), 3 (72).
- After a 3 (71 samples): 0 (11), 4/8 (9 each), 3 (8).
- **Practice ranking for 10678: 3 → 6 → 0.**
- Status: **PENDING**. This ranking is based on the available dataset through 10676 only; issue 10677 is not yet known.

| Target issue | Prediction (Top 3) | Actual | Hit? | Notes |
|---|---|---|---|---|
| 20261130100010678 | 3, 6, 0 | Pending | Pending | Multi-window + full history + after-3 transition; 10677 result unavailable |
