# Automated Pattern Analysis

> Generated 2026-11-30T11:19:33.397664+00:00. Descriptive statistics only; historical patterns do not guarantee future outcomes.

## Dataset
- Records: **679**
- Issue range: 20261130100010001 to 20261130100010679
- Time range: **5:31 AM–4:49 PM**
- Missing issue ranges declared in source: **[]**

## Overall distribution
- Big: **348 (51.25%)**; Small: **331 (48.75%)**
- Odd: **343**; Even: **336**
- Mean: **4.5493**; Sum: **3089**; Shannon entropy: **3.3143 bits**

| Number | Count | Share |
|---:|---:|---:|
| 0 | 71 | 10.46% |
| 1 | 74 | 10.90% |
| 2 | 57 | 8.39% |
| 3 | 72 | 10.60% |
| 4 | 57 | 8.39% |
| 5 | 62 | 9.13% |
| 6 | 74 | 10.90% |
| 7 | 64 | 9.43% |
| 8 | 77 | 11.34% |
| 9 | 71 | 10.46% |

## Rolling windows

| Window | Big | Small |
|---:|---:|---:|
| 20 | 7 | 13 |
| 50 | 23 | 27 |
| 100 | 50 | 50 |

## Results historically following latest number (8)

Sample size: **76**

| Next number | Count |
|---:|---:|
| 0 | 9 |
| 1 | 7 |
| 2 | 6 |
| 3 | 7 |
| 4 | 9 |
| 5 | 8 |
| 6 | 8 |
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

## Practice update — actual 10679 and target issue 20261130100010681

- Actual result for **10679: 8** (4:49 PM, red, Big). Dataset now contains **679** records through 10679.
- Earlier 10679 Top-3 forecast **3, 1, 6** = **Miss** (actual 8 was outside Top-3).
- Earlier 10680 forecast **3, 1, 5** remains **PENDING**; actual 10680 has not been supplied.
- Rolling digit frequencies through 10679:
  - Last 10: 3 (3x), 0/1 (2x each).
  - Last 20: 3 (5x), 0/1 (3x each), 2/6/8 (2x each).
  - Last 30: 3 (7x), 1/6 (4x each), 0/2/7/8 (3x each).
  - Last 50: 3 (9x), 1 (8x), 0/6 (6x), 8 (5x).
  - Last 100: 1/3/6 (13x each), 5 (11x).
  - Last 200: 9 (25x), 0 (24x), 3 (24x), 1/6/8 (22x each).
  - Full history leaders: 8 (77), 1/6 (74), 3 (72), 0/9 (71).
- Historical transitions after 8 (76 samples): 0, 4, 8 (9 each), then 5/6 (8 each).
- **Practice ranking for 10681: 3 → 8 → 1.**
- Rationale: 3 remains strongest across recent windows; 8 leads full history and is tied-highest after 8; 1 remains strong in recent windows. This is a descriptive ranking only, not a reliable prediction.
- Status: **PENDING**.

| Target issue | Prediction (Top 3) | Actual | Hit? | Notes |
|---|---|---|---|---|
| 20261130100010681 | 3, 8, 1 | Pending | Pending | Rolling windows + full history + transition after 8 |
