# Automated Pattern Analysis

> Generated 2026-11-30T11:25:46.970005+00:00. Descriptive statistics only; historical patterns do not guarantee future outcomes.

## Dataset
- Records: **685**
- Issue range: 20261130100010001 to 20261130100010685
- Time range: **5:31 AM–4:55 PM**
- Missing issue ranges declared in source: **[]**

## Overall distribution
- Big: **351 (51.24%)**; Small: **334 (48.76%)**
- Odd: **348**; Even: **337**
- Mean: **4.5518**; Sum: **3118**; Shannon entropy: **3.3137 bits**

| Number | Count | Share |
|---:|---:|---:|
| 0 | 71 | 10.36% |
| 1 | 75 | 10.95% |
| 2 | 57 | 8.32% |
| 3 | 74 | 10.80% |
| 4 | 57 | 8.32% |
| 5 | 63 | 9.20% |
| 6 | 74 | 10.80% |
| 7 | 64 | 9.34% |
| 8 | 78 | 11.39% |
| 9 | 72 | 10.51% |

## Rolling windows

| Window | Big | Small |
|---:|---:|---:|
| 20 | 7 | 13 |
| 50 | 23 | 27 |
| 100 | 49 | 51 |

## Results historically following latest number (5)

Sample size: **62**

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
| 8 | 7 |
| 9 | 5 |

## Most common consecutive pairs

| Pair | Count |
|---|---:|
| 9 → 8 | 13 |
| 4 → 6 | 11 |
| 7 → 1 | 11 |
| 0 → 3 | 11 |
| 1 → 3 | 11 |
| 3 → 0 | 11 |
| 3 → 8 | 10 |
| 6 → 8 | 10 |
| 9 → 6 | 10 |
| 6 → 0 | 10 |

## Interpretation guardrails
- Each row is a historical observation, not a forecast.
- Do not treat streaks, frequencies, or conditional counts as evidence that an outcome is due.
- Random outcomes can remain unpredictable even when historical frequencies are uneven.

## Practice update — actual 10685 and targets 10686–10687

- Actual **10685: 5** (4:55 PM, green-violet, Big). Dataset now contains **685** records through 10685.
- Earlier 10685 Top-3 forecast **3, 1, 8** = **Miss** (actual 5 outside Top-3).
- Rolling digit frequencies through 10685 (digit order 0–9):
  - Last 10: **0, 2, 0, 3, 0, 2, 0, 0, 2, 1**
  - Last 20: **3, 3, 1, 6, 0, 2, 0, 0, 3, 2**
  - Last 30: **3, 5, 2, 7, 0, 3, 3, 2, 3, 2**
  - Last 50: **6, 7, 3, 11, 0, 4, 6, 4, 5, 4**
  - Last 100: **9, 14, 8, 14, 6, 11, 12, 6, 9, 11**
  - Last 200: **24, 21, 12, 26, 16, 18, 20, 15, 23, 25**
  - Full history: **71, 75, 57, 74, 57, 63, 74, 64, 78, 72**
- Historical transitions after 5 (62 samples): 1 and 5 (9 each), 0 and 4 (8 each), 8 (7).
- **Practice ranking for 10686: 3 → 1 → 5.**
- **Practice ranking for 10687: 3 → 1 → 5.** Same ranking because no intervening actual for 10686 is available; do not fabricate a sequential update.
- Rationale: 3 leads several recent windows; 1 is strong in recent/full history; 5 is included because it is among the most frequent historical followers of 5. Descriptive ranking only; random outcomes are not reliably predictable.
- Both targets: **PENDING**.

| Target issue | Prediction (Top 3) | Actual | Hit? | Notes |
|---|---|---|---|---|
| 20261130100010686 | 3, 1, 5 | Pending | Pending | All-digit rolling windows + full history + transition after 5 |
| 20261130100010687 | 3, 1, 5 | Pending | Pending | Same known dataset; 10686 actual not yet available |
