# Automated Pattern Analysis

> Generated 2026-11-30T11:23:09.544752+00:00. Descriptive statistics only; historical patterns do not guarantee future outcomes.

## Dataset
- Records: **682**
- Issue range: 20261130100010001 to 20261130100010682
- Time range: **5:31 AM–4:52 PM**
- Missing issue ranges declared in source: **[]**

## Overall distribution
- Big: **350 (51.32%)**; Small: **332 (48.68%)**
- Odd: **345**; Even: **337**
- Mean: **4.5587**; Sum: **3109**; Shannon entropy: **3.3138 bits**

| Number | Count | Share |
|---:|---:|---:|
| 0 | 71 | 10.41% |
| 1 | 74 | 10.85% |
| 2 | 57 | 8.36% |
| 3 | 73 | 10.70% |
| 4 | 57 | 8.36% |
| 5 | 62 | 9.09% |
| 6 | 74 | 10.85% |
| 7 | 64 | 9.38% |
| 8 | 78 | 11.44% |
| 9 | 72 | 10.56% |

## Rolling windows

| Window | Big | Small |
|---:|---:|---:|
| 20 | 7 | 13 |
| 50 | 23 | 27 |
| 100 | 50 | 50 |

## Results historically following latest number (9)

Sample size: **71**

| Next number | Count |
|---:|---:|
| 0 | 3 |
| 1 | 5 |
| 2 | 6 |
| 3 | 6 |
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

## Practice update — actual 10682 and target issue 20261130100010684

- Actual result for **10682: 9** (4:52 PM, green, Big). Dataset now contains **682** records through 10682.
- Earlier 10683 Top-3 forecast **3, 1, 0** = **Miss** (actual 9 outside Top-3).
- Actual 10683 has not been supplied; it is not inferred. Forecast for 10684 is based on data through 10682.
- Rolling digit frequencies through 10682 (digit order 0–9):
  - Last 10: **1, 2, 0, 3, 0, 1, 0, 0, 2, 1**
  - Last 20: **3, 3, 1, 6, 0, 1, 1, 0, 3, 2**
  - Last 30: **3, 4, 3, 7, 0, 2, 3, 3, 3, 2**
  - Last 50: **6, 8, 3, 10, 0, 4, 6, 4, 5, 4**
  - Last 100: **10, 13, 8, 13, 6, 11, 12, 7, 9, 11**
  - Last 200: **24, 22, 13, 25, 16, 17, 20, 15, 23, 25**
  - Full history: **71, 74, 57, 73, 57, 62, 74, 64, 78, 72**
- Historical transitions after 9 (71 samples): 8 (13), 6 (10), 7/9 (8 each), 5 (7).
- **Practice ranking for 10684: 8 → 3 → 6.**
- Rationale: 8 leads full history and transitions after 9; 3 leads recent windows; 6 is strong in 50/100/full-history windows and after-9 transitions. Descriptive ranking only; random outcomes are not reliably predictable.
- Status: **PENDING**.

| Target issue | Prediction (Top 3) | Actual | Hit? | Notes |
|---|---|---|---|---|
| 20261130100010684 | 8, 3, 6 | Pending | Pending | All-digit rolling windows + full history + transition after 9 |
