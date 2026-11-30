# Automated Pattern Analysis

> Generated 2026-11-30T11:22:17.664320+00:00. Descriptive statistics only; historical patterns do not guarantee future outcomes.

## Dataset
- Records: **681**
- Issue range: 20261130100010001 to 20261130100010681
- Time range: **5:31 AM–4:51 PM**
- Missing issue ranges declared in source: **[]**

## Overall distribution
- Big: **349 (51.25%)**; Small: **332 (48.75%)**
- Odd: **344**; Even: **337**
- Mean: **4.5521**; Sum: **3100**; Shannon entropy: **3.3139 bits**

| Number | Count | Share |
|---:|---:|---:|
| 0 | 71 | 10.43% |
| 1 | 74 | 10.87% |
| 2 | 57 | 8.37% |
| 3 | 73 | 10.72% |
| 4 | 57 | 8.37% |
| 5 | 62 | 9.10% |
| 6 | 74 | 10.87% |
| 7 | 64 | 9.40% |
| 8 | 78 | 11.45% |
| 9 | 71 | 10.43% |

## Rolling windows

| Window | Big | Small |
|---:|---:|---:|
| 20 | 6 | 14 |
| 50 | 23 | 27 |
| 100 | 49 | 51 |

## Results historically following latest number (8)

Sample size: **77**

| Next number | Count |
|---:|---:|
| 0 | 9 |
| 1 | 7 |
| 2 | 6 |
| 3 | 8 |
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
| 3 → 8 | 10 |
| 6 → 8 | 10 |
| 9 → 6 | 10 |
| 6 → 0 | 10 |
| 1 → 9 | 10 |

## Interpretation guardrails
- Each row is a historical observation, not a forecast.
- Do not treat streaks, frequencies, or conditional counts as evidence that an outcome is due.
- Random outcomes can remain unpredictable even when historical frequencies are uneven.

## Practice update — actual 10681 and target issue 20261130100010683

- Actual result for **10681: 8** (4:51 PM, red, Big). Dataset now contains **681** records through 10681.
- Earlier 10681 Top-3 forecast **3, 8, 1** = **Hit** (rank 2).
- Actual result for **10682 has not been supplied**; it is not inferred or added. Forecast for 10683 is based on records through 10681.
- Rolling digit frequencies through 10681 (digit order 0–9):
  - Last 10: **1, 2, 0, 3, 0, 1, 0, 0, 2, 1**
  - Last 20: **3, 3, 2, 6, 0, 1, 1, 0, 3, 1**
  - Last 30: **3, 4, 3, 7, 0, 2, 4, 3, 3, 1**
  - Last 50: **6, 8, 3, 10, 0, 4, 6, 4, 6, 3**
  - Last 100: **10, 13, 8, 14, 6, 11, 12, 7, 9, 10**
  - Last 200: **24, 22, 13, 25, 16, 17, 21, 15, 23, 24**
  - Full history: **71, 74, 57, 73, 57, 62, 74, 64, 78, 71**
- Historical transitions after 8 (77 samples): 0, 4, 8 (9 each); 5, 6 (8 each).
- **Practice ranking for 10683: 3 → 1 → 0.**
- Rationale: 3 leads recent windows; 1 is strong in last 50/100 and full history; 0 is tied-highest after 8 and ranks well in the 200-window. This is a descriptive ranking only, not a reliable prediction.
- Status: **PENDING**.

| Target issue | Prediction (Top 3) | Actual | Hit? | Notes |
|---|---|---|---|---|
| 20261130100010683 | 3, 1, 0 | Pending | Pending | All-digit rolling windows + full history + transition after 8 |
