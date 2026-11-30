# Automated Pattern Analysis

> Generated 2026-11-30T11:24:33.030988+00:00. Descriptive statistics only; historical patterns do not guarantee future outcomes.

## Dataset
- Records: **684**
- Issue range: 20261130100010001 to 20261130100010684
- Time range: **5:31 AM–4:54 PM**
- Missing issue ranges declared in source: **[]**

## Overall distribution
- Big: **350 (51.17%)**; Small: **334 (48.83%)**
- Odd: **347**; Even: **337**
- Mean: **4.5512**; Sum: **3113**; Shannon entropy: **3.3135 bits**

| Number | Count | Share |
|---:|---:|---:|
| 0 | 71 | 10.38% |
| 1 | 75 | 10.96% |
| 2 | 57 | 8.33% |
| 3 | 74 | 10.82% |
| 4 | 57 | 8.33% |
| 5 | 62 | 9.06% |
| 6 | 74 | 10.82% |
| 7 | 64 | 9.36% |
| 8 | 78 | 11.40% |
| 9 | 72 | 10.53% |

## Rolling windows

| Window | Big | Small |
|---:|---:|---:|
| 20 | 6 | 14 |
| 50 | 22 | 28 |
| 100 | 49 | 51 |

## Results historically following latest number (3)

Sample size: **73**

| Next number | Count |
|---:|---:|
| 0 | 11 |
| 1 | 7 |
| 2 | 6 |
| 3 | 8 |
| 4 | 9 |
| 5 | 3 |
| 6 | 6 |
| 7 | 6 |
| 8 | 10 |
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

## Practice update — actuals 10683–10684 and target issue 20261130100010685

- Actual **10683: 1** (4:53 PM, green, Small). Previous Top-3 **3, 1, 0** = **Hit, rank 2**.
- Actual **10684: 3** (4:54 PM, green, Small). Previous Top-3 **8, 3, 6** = **Hit, rank 2**.
- Dataset now contains **684** records through 10684.
- Rolling digit frequencies through 10684 (digit order 0–9):
  - Last 10: **0, 3, 0, 3, 0, 1, 0, 0, 2, 1**
  - Last 20: **3, 3, 1, 7, 0, 1, 0, 0, 3, 2**
  - Last 30: **3, 5, 2, 7, 0, 2, 3, 3, 3, 2**
  - Last 50: **6, 8, 3, 11, 0, 3, 6, 4, 5, 4**
  - Last 100: **9, 14, 8, 14, 6, 10, 12, 7, 9, 11**
  - Last 200: **24, 22, 12, 26, 16, 17, 20, 15, 23, 25**
  - Full history: **71, 75, 57, 74, 57, 62, 74, 64, 78, 72**
- Historical transitions after 3 (73 samples): 0 (11), 8 (10), 4 (9), 3 (8).
- **Practice ranking for 10685: 3 → 1 → 8.**
- Rationale: 3 leads the last 20/30/50/200 windows; 1 is tied-highest in the last 100 and strong in the last 50/full history; 8 leads full history and is second after 3. Historical ranking only; outcomes remain random and not reliably predictable.
- Status: **PENDING**.

| Target issue | Prediction (Top 3) | Actual | Hit? | Notes |
|---|---|---|---|---|
| 20261130100010685 | 3, 1, 8 | Pending | Pending | All-digit rolling windows + full history + transition after 3 |
