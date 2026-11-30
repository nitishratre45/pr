# Automated Pattern Analysis

> Generated 2026-11-30T11:12:13.052312+00:00. Descriptive statistics only; historical patterns do not guarantee future outcomes.

## Dataset
- Records: **671**
- Issue range: 20261130100010001 to 20261130100010671
- Time range: **5:31 AM–4:41 PM**
- Missing issue ranges declared in source: **[]**

## Overall distribution
- Big: **345 (51.42%)**; Small: **326 (48.58%)**
- Odd: **337**; Even: **334**
- Mean: **4.5589**; Sum: **3059**; Shannon entropy: **3.315 bits**

| Number | Count | Share |
|---:|---:|---:|
| 0 | 70 | 10.43% |
| 1 | 72 | 10.73% |
| 2 | 57 | 8.49% |
| 3 | 70 | 10.43% |
| 4 | 57 | 8.49% |
| 5 | 61 | 9.09% |
| 6 | 74 | 11.03% |
| 7 | 64 | 9.54% |
| 8 | 76 | 11.33% |
| 9 | 70 | 10.43% |

## Rolling windows

| Window | Big | Small |
|---:|---:|---:|
| 20 | 9 | 11 |
| 50 | 24 | 26 |
| 100 | 52 | 48 |

## Results historically following latest number (3)

Sample size: **69**

| Next number | Count |
|---:|---:|
| 0 | 10 |
| 1 | 6 |
| 2 | 6 |
| 3 | 8 |
| 4 | 9 |
| 5 | 3 |
| 6 | 6 |
| 7 | 6 |
| 8 | 9 |
| 9 | 6 |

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

---

## Practice update — target issue 20261130100010672

- Dataset refreshed through issue **20261130100010671** (671 records).
- Latest observed sequence: **2 → 0 → 3**.
- Top digits by window:
  - Last 10: 3 (3x), then 0 and 2 (2x each).
  - Last 20: 3 and 6 (4x each), then 2 and 7 (3x each).
  - Last 50: 3 (8x), 6 (7x), 1 (6x).
  - Last 100: 6 (14x), 3 (13x), 1 (12x).
  - Last 200: 9 (25x), 0 (24x), 3 (23x).
- Full history leaders: 8 (76), 6 (74), 1 (72).
- After a historical 3, next-digit counts (69 samples): 0 (10), 4 (9), 8 (9), 3 (8); this is descriptive, not predictive proof.
- Exact prior context 2→0→3 has no historical matching sample, so order-3 transition evidence is unavailable.
- **Practice ranking for 10672: 3 → 6 → 0.**
- Status: **PENDING** — grade only after actual result is provided.

| Target issue | Prediction (Top 3) | Actual | Hit? | Notes |
|---|---|---|---|---|
| 20261130100010672 | 3, 6, 0 | Pending | Pending | Multiple windows + first-order transition; exact 2→0→3 context unseen |

> This is a practice ranking, not a calibrated probability or guarantee. Historical draws may be independent.
