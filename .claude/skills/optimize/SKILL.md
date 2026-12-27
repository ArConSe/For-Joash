---
name: optimize
description: >
  Measured speed-up of existing code, tests, CI, builds, disk writes or data
  transfer: profile, rank the bottlenecks, fix the worst first, benchmark every
  change before and after. Use for "make it faster", "why is this slow",
  "optimize this", "speed up the build/tests/CI", "cut memory", /optimize.
argument-hint: "[what to speed up]"
---

# Optimize

Never guess what is slow. Measure, fix the worst, prove it.

## 1. Baseline

- Tests pass before you start. If the hot code has no test, write one first.
- Pick the real workload: the command, page or job the user waits for.
- Run it 3 times (`time <command>`) and keep the median and the spread.
- Also check waste nobody watches: CI minutes, disk writes, data sent per
  action, memory.

## 2. Profile

Make a flame graph. Width is time (or memory) used, height is call depth. A
wide flat top is a bottleneck.

- Python: `python3 -m cProfile -s tottime app.py`, or
  `py-spy record -o flame.svg -- python3 app.py` for a picture.
- Node: `node --prof app.js`, then
  `node --prof-process isolate-*.log | head -30`. Delete the log after.
- Python memory: run with `python3 -X tracemalloc` and print
  `tracemalloc.take_snapshot().statistics("lineno")[:10]` at the peak.
- CI: `gh api repos/{owner}/{repo}/actions/runs/{run_id}/jobs`, compare step
  start and end times.
- Install profilers outside the project; do not add them as dependencies.

## 3. Rank

List the bottlenecks, worst first, each with its measured cost and share of the
total. That list is the to-do list. Leave out anything too small to notice.

Before settling for small wins, search as if a skilled engineer had looked and
said there is a 10x improvement here: work that need not run at all, repeated
work, the wrong algorithm, one-at-a-time work that could be batched or run in
parallel, sending or writing more than is used. This is a way to search, not a
fact. Never report a gain you did not measure.

## 4. Fix, one bottleneck per change

- Smallest change that removes the cost (`ponytail` rules apply).
- Subagents only for bottlenecks that are independent and in separate files,
  at most 3 at once. Otherwise work down the list yourself.
- Run the affected tests, then the same benchmark, 3 runs, same machine.
- Benchmark one at a time. Parallel runs distort each other's timings.
- Keep the change only if the gain is clearly bigger than the spread between
  runs. Otherwise undo it.

Never gain speed by dropping tests, checks, validation, error handling or
accuracy.

## 5. Stop and report

Stop when the next item is too small to notice or costs more complexity than it
saves. Report one table, then anything tried and undone:

| What | Before | After | Gain |
|---|---|---|---|
