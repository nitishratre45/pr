#!/usr/bin/env python3
"""Merge date-wise record files into data/all.json and rebuild analytics."""
import json, math
from collections import Counter, defaultdict
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RECORDS_DIR = ROOT / "data" / "records"
ALL_DATA = ROOT / "data" / "all.json"
OUT_JSON = ROOT / "analysis" / "summary.json"
OUT_MD = ROOT / "analysis" / "pattern-analysis.md"

def load_all_records():
    files = sorted(RECORDS_DIR.glob("*.json"))
    if not files:
        raise SystemExit("No date-wise JSON files found in data/records/")
    records = []
    missing_by_date = {}
    source_files = []
    for path in files:
        daily = json.loads(path.read_text(encoding="utf-8"))
        daily_records = daily.get("records")
        if not isinstance(daily_records, list):
            raise SystemExit(f"Invalid records array in {path}")
        date = daily.get("metadata", {}).get("date", path.stem)
        source_files.append(path.relative_to(ROOT).as_posix())
        missing_by_date[date] = daily.get("metadata", {}).get("missingIssueRanges", [])
        declared = daily.get("metadata", {}).get("collectedRecords")
        if declared is not None and declared != len(daily_records):
            raise SystemExit(f"Record count mismatch in {path}: metadata={declared}, actual={len(daily_records)}")
        records.extend(daily_records)

    records.sort(key=lambda r: r["issueNumber"])
    ids = [r["issueNumber"] for r in records]
    if len(ids) != len(set(ids)):
        raise SystemExit("Duplicate issueNumber detected across date files")
    metadata = {
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "dateCount": len(files),
        "sourceFiles": source_files,
        "collectedRecords": len(records),
        "totalCount": len(records),
        "issueRange": {"first": ids[0], "last": ids[-1]} if ids else {},
        "sortOrder": "ascending",
        "missingIssueRanges": missing_by_date,
    }
    if not records:
        raise SystemExit("Combined dataset is empty")
    ALL_DATA.write_text(
        json.dumps({"metadata": metadata, "records": records}, indent=2, ensure_ascii=False) + "\\n",
        encoding="utf-8",
    )
    return {"metadata": metadata}, records


def main():
    payload, records = load_all_records()
    if not records:
        raise SystemExit("Dataset is empty")
    ids = [r["issueNumber"] for r in records]
    if len(ids) != len(set(ids)):
        raise SystemExit("Duplicate issueNumber detected")
    for r in records:
        n = r["number"]
        if not isinstance(n, int) or not 0 <= n <= 9:
            raise SystemExit(f"Invalid number in {r['issueNumber']}")
        expected = "Small" if n <= 4 else "Big"
        if r.get("bigSmall") != expected:
            raise SystemExit(f"Big/Small mismatch in {r['issueNumber']}")
        color = "red,violet" if n == 0 else "green,violet" if n == 5 else "green" if n % 2 else "red"
        if r.get("color") != color:
            raise SystemExit(f"Color mismatch in {r['issueNumber']}")
    nums = [r["number"] for r in records]
    freq = Counter(nums)
    big = sum(n >= 5 for n in nums)
    small = len(nums) - big
    odd = sum(n % 2 for n in nums)
    even = len(nums) - odd
    pairs = Counter(zip(nums, nums[1:]))
    transitions = defaultdict(Counter)
    for a, b in zip(nums, nums[1:]):
        transitions[a][b] += 1
    last = nums[-1]
    after = transitions[last]
    recent = {}
    for window in (20, 50, 100):
        chunk = nums[-window:]
        b = sum(n >= 5 for n in chunk)
        recent[str(window)] = {"count": len(chunk), "big": b, "small": len(chunk)-b,
                               "frequency": {str(n): chunk.count(n) for n in range(10)}}
    entropy = -sum((v/len(nums))*math.log2(v/len(nums)) for v in freq.values() if v)
    summary = {
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "recordCount": len(records), "firstIssue": ids[0], "lastIssue": ids[-1],
        "firstTime": records[0].get("time"), "lastTime": records[-1].get("time"),
        "missingIssueRanges": payload.get("metadata", {}).get("missingIssueRanges", []),
        "mean": round(sum(nums)/len(nums), 4), "sum": sum(nums),
        "big": big, "small": small, "odd": odd, "even": even,
        "bigPct": round(big/len(nums)*100, 2), "smallPct": round(small/len(nums)*100, 2),
        "frequency": {str(n): freq[n] for n in range(10)},
        "entropyBits": round(entropy, 4), "recent": recent,
        "latest": records[-1], "afterLatestNumber": {
            "number": last, "sampleSize": sum(after.values()),
            "frequency": {str(n): after[n] for n in range(10)}
        },
        "topPairs": [{"from": a, "to": b, "count": c} for (a,b),c in pairs.most_common(10)],
        "bigSmallTransitions": {"Big": {"Big": 0, "Small": 0}, "Small": {"Big": 0, "Small": 0}}
    }
    for a,b in zip(records, records[1:]):
        summary["bigSmallTransitions"][a["bigSmall"]][b["bigSmall"]] += 1
    OUT_JSON.write_text(json.dumps(summary, indent=2, ensure_ascii=False)+"\n", encoding="utf-8")
    lines = [
        "# Automated Pattern Analysis", "",
        f"> Generated {summary['generatedAt']}. Descriptive statistics only; historical patterns do not guarantee future outcomes.", "",
        "## Dataset", f"- Records: **{len(records)}**",
        f"- Issue range: {ids[0]} to {ids[-1]}",
        f"- Time range: **{records[0].get('time')}–{records[-1].get('time')}**",
        f"- Missing issue ranges declared in source: **{payload.get('metadata', {}).get('missingIssueRanges', [])}**", "",
        "## Overall distribution", f"- Big: **{big} ({summary['bigPct']}%)**; Small: **{small} ({summary['smallPct']}%)**",
        f"- Odd: **{odd}**; Even: **{even}**",
        f"- Mean: **{summary['mean']}**; Sum: **{sum(nums)}**; Shannon entropy: **{summary['entropyBits']} bits**", "",
        "| Number | Count | Share |", "|---:|---:|---:|"
    ]
    lines += [f"| {n} | {freq[n]} | {freq[n]/len(nums)*100:.2f}% |" for n in range(10)]
    lines += ["", "## Rolling windows", "", "| Window | Big | Small |", "|---:|---:|---:|"]
    lines += [f"| {w} | {v['big']} | {v['small']} |" for w,v in recent.items()]
    lines += ["", f"## Results historically following latest number ({last})", "",
              f"Sample size: **{summary['afterLatestNumber']['sampleSize']}**", "",
              "| Next number | Count |", "|---:|---:|"]
    lines += [f"| {n} | {after[n]} |" for n in range(10)]
    lines += ["", "## Most common consecutive pairs", "", "| Pair | Count |", "|---|---:|"]
    lines += [f"| {a} → {b} | {c} |" for (a,b),c in pairs.most_common(10)]
    lines += ["", "## Interpretation guardrails", "- Each row is a historical observation, not a forecast.",
              "- Do not treat streaks, frequencies, or conditional counts as evidence that an outcome is due.",
              "- Random outcomes can remain unpredictable even when historical frequencies are uneven.", ""]
    OUT_MD.write_text("\n".join(lines), encoding="utf-8")
    print(f"Analyzed {len(records)} records; latest issue {ids[-1]}")

if __name__ == "__main__":
    main()
