# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-04.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 27 | 25.9% | 120 | 2,070 | 6 | 17.7 |
| Last 30 days | 27 | 25.9% | 120 | 2,070 | 6 | 17.7 |
| Last year | 27 | 25.9% | 120 | 2,070 | 6 | 17.7 |
| All time | 27 | 25.9% | 120 | 2,070 | 6 | 17.7 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 20 |
| `context_limit` | 6 |
| `failed` | 1 |

## Last 7 days

11 sessions.

**Ran to an end without a report:** 2 of 8 sessions whose last run the core recorded as `completed` — 25%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**10,698,604 tokens** over 10 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 827,038 | 3,048,409 | 3,048,409 | 3,048,409 | 10,698,604 |
| messages per session | 113 | 223 | 261 | 261 | 1,431 |

| agent | sessions | share |
| --- | ---: | ---: |
| `atomaton` | 4 | 36.4% |
| `engineer` | 4 | 36.4% |
| `reviewer` | 3 | 27.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 327 | 36 | 7 | 11% |
| `read` | 124 | 2 | 0 | 1.6% |
| `write` | 100 | 0 | 0 | 0% |
| `fetch` | 44 | 3 | 0 | 6.8% |
| `grep` | 37 | 0 | 0 | 0% |
| `edit` | 21 | 0 | 0 | 0% |
| `get_issue` | 16 | 0 | 0 | 0% |
| `list` | 15 | 0 | 0 | 0% |
| `commit_and_push` | 9 | 2 | 0 | 22.2% |
| `glob` | 9 | 0 | 0 | 0% |
| `load_skill` | 9 | 0 | 0 | 0% |
| `get_pr` | 8 | 0 | 0 | 0% |
| `get_pr_diff` | 7 | 0 | 0 | 0% |
| `get_branch` | 6 | 0 | 0 | 0% |
| `get_issue_comments` | 6 | 0 | 0 | 0% |
| `check_merge_readiness` | 4 | 0 | 0 | 0% |
| `create_pr` | 4 | 0 | 0 | 0% |
| `create_sub_issue` | 4 | 0 | 0 | 0% |
| `get_check_runs` | 3 | 0 | 0 | 0% |
| `get_pr_reviews` | 3 | 0 | 0 | 0% |
| `launch_sub_agent` | 3 | 0 | 0 | 0% |
| `request_close_issue` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `list_prs` | 2 | 0 | 0 | 0% |
| `merge_pr` | 2 | 0 | 0 | 0% |
| `sync_branch` | 2 | 1 | 0 | 50% |
| `update_pr` | 2 | 0 | 0 | 0% |
| `create_root_issue` | 1 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |
| `merge_base_into_branch` | 1 | 0 | 0 | 0% |
| `search_remote_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 228 | 69.7% |
| `edit` | 76 | 23.2% |
| `verify` | 12 | 3.7% |
| `search` | 7 | 2.1% |
| `open` | 4 | 1.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 7 | 77.8% |
| `pipeline-setup` | 2 | 22.2% |

## Last 30 days

11 sessions.

**Ran to an end without a report:** 2 of 8 sessions whose last run the core recorded as `completed` — 25%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**10,698,604 tokens** over 10 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 827,038 | 3,048,409 | 3,048,409 | 3,048,409 | 10,698,604 |
| messages per session | 113 | 223 | 261 | 261 | 1,431 |

| agent | sessions | share |
| --- | ---: | ---: |
| `atomaton` | 4 | 36.4% |
| `engineer` | 4 | 36.4% |
| `reviewer` | 3 | 27.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 327 | 36 | 7 | 11% |
| `read` | 124 | 2 | 0 | 1.6% |
| `write` | 100 | 0 | 0 | 0% |
| `fetch` | 44 | 3 | 0 | 6.8% |
| `grep` | 37 | 0 | 0 | 0% |
| `edit` | 21 | 0 | 0 | 0% |
| `get_issue` | 16 | 0 | 0 | 0% |
| `list` | 15 | 0 | 0 | 0% |
| `commit_and_push` | 9 | 2 | 0 | 22.2% |
| `glob` | 9 | 0 | 0 | 0% |
| `load_skill` | 9 | 0 | 0 | 0% |
| `get_pr` | 8 | 0 | 0 | 0% |
| `get_pr_diff` | 7 | 0 | 0 | 0% |
| `get_branch` | 6 | 0 | 0 | 0% |
| `get_issue_comments` | 6 | 0 | 0 | 0% |
| `check_merge_readiness` | 4 | 0 | 0 | 0% |
| `create_pr` | 4 | 0 | 0 | 0% |
| `create_sub_issue` | 4 | 0 | 0 | 0% |
| `get_check_runs` | 3 | 0 | 0 | 0% |
| `get_pr_reviews` | 3 | 0 | 0 | 0% |
| `launch_sub_agent` | 3 | 0 | 0 | 0% |
| `request_close_issue` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `list_prs` | 2 | 0 | 0 | 0% |
| `merge_pr` | 2 | 0 | 0 | 0% |
| `sync_branch` | 2 | 1 | 0 | 50% |
| `update_pr` | 2 | 0 | 0 | 0% |
| `create_root_issue` | 1 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |
| `merge_base_into_branch` | 1 | 0 | 0 | 0% |
| `search_remote_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 228 | 69.7% |
| `edit` | 76 | 23.2% |
| `verify` | 12 | 3.7% |
| `search` | 7 | 2.1% |
| `open` | 4 | 1.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 7 | 77.8% |
| `pipeline-setup` | 2 | 22.2% |

## Last year

11 sessions.

**Ran to an end without a report:** 2 of 8 sessions whose last run the core recorded as `completed` — 25%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**10,698,604 tokens** over 10 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 827,038 | 3,048,409 | 3,048,409 | 3,048,409 | 10,698,604 |
| messages per session | 113 | 223 | 261 | 261 | 1,431 |

| agent | sessions | share |
| --- | ---: | ---: |
| `atomaton` | 4 | 36.4% |
| `engineer` | 4 | 36.4% |
| `reviewer` | 3 | 27.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 327 | 36 | 7 | 11% |
| `read` | 124 | 2 | 0 | 1.6% |
| `write` | 100 | 0 | 0 | 0% |
| `fetch` | 44 | 3 | 0 | 6.8% |
| `grep` | 37 | 0 | 0 | 0% |
| `edit` | 21 | 0 | 0 | 0% |
| `get_issue` | 16 | 0 | 0 | 0% |
| `list` | 15 | 0 | 0 | 0% |
| `commit_and_push` | 9 | 2 | 0 | 22.2% |
| `glob` | 9 | 0 | 0 | 0% |
| `load_skill` | 9 | 0 | 0 | 0% |
| `get_pr` | 8 | 0 | 0 | 0% |
| `get_pr_diff` | 7 | 0 | 0 | 0% |
| `get_branch` | 6 | 0 | 0 | 0% |
| `get_issue_comments` | 6 | 0 | 0 | 0% |
| `check_merge_readiness` | 4 | 0 | 0 | 0% |
| `create_pr` | 4 | 0 | 0 | 0% |
| `create_sub_issue` | 4 | 0 | 0 | 0% |
| `get_check_runs` | 3 | 0 | 0 | 0% |
| `get_pr_reviews` | 3 | 0 | 0 | 0% |
| `launch_sub_agent` | 3 | 0 | 0 | 0% |
| `request_close_issue` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `list_prs` | 2 | 0 | 0 | 0% |
| `merge_pr` | 2 | 0 | 0 | 0% |
| `sync_branch` | 2 | 1 | 0 | 50% |
| `update_pr` | 2 | 0 | 0 | 0% |
| `create_root_issue` | 1 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |
| `merge_base_into_branch` | 1 | 0 | 0 | 0% |
| `search_remote_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 228 | 69.7% |
| `edit` | 76 | 23.2% |
| `verify` | 12 | 3.7% |
| `search` | 7 | 2.1% |
| `open` | 4 | 1.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 7 | 77.8% |
| `pipeline-setup` | 2 | 22.2% |

## All time

12 sessions.

**Ran to an end without a report:** 2 of 8 sessions whose last run the core recorded as `completed` — 25%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 1 session with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**10,698,604 tokens** over 10 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 827,038 | 3,048,409 | 3,048,409 | 3,048,409 | 10,698,604 |
| messages per session | 113 | 223 | 261 | 261 | 1,434 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 5 | 41.7% |
| `atomaton` | 4 | 33.3% |
| `reviewer` | 3 | 25% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 327 | 36 | 7 | 11% |
| `read` | 124 | 2 | 0 | 1.6% |
| `write` | 100 | 0 | 0 | 0% |
| `fetch` | 44 | 3 | 0 | 6.8% |
| `grep` | 37 | 0 | 0 | 0% |
| `edit` | 21 | 0 | 0 | 0% |
| `get_issue` | 16 | 0 | 0 | 0% |
| `list` | 15 | 0 | 0 | 0% |
| `commit_and_push` | 9 | 2 | 0 | 22.2% |
| `glob` | 9 | 0 | 0 | 0% |
| `load_skill` | 9 | 0 | 0 | 0% |
| `get_pr` | 8 | 0 | 0 | 0% |
| `get_pr_diff` | 7 | 0 | 0 | 0% |
| `get_branch` | 6 | 0 | 0 | 0% |
| `get_issue_comments` | 6 | 0 | 0 | 0% |
| `check_merge_readiness` | 4 | 0 | 0 | 0% |
| `create_pr` | 4 | 0 | 0 | 0% |
| `create_sub_issue` | 4 | 0 | 0 | 0% |
| `get_check_runs` | 3 | 0 | 0 | 0% |
| `get_pr_reviews` | 3 | 0 | 0 | 0% |
| `launch_sub_agent` | 3 | 0 | 0 | 0% |
| `request_close_issue` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `list_prs` | 2 | 0 | 0 | 0% |
| `merge_pr` | 2 | 0 | 0 | 0% |
| `sync_branch` | 2 | 1 | 0 | 50% |
| `update_pr` | 2 | 0 | 0 | 0% |
| `create_root_issue` | 1 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |
| `merge_base_into_branch` | 1 | 0 | 0 | 0% |
| `search_remote_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 228 | 69.7% |
| `edit` | 76 | 23.2% |
| `verify` | 12 | 3.7% |
| `search` | 7 | 2.1% |
| `open` | 4 | 1.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 7 | 77.8% |
| `pipeline-setup` | 2 | 22.2% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

Nothing reported a problem alongside an answer.

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `environment`
- `gh-actions-surface`
- `invariant-shape`
- `on-demand-audit`
- `secrets-in-a-check`
- `web-search`
