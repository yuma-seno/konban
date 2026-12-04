# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-04.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 37 | 29.7% | 106 | 2,070 | 6 | 16.5 |
| Last 30 days | 37 | 29.7% | 106 | 2,070 | 6 | 16.5 |
| Last year | 37 | 29.7% | 106 | 2,070 | 6 | 16.5 |
| All time | 37 | 29.7% | 106 | 2,070 | 6 | 16.5 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 26 |
| `context_limit` | 10 |
| `failed` | 1 |

## Last 7 days

14 sessions.

**Ran to an end without a report:** 2 of 10 sessions whose last run the core recorded as `completed` — 20%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**12,759,455 tokens** over 12 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 880,701 | 2,620,953 | 3,048,409 | 3,048,409 | 12,759,455 |
| messages per session | 143 | 223 | 261 | 261 | 1,894 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 6 | 42.9% |
| `atomaton` | 4 | 28.6% |
| `reviewer` | 4 | 28.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 429 | 47 | 8 | 11% |
| `read` | 154 | 3 | 0 | 1.9% |
| `write` | 119 | 0 | 0 | 0% |
| `edit` | 52 | 0 | 0 | 0% |
| `grep` | 49 | 0 | 0 | 0% |
| `fetch` | 47 | 3 | 0 | 6.4% |
| `get_issue` | 20 | 0 | 0 | 0% |
| `list` | 17 | 0 | 0 | 0% |
| `get_pr` | 11 | 0 | 0 | 0% |
| `load_skill` | 11 | 0 | 0 | 0% |
| `commit_and_push` | 10 | 2 | 0 | 20% |
| `get_issue_comments` | 9 | 0 | 0 | 0% |
| `get_pr_diff` | 9 | 0 | 0 | 0% |
| `glob` | 9 | 0 | 0 | 0% |
| `get_branch` | 8 | 0 | 0 | 0% |
| `check_merge_readiness` | 6 | 0 | 0 | 0% |
| `create_pr` | 6 | 0 | 0 | 0% |
| `create_sub_issue` | 6 | 0 | 0 | 0% |
| `get_check_runs` | 6 | 0 | 0 | 0% |
| `get_pr_reviews` | 5 | 0 | 0 | 0% |
| `launch_sub_agent` | 4 | 0 | 0 | 0% |
| `merge_pr` | 4 | 0 | 0 | 0% |
| `request_close_issue` | 4 | 0 | 0 | 0% |
| `list_pr_review_comments` | 3 | 0 | 0 | 0% |
| `list_prs` | 2 | 0 | 0 | 0% |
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
| `other` | 304 | 70.9% |
| `edit` | 102 | 23.8% |
| `verify` | 12 | 2.8% |
| `search` | 7 | 1.6% |
| `open` | 4 | 0.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 9 | 81.8% |
| `pipeline-setup` | 2 | 18.2% |

## Last 30 days

14 sessions.

**Ran to an end without a report:** 2 of 10 sessions whose last run the core recorded as `completed` — 20%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**12,759,455 tokens** over 12 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 880,701 | 2,620,953 | 3,048,409 | 3,048,409 | 12,759,455 |
| messages per session | 143 | 223 | 261 | 261 | 1,894 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 6 | 42.9% |
| `atomaton` | 4 | 28.6% |
| `reviewer` | 4 | 28.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 429 | 47 | 8 | 11% |
| `read` | 154 | 3 | 0 | 1.9% |
| `write` | 119 | 0 | 0 | 0% |
| `edit` | 52 | 0 | 0 | 0% |
| `grep` | 49 | 0 | 0 | 0% |
| `fetch` | 47 | 3 | 0 | 6.4% |
| `get_issue` | 20 | 0 | 0 | 0% |
| `list` | 17 | 0 | 0 | 0% |
| `get_pr` | 11 | 0 | 0 | 0% |
| `load_skill` | 11 | 0 | 0 | 0% |
| `commit_and_push` | 10 | 2 | 0 | 20% |
| `get_issue_comments` | 9 | 0 | 0 | 0% |
| `get_pr_diff` | 9 | 0 | 0 | 0% |
| `glob` | 9 | 0 | 0 | 0% |
| `get_branch` | 8 | 0 | 0 | 0% |
| `check_merge_readiness` | 6 | 0 | 0 | 0% |
| `create_pr` | 6 | 0 | 0 | 0% |
| `create_sub_issue` | 6 | 0 | 0 | 0% |
| `get_check_runs` | 6 | 0 | 0 | 0% |
| `get_pr_reviews` | 5 | 0 | 0 | 0% |
| `launch_sub_agent` | 4 | 0 | 0 | 0% |
| `merge_pr` | 4 | 0 | 0 | 0% |
| `request_close_issue` | 4 | 0 | 0 | 0% |
| `list_pr_review_comments` | 3 | 0 | 0 | 0% |
| `list_prs` | 2 | 0 | 0 | 0% |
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
| `other` | 304 | 70.9% |
| `edit` | 102 | 23.8% |
| `verify` | 12 | 2.8% |
| `search` | 7 | 1.6% |
| `open` | 4 | 0.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 9 | 81.8% |
| `pipeline-setup` | 2 | 18.2% |

## Last year

14 sessions.

**Ran to an end without a report:** 2 of 10 sessions whose last run the core recorded as `completed` — 20%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**12,759,455 tokens** over 12 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 880,701 | 2,620,953 | 3,048,409 | 3,048,409 | 12,759,455 |
| messages per session | 143 | 223 | 261 | 261 | 1,894 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 6 | 42.9% |
| `atomaton` | 4 | 28.6% |
| `reviewer` | 4 | 28.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 429 | 47 | 8 | 11% |
| `read` | 154 | 3 | 0 | 1.9% |
| `write` | 119 | 0 | 0 | 0% |
| `edit` | 52 | 0 | 0 | 0% |
| `grep` | 49 | 0 | 0 | 0% |
| `fetch` | 47 | 3 | 0 | 6.4% |
| `get_issue` | 20 | 0 | 0 | 0% |
| `list` | 17 | 0 | 0 | 0% |
| `get_pr` | 11 | 0 | 0 | 0% |
| `load_skill` | 11 | 0 | 0 | 0% |
| `commit_and_push` | 10 | 2 | 0 | 20% |
| `get_issue_comments` | 9 | 0 | 0 | 0% |
| `get_pr_diff` | 9 | 0 | 0 | 0% |
| `glob` | 9 | 0 | 0 | 0% |
| `get_branch` | 8 | 0 | 0 | 0% |
| `check_merge_readiness` | 6 | 0 | 0 | 0% |
| `create_pr` | 6 | 0 | 0 | 0% |
| `create_sub_issue` | 6 | 0 | 0 | 0% |
| `get_check_runs` | 6 | 0 | 0 | 0% |
| `get_pr_reviews` | 5 | 0 | 0 | 0% |
| `launch_sub_agent` | 4 | 0 | 0 | 0% |
| `merge_pr` | 4 | 0 | 0 | 0% |
| `request_close_issue` | 4 | 0 | 0 | 0% |
| `list_pr_review_comments` | 3 | 0 | 0 | 0% |
| `list_prs` | 2 | 0 | 0 | 0% |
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
| `other` | 304 | 70.9% |
| `edit` | 102 | 23.8% |
| `verify` | 12 | 2.8% |
| `search` | 7 | 1.6% |
| `open` | 4 | 0.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 9 | 81.8% |
| `pipeline-setup` | 2 | 18.2% |

## All time

15 sessions.

**Ran to an end without a report:** 2 of 10 sessions whose last run the core recorded as `completed` — 20%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 1 session with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**12,759,455 tokens** over 12 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 880,701 | 2,620,953 | 3,048,409 | 3,048,409 | 12,759,455 |
| messages per session | 128 | 223 | 261 | 261 | 1,897 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 7 | 46.7% |
| `atomaton` | 4 | 26.7% |
| `reviewer` | 4 | 26.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 429 | 47 | 8 | 11% |
| `read` | 154 | 3 | 0 | 1.9% |
| `write` | 119 | 0 | 0 | 0% |
| `edit` | 52 | 0 | 0 | 0% |
| `grep` | 49 | 0 | 0 | 0% |
| `fetch` | 47 | 3 | 0 | 6.4% |
| `get_issue` | 20 | 0 | 0 | 0% |
| `list` | 17 | 0 | 0 | 0% |
| `get_pr` | 11 | 0 | 0 | 0% |
| `load_skill` | 11 | 0 | 0 | 0% |
| `commit_and_push` | 10 | 2 | 0 | 20% |
| `get_issue_comments` | 9 | 0 | 0 | 0% |
| `get_pr_diff` | 9 | 0 | 0 | 0% |
| `glob` | 9 | 0 | 0 | 0% |
| `get_branch` | 8 | 0 | 0 | 0% |
| `check_merge_readiness` | 6 | 0 | 0 | 0% |
| `create_pr` | 6 | 0 | 0 | 0% |
| `create_sub_issue` | 6 | 0 | 0 | 0% |
| `get_check_runs` | 6 | 0 | 0 | 0% |
| `get_pr_reviews` | 5 | 0 | 0 | 0% |
| `launch_sub_agent` | 4 | 0 | 0 | 0% |
| `merge_pr` | 4 | 0 | 0 | 0% |
| `request_close_issue` | 4 | 0 | 0 | 0% |
| `list_pr_review_comments` | 3 | 0 | 0 | 0% |
| `list_prs` | 2 | 0 | 0 | 0% |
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
| `other` | 304 | 70.9% |
| `edit` | 102 | 23.8% |
| `verify` | 12 | 2.8% |
| `search` | 7 | 1.6% |
| `open` | 4 | 0.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 9 | 81.8% |
| `pipeline-setup` | 2 | 18.2% |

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
