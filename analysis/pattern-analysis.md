# Automated Pattern Analysis

> Generated 2026-11-30T11:18:23.798663+00:00. Descriptive statistics only; historical patterns do not guarantee future outcomes.

## Dataset
- Records: **678**
- Issue range: 20261130100010001 to 20261130100010678
- Time range: **5:31 AM–4:48 PM**
- Missing issue ranges declared in source: **[]**

## Overall distribution
- Big: **347 (51.18%)**; Small: **331 (48.82%)**
- Odd: **343**; Even: **335**
- Mean: **4.5442**; Sum: **3081**; Shannon entropy: **3.3145 bits**

| Number | Count | Share |
|---:|---:|---:|
| 0 | 71 | 10.47% |
| 1 | 74 | 10.91% |
| 2 | 57 | 8.41% |
| 3 | 72 | 10.62% |
| 4 | 57 | 8.41% |
| 5 | 62 | 9.14% |
| 6 | 74 | 10.91% |
| 7 | 64 | 9.44% |
| 8 | 76 | 11.21% |
| 9 | 71 | 10.47% |

## Rolling windows

| Window | Big | Small |
|---:|---:|---:|
| 20 | 7 | 13 |
| 50 | 22 | 28 |
| 100 | 49 | 51 |

## Results historically following latest number (5)

Sample size: **61**

| Next number | Count |
|---:|---:|
| 0 | 8 |
| 1 | 9 |
| 2 | 4 |
| 3 | 1 |
| 4 | 8 |
| 5 | 9 |
| 6 | 5 |
| 7 | 6 |
| 8 | 6 |
| 9 | 5 |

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

## Practice update — actual 10678 and target issue 20261130100010680

- Actual result for **10678: 5** (4:48 PM, green-violet, Big). Dataset now contains **678** records through 10678.
- The earlier 10679 Top-3 forecast **3, 1, 6** remains pending; no actual 10679 result has been supplied.
- Rolling digit frequencies (through 10678):
  - Last 10: 3 (3x), 0/1 (2x each).
  - Last 20: 3 (5x), 0/1/6 (3x each).
  - Last 30: 3 (7x), 1/6 (4x each).
  - Last 50: 3 (9x), 1 (8x), 0/6 (6x each).
  - Last 100: 3 (14x), 1/6 (13x each), 5 (11x).
  - Last 200: 9 (25x), 0/3 (24x each), 1/6 (22x each).
  - Full history leaders: 8 (76), 1/6 (74), 3 (72), 0/9 (71).
- Historical transitions after 5 (61 samples): 1 and 5 (9 each), 0 and 4 (8 each), 7 (6).
- **Practice ranking for 10680: 3 → 1 → 5.**
- Rationale: 3 leads recent windows; 1 remains strong across recent and full-history windows and is prominent after 5; 5 is included based on transition counts after 5. These are descriptive historical rankings, not reliable predictions.
- Status: **PENDING**.

| Target issue | Prediction (Top 3) | Actual | Hit? | Notes |
|---|---|---|---|---|
| 20261130100010680 | 3, 1, 5 | Pending | Pending | Rolling windows + full history + transition after 5 |
