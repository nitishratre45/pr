# Automated Pattern Analysis

> Generated 2026-11-30T11:17:36.360809+00:00. Descriptive statistics only; historical patterns do not guarantee future outcomes.

## Dataset
- Records: **677**
- Issue range: 20261130100010001 to 20261130100010677
- Time range: **5:31 AM–4:47 PM**
- Missing issue ranges declared in source: **[]**

## Overall distribution
- Big: **346 (51.11%)**; Small: **331 (48.89%)**
- Odd: **342**; Even: **335**
- Mean: **4.5436**; Sum: **3076**; Shannon entropy: **3.3143 bits**

| Number | Count | Share |
|---:|---:|---:|
| 0 | 71 | 10.49% |
| 1 | 74 | 10.93% |
| 2 | 57 | 8.42% |
| 3 | 72 | 10.64% |
| 4 | 57 | 8.42% |
| 5 | 61 | 9.01% |
| 6 | 74 | 10.93% |
| 7 | 64 | 9.45% |
| 8 | 76 | 11.23% |
| 9 | 71 | 10.49% |

## Rolling windows

| Window | Big | Small |
|---:|---:|---:|
| 20 | 7 | 13 |
| 50 | 22 | 28 |
| 100 | 48 | 52 |

## Results historically following latest number (1)

Sample size: **73**

| Next number | Count |
|---:|---:|
| 0 | 9 |
| 1 | 9 |
| 2 | 4 |
| 3 | 10 |
| 4 | 5 |
| 5 | 7 |
| 6 | 6 |
| 7 | 8 |
| 8 | 5 |
| 9 | 10 |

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

## Practice update — target issue 20261130100010679

- Actual result for 10677: **1**. The provisional 10677 forecast **6, 3, 0** did not include 1 = **Miss** (Top-3).
- Issue **10678 has not been provided**; it is not inferred or added to the dataset. Forecast below is based on available records through 10677 only.
- Dataset through **10677**; total **677** records.
- Last 10: 3 (3x), 0/1 (2x each).
- Last 20: 3 (5x), 0/1/6 (3x each).
- Last 30: 3 (7x), 1/6/7 (4x each).
- Last 50: 3 (9x), 1 (8x), 0/6 (6x).
- Last 100: 1/3 (14x), 6 (13x).
- Last 200: 9 (25x), 0/3 (24x).
- Full history: 8 (76), 1/6 (74), 3 (72), 0/9 (71).
- After 1 (73 samples): 3/9 (10 each), 0/1 (9 each), 7 (8).
- **Practice ranking for 10679: 3 → 1 → 6.**
- Status: **PENDING**. Missing 10678 means this is not a consecutive-step forecast and cannot use that outcome.

| Target issue | Prediction (Top 3) | Actual | Hit? | Notes |
|---|---|---|---|---|
| 20261130100010679 | 3, 1, 6 | Pending | Pending | Multi-window + full history + after-1 transition; issue 10678 missing |
