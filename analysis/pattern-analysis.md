# Automated Pattern Analysis

> Generated 2026-11-30T11:26:55.551035+00:00. Descriptive statistics only; historical patterns do not guarantee future outcomes.

## Dataset
- Records: **686**
- Issue range: 20261130100010001 to 20261130100010686
- Time range: **5:31 AM–4:56 PM**
- Missing issue ranges declared in source: **[]**

## Overall distribution
- Big: **351 (51.17%)**; Small: **335 (48.83%)**
- Odd: **348**; Even: **338**
- Mean: **4.5481**; Sum: **3120**; Shannon entropy: **3.3141 bits**

| Number | Count | Share |
|---:|---:|---:|
| 0 | 71 | 10.35% |
| 1 | 75 | 10.93% |
| 2 | 58 | 8.45% |
| 3 | 74 | 10.79% |
| 4 | 57 | 8.31% |
| 5 | 63 | 9.18% |
| 6 | 74 | 10.79% |
| 7 | 64 | 9.33% |
| 8 | 78 | 11.37% |
| 9 | 72 | 10.50% |

## Rolling windows

| Window | Big | Small |
|---:|---:|---:|
| 20 | 7 | 13 |
| 50 | 22 | 28 |
| 100 | 48 | 52 |

## Results historically following latest number (2)

Sample size: **57**

| Next number | Count |
|---:|---:|
| 0 | 2 |
| 1 | 6 |
| 2 | 7 |
| 3 | 7 |
| 4 | 0 |
| 5 | 5 |
| 6 | 7 |
| 7 | 7 |
| 8 | 9 |
| 9 | 7 |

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

## Practice update — actual 10686 and refreshed target issue 20261130100010687

- Actual **10686: 2** (4:56 PM, red, Small). Dataset now contains **686** records through 10686.
- Earlier 10686 Top-3 forecast **3, 1, 5** = **Miss** (actual 2 outside Top-3).
- Refreshed rolling digit frequencies through 10686 (digit order 0–9):
  - Last 10: **0, 2, 1, 2, 0, 2, 0, 0, 2, 1**
  - Last 20: **2, 3, 2, 6, 0, 2, 0, 0, 3, 2**
  - Last 30: **3, 5, 3, 7, 0, 3, 3, 1, 3, 2**
  - Last 50: **6, 7, 4, 11, 0, 4, 5, 4, 5, 4**
  - Last 100: **9, 14, 9, 14, 6, 11, 12, 6, 8, 11**
  - Last 200: **24, 21, 13, 26, 16, 18, 20, 14, 23, 25**
  - Full history: **71, 75, 58, 74, 57, 63, 74, 64, 78, 72**
- Historical transitions after 2 (57 samples): 8 (9), 2/3/6/7/9 (7 each), 1 (6).
- **Refreshed practice ranking for 10687: 3 → 1 → 8.**
- Rationale: 3 leads the last 20/30/50/200 windows; 1 is tied-highest in last 100 and strong overall; 8 leads full history and is most frequent after 2. Descriptive ranking only, not a reliable prediction.
- Status: **PENDING**.

| Target issue | Prediction (Top 3) | Actual | Hit? | Notes |
|---|---|---|---|---|
| 20261130100010687 | 3, 1, 8 | 3 | Hit | Actual 3 matched Top-3 (rank 1) |

## Actual result update — issue 20261130100010687

- Actual **10687: 3** (4:57 PM, green, Small).
- Dataset now contains **687** records through 10687.
- Practice forecast **3 → 1 → 8** = **Hit, rank 1**.

## Practice forecast — target issue 20261130100010688

- Latest actual available: **10687 = 3**. Dataset contains **687** records through 10687.
- Rolling digit frequencies through 10687 (digit order 0–9):
  - Last 10: **0, 1, 1, 3, 0, 2, 0, 0, 2, 1**
  - Last 20: **2, 3, 2, 6, 0, 2, 0, 0, 3, 2**
  - Last 30: **3, 4, 3, 8, 0, 3, 3, 1, 3, 2**
  - Last 50: **6, 7, 4, 12, 0, 3, 5, 4, 5, 4**
  - Last 100: **9, 14, 9, 15, 5, 11, 12, 6, 8, 11**
  - Last 200: **24, 21, 13, 26, 16, 18, 20, 14, 23, 25**
  - Full history: **71, 75, 58, 75, 57, 63, 74, 64, 78, 72**
- Historical transitions after 3 (74 samples): 0 (11), 8 (10), 4 (9), 3 (8).
- **Practice ranking for 10688: 3 → 0 → 8.**
- Rationale: 3 leads recent windows; 0 is most frequent historical follower after 3 and strong in the last 200; 8 leads full history and is second-most frequent after 3. Descriptive ranking only; random outcomes are not reliably predictable.
- Status: **PENDING**.

| Target issue | Prediction (Top 3) | Actual | Hit? | Notes |
|---|---|---|---|---|
| 20261130100010688 | 3, 0, 8 | Pending | Pending | All-digit rolling windows + full history + transition after 3 |
