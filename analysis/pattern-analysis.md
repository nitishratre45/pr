# Automated Pattern Analysis

> Generated 2026-11-30T11:13:23.445019+00:00. Descriptive statistics only; historical patterns do not guarantee future outcomes.

## Dataset
- Records: **672**
- Issue range: 20261130100010001 to 20261130100010672
- Time range: **5:31 AM–4:42 PM**
- Missing issue ranges declared in source: **[]**

## Overall distribution
- Big: **346 (51.49%)**; Small: **326 (48.51%)**
- Odd: **338**; Even: **334**
- Mean: **4.5655**; Sum: **3068**; Shannon entropy: **3.3149 bits**

| Number | Count | Share |
|---:|---:|---:|
| 0 | 70 | 10.42% |
| 1 | 72 | 10.71% |
| 2 | 57 | 8.48% |
| 3 | 70 | 10.42% |
| 4 | 57 | 8.48% |
| 5 | 61 | 9.08% |
| 6 | 74 | 11.01% |
| 7 | 64 | 9.52% |
| 8 | 76 | 11.31% |
| 9 | 71 | 10.57% |

## Rolling windows

| Window | Big | Small |
|---:|---:|---:|
| 20 | 9 | 11 |
| 50 | 24 | 26 |
| 100 | 52 | 48 |

## Results historically following latest number (9)

Sample size: **70**

| Next number | Count |
|---:|---:|
| 0 | 3 |
| 1 | 5 |
| 2 | 6 |
| 3 | 5 |
| 4 | 5 |
| 5 | 7 |
| 6 | 10 |
| 7 | 8 |
| 8 | 13 |
| 9 | 8 |

## Most common consecutive pairs

| Pair | Count |
|---|---:|
| 9 → 8 | 13 |
| 4 → 6 | 11 |
| 7 → 1 | 11 |
| 0 → 3 | 11 |
| 6 → 8 | 10 |
| 9 → 6 | 10 |
| 6 → 0 | 10 |
| 1 → 9 | 10 |
| 6 → 6 | 10 |
| 3 → 0 | 10 |

## Interpretation guardrails
- Each row is a historical observation, not a forecast.
- Do not treat streaks, frequencies, or conditional counts as evidence that an outcome is due.
- Random outcomes can remain unpredictable even when historical frequencies are uneven.

## Practice update — target issue 20261130100010673

- Actual result for 10672: **9**. Previous practice pick **3, 6, 0** = **Miss** (Top-3).
- Dataset checked through issue **10672**; total **672** records.
- Current last 10 leaders: 3 (3x), 0 (2x).
- Last 20: 3 (4x), 2/6/7 (3x each).
- Last 50: 3 (8x), 6 (7x), 1/9 (6x each).
- Last 100: 6 (14x), 3 (13x), 1 (12x).
- Last 200: 9 (26x), 0 (24x), 3 (23x).
- Full history leaders: 8 (76), 6 (74), 1 (72), 9 (71).
- After a 9, next-digit counts (70 samples): 8 (13), 6 (10), 7/9 (8 each), 5 (7).
- **Practice ranking for 10673: 3 → 6 → 8.** This combines recent-window strength, longer-window strength, full-history strength and the observed transition after 9.
- Status: **PENDING** — grade after actual result.

| Target issue | Prediction (Top 3) | Actual | Hit? | Notes |
|---|---|---|---|---|
| 20261130100010673 | 3, 6, 8 | Pending | Pending | Recent windows + longer windows + all-history + after-9 transition |
