# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-06.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 158 | 15.2% | 99 | 2,070 | 8 | 13.9 |
| Last 30 days | 158 | 15.2% | 99 | 2,070 | 8 | 13.9 |
| Last year | 158 | 15.2% | 99 | 2,070 | 8 | 13.9 |
| All time | 158 | 15.2% | 99 | 2,070 | 8 | 13.9 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 134 |
| `context_limit` | 18 |
| `failed` | 6 |

## Last 7 days

66 sessions.

**Ran to an end without a report:** 11 of 57 sessions whose last run the core recorded as `completed` — 19.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**56,958,084 tokens** over 46 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.8% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 2,620,953 | 8,728,226 | 8,728,226 | 56,958,084 |
| messages per session | 113 | 164 | 261 | 261 | 6,998 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 32 | 48.5% |
| `reviewer` | 21 | 31.8% |
| `atomaton` | 13 | 19.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,559 | 69 | 29 | 4.4% |
| `read` | 638 | 10 | 0 | 1.6% |
| `write` | 263 | 1 | 0 | 0.4% |
| `grep` | 169 | 0 | 2 | 0% |
| `edit` | 154 | 0 | 0 | 0% |
| `fetch` | 104 | 5 | 0 | 4.8% |
| `get_issue` | 57 | 0 | 0 | 0% |
| `get_check_runs` | 53 | 1 | 0 | 1.9% |
| `get_pr` | 50 | 0 | 0 | 0% |
| `list` | 49 | 0 | 0 | 0% |
| `load_skill` | 46 | 0 | 0 | 0% |
| `commit_and_push` | 44 | 4 | 0 | 9.1% |
| `get_pr_diff` | 40 | 0 | 0 | 0% |
| `get_issue_comments` | 39 | 0 | 0 | 0% |
| `get_branch` | 37 | 0 | 0 | 0% |
| `glob` | 35 | 0 | 0 | 0% |
| `check_merge_readiness` | 34 | 0 | 0 | 0% |
| `create_pr` | 28 | 0 | 0 | 0% |
| `create_sub_issue` | 28 | 0 | 0 | 0% |
| `get_pr_reviews` | 28 | 0 | 0 | 0% |
| `merge_pr` | 26 | 0 | 0 | 0% |
| `list_pr_review_comments` | 22 | 0 | 0 | 0% |
| `request_close_issue` | 18 | 0 | 0 | 0% |
| `launch_sub_agent` | 17 | 0 | 0 | 0% |
| `list_prs` | 12 | 0 | 0 | 0% |
| `delegate_readonly` | 5 | 0 | 0 | 0% |
| `search_issues` | 5 | 0 | 0 | 0% |
| `update_pr` | 5 | 1 | 0 | 20% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `create_root_issue` | 3 | 0 | 0 | 0% |
| `search_remote_code` | 3 | 1 | 0 | 33.3% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `delegate` | 2 | 0 | 0 | 0% |
| `list_issues` | 2 | 0 | 0 | 0% |
| `merge_base_into_branch` | 1 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,051 | 67.4% |
| `edit` | 439 | 28.2% |
| `verify` | 32 | 2.1% |
| `open` | 20 | 1.3% |
| `search` | 17 | 1.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 44 | 95.7% |
| `pipeline-setup` | 2 | 4.3% |

## Last 30 days

66 sessions.

**Ran to an end without a report:** 11 of 57 sessions whose last run the core recorded as `completed` — 19.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**56,958,084 tokens** over 46 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.8% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 2,620,953 | 8,728,226 | 8,728,226 | 56,958,084 |
| messages per session | 113 | 164 | 261 | 261 | 6,998 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 32 | 48.5% |
| `reviewer` | 21 | 31.8% |
| `atomaton` | 13 | 19.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,559 | 69 | 29 | 4.4% |
| `read` | 638 | 10 | 0 | 1.6% |
| `write` | 263 | 1 | 0 | 0.4% |
| `grep` | 169 | 0 | 2 | 0% |
| `edit` | 154 | 0 | 0 | 0% |
| `fetch` | 104 | 5 | 0 | 4.8% |
| `get_issue` | 57 | 0 | 0 | 0% |
| `get_check_runs` | 53 | 1 | 0 | 1.9% |
| `get_pr` | 50 | 0 | 0 | 0% |
| `list` | 49 | 0 | 0 | 0% |
| `load_skill` | 46 | 0 | 0 | 0% |
| `commit_and_push` | 44 | 4 | 0 | 9.1% |
| `get_pr_diff` | 40 | 0 | 0 | 0% |
| `get_issue_comments` | 39 | 0 | 0 | 0% |
| `get_branch` | 37 | 0 | 0 | 0% |
| `glob` | 35 | 0 | 0 | 0% |
| `check_merge_readiness` | 34 | 0 | 0 | 0% |
| `create_pr` | 28 | 0 | 0 | 0% |
| `create_sub_issue` | 28 | 0 | 0 | 0% |
| `get_pr_reviews` | 28 | 0 | 0 | 0% |
| `merge_pr` | 26 | 0 | 0 | 0% |
| `list_pr_review_comments` | 22 | 0 | 0 | 0% |
| `request_close_issue` | 18 | 0 | 0 | 0% |
| `launch_sub_agent` | 17 | 0 | 0 | 0% |
| `list_prs` | 12 | 0 | 0 | 0% |
| `delegate_readonly` | 5 | 0 | 0 | 0% |
| `search_issues` | 5 | 0 | 0 | 0% |
| `update_pr` | 5 | 1 | 0 | 20% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `create_root_issue` | 3 | 0 | 0 | 0% |
| `search_remote_code` | 3 | 1 | 0 | 33.3% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `delegate` | 2 | 0 | 0 | 0% |
| `list_issues` | 2 | 0 | 0 | 0% |
| `merge_base_into_branch` | 1 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,051 | 67.4% |
| `edit` | 439 | 28.2% |
| `verify` | 32 | 2.1% |
| `open` | 20 | 1.3% |
| `search` | 17 | 1.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 44 | 95.7% |
| `pipeline-setup` | 2 | 4.3% |

## Last year

66 sessions.

**Ran to an end without a report:** 11 of 57 sessions whose last run the core recorded as `completed` — 19.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**56,958,084 tokens** over 46 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.8% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 2,620,953 | 8,728,226 | 8,728,226 | 56,958,084 |
| messages per session | 113 | 164 | 261 | 261 | 6,998 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 32 | 48.5% |
| `reviewer` | 21 | 31.8% |
| `atomaton` | 13 | 19.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,559 | 69 | 29 | 4.4% |
| `read` | 638 | 10 | 0 | 1.6% |
| `write` | 263 | 1 | 0 | 0.4% |
| `grep` | 169 | 0 | 2 | 0% |
| `edit` | 154 | 0 | 0 | 0% |
| `fetch` | 104 | 5 | 0 | 4.8% |
| `get_issue` | 57 | 0 | 0 | 0% |
| `get_check_runs` | 53 | 1 | 0 | 1.9% |
| `get_pr` | 50 | 0 | 0 | 0% |
| `list` | 49 | 0 | 0 | 0% |
| `load_skill` | 46 | 0 | 0 | 0% |
| `commit_and_push` | 44 | 4 | 0 | 9.1% |
| `get_pr_diff` | 40 | 0 | 0 | 0% |
| `get_issue_comments` | 39 | 0 | 0 | 0% |
| `get_branch` | 37 | 0 | 0 | 0% |
| `glob` | 35 | 0 | 0 | 0% |
| `check_merge_readiness` | 34 | 0 | 0 | 0% |
| `create_pr` | 28 | 0 | 0 | 0% |
| `create_sub_issue` | 28 | 0 | 0 | 0% |
| `get_pr_reviews` | 28 | 0 | 0 | 0% |
| `merge_pr` | 26 | 0 | 0 | 0% |
| `list_pr_review_comments` | 22 | 0 | 0 | 0% |
| `request_close_issue` | 18 | 0 | 0 | 0% |
| `launch_sub_agent` | 17 | 0 | 0 | 0% |
| `list_prs` | 12 | 0 | 0 | 0% |
| `delegate_readonly` | 5 | 0 | 0 | 0% |
| `search_issues` | 5 | 0 | 0 | 0% |
| `update_pr` | 5 | 1 | 0 | 20% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `create_root_issue` | 3 | 0 | 0 | 0% |
| `search_remote_code` | 3 | 1 | 0 | 33.3% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `delegate` | 2 | 0 | 0 | 0% |
| `list_issues` | 2 | 0 | 0 | 0% |
| `merge_base_into_branch` | 1 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,051 | 67.4% |
| `edit` | 439 | 28.2% |
| `verify` | 32 | 2.1% |
| `open` | 20 | 1.3% |
| `search` | 17 | 1.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 44 | 95.7% |
| `pipeline-setup` | 2 | 4.3% |

## All time

69 sessions.

**Ran to an end without a report:** 11 of 57 sessions whose last run the core recorded as `completed` — 19.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 3 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**56,958,084 tokens** over 46 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.8% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 2,620,953 | 8,728,226 | 8,728,226 | 56,958,084 |
| messages per session | 109 | 164 | 261 | 261 | 7,007 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 35 | 50.7% |
| `reviewer` | 21 | 30.4% |
| `atomaton` | 13 | 18.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,559 | 69 | 29 | 4.4% |
| `read` | 638 | 10 | 0 | 1.6% |
| `write` | 263 | 1 | 0 | 0.4% |
| `grep` | 169 | 0 | 2 | 0% |
| `edit` | 154 | 0 | 0 | 0% |
| `fetch` | 104 | 5 | 0 | 4.8% |
| `get_issue` | 57 | 0 | 0 | 0% |
| `get_check_runs` | 53 | 1 | 0 | 1.9% |
| `get_pr` | 50 | 0 | 0 | 0% |
| `list` | 49 | 0 | 0 | 0% |
| `load_skill` | 46 | 0 | 0 | 0% |
| `commit_and_push` | 44 | 4 | 0 | 9.1% |
| `get_pr_diff` | 40 | 0 | 0 | 0% |
| `get_issue_comments` | 39 | 0 | 0 | 0% |
| `get_branch` | 37 | 0 | 0 | 0% |
| `glob` | 35 | 0 | 0 | 0% |
| `check_merge_readiness` | 34 | 0 | 0 | 0% |
| `create_pr` | 28 | 0 | 0 | 0% |
| `create_sub_issue` | 28 | 0 | 0 | 0% |
| `get_pr_reviews` | 28 | 0 | 0 | 0% |
| `merge_pr` | 26 | 0 | 0 | 0% |
| `list_pr_review_comments` | 22 | 0 | 0 | 0% |
| `request_close_issue` | 18 | 0 | 0 | 0% |
| `launch_sub_agent` | 17 | 0 | 0 | 0% |
| `list_prs` | 12 | 0 | 0 | 0% |
| `delegate_readonly` | 5 | 0 | 0 | 0% |
| `search_issues` | 5 | 0 | 0 | 0% |
| `update_pr` | 5 | 1 | 0 | 20% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `create_root_issue` | 3 | 0 | 0 | 0% |
| `search_remote_code` | 3 | 1 | 0 | 33.3% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `delegate` | 2 | 0 | 0 | 0% |
| `list_issues` | 2 | 0 | 0 | 0% |
| `merge_base_into_branch` | 1 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,051 | 67.4% |
| `edit` | 439 | 28.2% |
| `verify` | 32 | 2.1% |
| `open` | 20 | 1.3% |
| `search` | 17 | 1.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 44 | 95.7% |
| `pipeline-setup` | 2 | 4.3% |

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
