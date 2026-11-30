# Automated Pattern Analysis

> Generated 2026-11-30T11:29:10.462246+00:00. Descriptive statistics only; historical patterns do not guarantee future outcomes.

## Dataset
- Records: **688**
- Issue range: 20261130100010001 to 20261130100010688
- Time range: **5:31 AM–4:58 PM**
- Missing issue ranges declared in source: **[]**

## Overall distribution
- Big: **351 (51.02%)**; Small: **337 (48.98%)**
- Odd: **349**; Even: **339**
- Mean: **4.5392**; Sum: **3123**; Shannon entropy: **3.3138 bits**

| Number | Count | Share |
|---:|---:|---:|
| 0 | 72 | 10.47% |
| 1 | 75 | 10.90% |
| 2 | 58 | 8.43% |
| 3 | 75 | 10.90% |
| 4 | 57 | 8.28% |
| 5 | 63 | 9.16% |
| 6 | 74 | 10.76% |
| 7 | 64 | 9.30% |
| 8 | 78 | 11.34% |
| 9 | 72 | 10.47% |

## Rolling windows

| Window | Big | Small |
|---:|---:|---:|
| 20 | 6 | 14 |
| 50 | 21 | 29 |
| 100 | 48 | 52 |

## Results historically following latest number (0)

Sample size: **71**

| Next number | Count |
|---:|---:|
| 0 | 9 |
| 1 | 9 |
| 2 | 5 |
| 3 | 11 |
| 4 | 7 |
| 5 | 8 |
| 6 | 5 |
| 7 | 7 |
| 8 | 5 |
| 9 | 5 |

## Most common consecutive pairs

| Pair | Count |
|---|---:|
| 9 → 8 | 13 |
| 3 → 0 | 12 |
| 4 → 6 | 11 |
| 7 → 1 | 11 |
| 0 → 3 | 11 |
| 1 → 3 | 11 |
| 3 → 8 | 10 |
| 6 → 8 | 10 |
| 9 → 6 | 10 |
| 6 → 0 | 10 |

## Interpretation guardrails
- Each row is a historical observation, not a forecast.
- Do not treat streaks, frequencies, or conditional counts as evidence that an outcome is due.
- Random outcomes can remain unpredictable even when historical frequencies are uneven.

## Practice forecast — target issue 20261130100010689

- Actual **10688: 0** (4:58 PM, red-violet, Small). Dataset now contains **688** records through 10688.
- Previous 10688 Top-3 **3, 0, 8** = **Hit, rank 2**.
- Rolling digit frequencies through 10688 (digit order 0–9):
  - Last 10: **1, 1, 1, 3, 0, 1, 0, 0, 2, 1**
  - Last 20: **3, 3, 2, 6, 0, 2, 0, 0, 2, 2**
  - Last 30: **4, 4, 3, 8, 0, 2, 3, 1, 3, 2**
  - Last 50: **7, 6, 4, 12, 0, 3, 5, 4, 5, 4**
  - Last 100: **9, 14, 9, 15, 5, 11, 12, 6, 8, 11**
  - Last 200: **25, 21, 13, 25, 16, 18, 20, 14, 23, 25**
  - Full history: **72, 75, 58, 75, 57, 63, 74, 64, 78, 72**
- Historical transitions after 0 (71 samples): 3 (11), 0/1 (9 each), 5 (8).
- **Practice ranking for 10689: 3 → 1 → 0.**
- Rationale: 3 leads recent windows and after-0 transitions; 1 is consistently high in last 50/100 and overall; 0 is tied-highest after 0 and strongest in last-200/full-history context. Descriptive ranking only; random outcomes are not reliably predictable.
- Status: **PENDING**.

| Target issue | Prediction (Top 3) | Actual | Hit? | Notes |
|---|---|---|---|---|
| 20261130100010689 | 3, 1, 0 | 2 | Miss | Actual 2 was outside Top-3 |

## Actual result update — issue 20261130100010689

- Actual **10689: 2** (4:59 PM, red, Small).
- Dataset now contains **689** records through 10689.
- Practice forecast **3 → 1 → 0** = **Miss** (actual 2 was outside Top-3).


## Actual result update — issues 20261130100010690–20261130100010692

- Actual **10690: 5** (5:00 PM, green-violet, Big).
- Actual **10691: 4** (5:01 PM, red, Small).
- Actual **10692: 7** (5:02 PM, green, Big).
- Dataset now contains **692** records through **10692**.
- No pending practice forecast was graded by this update.
