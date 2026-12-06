# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-06.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 75 | 26.7% | 120 | 2,070 | 9 | 17.2 |
| Last 30 days | 75 | 26.7% | 120 | 2,070 | 9 | 17.2 |
| Last year | 75 | 26.7% | 120 | 2,070 | 9 | 17.2 |
| All time | 75 | 26.7% | 120 | 2,070 | 9 | 17.2 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 55 |
| `context_limit` | 18 |
| `failed` | 2 |

## Last 7 days

36 sessions.

**Ran to an end without a report:** 4 of 27 sessions whose last run the core recorded as `completed` — 14.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**34,582,576 tokens** over 23 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.2% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 778,935 | 3,048,409 | 8,728,226 | 8,728,226 | 34,582,576 |
| messages per session | 129 | 154 | 261 | 261 | 4,014 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 21 | 58.3% |
| `atomaton` | 8 | 22.2% |
| `reviewer` | 7 | 19.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,123 | 58 | 12 | 5.2% |
| `read` | 241 | 3 | 0 | 1.2% |
| `write` | 218 | 0 | 0 | 0% |
| `edit` | 63 | 0 | 0 | 0% |
| `grep` | 63 | 0 | 0 | 0% |
| `fetch` | 59 | 3 | 0 | 5.1% |
| `load_skill` | 31 | 0 | 0 | 0% |
| `get_issue` | 27 | 0 | 0 | 0% |
| `commit_and_push` | 23 | 2 | 0 | 8.7% |
| `list` | 22 | 0 | 0 | 0% |
| `get_pr` | 18 | 0 | 0 | 0% |
| `get_issue_comments` | 17 | 0 | 0 | 0% |
| `get_branch` | 14 | 0 | 0 | 0% |
| `get_check_runs` | 13 | 0 | 0 | 0% |
| `get_pr_diff` | 11 | 0 | 0 | 0% |
| `glob` | 11 | 0 | 0 | 0% |
| `check_merge_readiness` | 9 | 0 | 0 | 0% |
| `create_pr` | 9 | 0 | 0 | 0% |
| `create_sub_issue` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 8 | 0 | 0 | 0% |
| `merge_pr` | 7 | 0 | 0 | 0% |
| `launch_sub_agent` | 6 | 0 | 0 | 0% |
| `list_pr_review_comments` | 6 | 0 | 0 | 0% |
| `request_close_issue` | 6 | 0 | 0 | 0% |
| `list_prs` | 4 | 0 | 0 | 0% |
| `create_root_issue` | 2 | 0 | 0 | 0% |
| `delegate_readonly` | 2 | 0 | 0 | 0% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `sync_branch` | 2 | 1 | 0 | 50% |
| `update_pr` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |
| `merge_base_into_branch` | 1 | 0 | 0 | 0% |
| `search_remote_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 699 | 62.2% |
| `edit` | 397 | 35.4% |
| `verify` | 13 | 1.2% |
| `open` | 7 | 0.6% |
| `search` | 7 | 0.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 29 | 93.5% |
| `pipeline-setup` | 2 | 6.5% |

## Last 30 days

36 sessions.

**Ran to an end without a report:** 4 of 27 sessions whose last run the core recorded as `completed` — 14.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**34,582,576 tokens** over 23 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.2% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 778,935 | 3,048,409 | 8,728,226 | 8,728,226 | 34,582,576 |
| messages per session | 129 | 154 | 261 | 261 | 4,014 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 21 | 58.3% |
| `atomaton` | 8 | 22.2% |
| `reviewer` | 7 | 19.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,123 | 58 | 12 | 5.2% |
| `read` | 241 | 3 | 0 | 1.2% |
| `write` | 218 | 0 | 0 | 0% |
| `edit` | 63 | 0 | 0 | 0% |
| `grep` | 63 | 0 | 0 | 0% |
| `fetch` | 59 | 3 | 0 | 5.1% |
| `load_skill` | 31 | 0 | 0 | 0% |
| `get_issue` | 27 | 0 | 0 | 0% |
| `commit_and_push` | 23 | 2 | 0 | 8.7% |
| `list` | 22 | 0 | 0 | 0% |
| `get_pr` | 18 | 0 | 0 | 0% |
| `get_issue_comments` | 17 | 0 | 0 | 0% |
| `get_branch` | 14 | 0 | 0 | 0% |
| `get_check_runs` | 13 | 0 | 0 | 0% |
| `get_pr_diff` | 11 | 0 | 0 | 0% |
| `glob` | 11 | 0 | 0 | 0% |
| `check_merge_readiness` | 9 | 0 | 0 | 0% |
| `create_pr` | 9 | 0 | 0 | 0% |
| `create_sub_issue` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 8 | 0 | 0 | 0% |
| `merge_pr` | 7 | 0 | 0 | 0% |
| `launch_sub_agent` | 6 | 0 | 0 | 0% |
| `list_pr_review_comments` | 6 | 0 | 0 | 0% |
| `request_close_issue` | 6 | 0 | 0 | 0% |
| `list_prs` | 4 | 0 | 0 | 0% |
| `create_root_issue` | 2 | 0 | 0 | 0% |
| `delegate_readonly` | 2 | 0 | 0 | 0% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `sync_branch` | 2 | 1 | 0 | 50% |
| `update_pr` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |
| `merge_base_into_branch` | 1 | 0 | 0 | 0% |
| `search_remote_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 699 | 62.2% |
| `edit` | 397 | 35.4% |
| `verify` | 13 | 1.2% |
| `open` | 7 | 0.6% |
| `search` | 7 | 0.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 29 | 93.5% |
| `pipeline-setup` | 2 | 6.5% |

## Last year

36 sessions.

**Ran to an end without a report:** 4 of 27 sessions whose last run the core recorded as `completed` — 14.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**34,582,576 tokens** over 23 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.2% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 778,935 | 3,048,409 | 8,728,226 | 8,728,226 | 34,582,576 |
| messages per session | 129 | 154 | 261 | 261 | 4,014 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 21 | 58.3% |
| `atomaton` | 8 | 22.2% |
| `reviewer` | 7 | 19.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,123 | 58 | 12 | 5.2% |
| `read` | 241 | 3 | 0 | 1.2% |
| `write` | 218 | 0 | 0 | 0% |
| `edit` | 63 | 0 | 0 | 0% |
| `grep` | 63 | 0 | 0 | 0% |
| `fetch` | 59 | 3 | 0 | 5.1% |
| `load_skill` | 31 | 0 | 0 | 0% |
| `get_issue` | 27 | 0 | 0 | 0% |
| `commit_and_push` | 23 | 2 | 0 | 8.7% |
| `list` | 22 | 0 | 0 | 0% |
| `get_pr` | 18 | 0 | 0 | 0% |
| `get_issue_comments` | 17 | 0 | 0 | 0% |
| `get_branch` | 14 | 0 | 0 | 0% |
| `get_check_runs` | 13 | 0 | 0 | 0% |
| `get_pr_diff` | 11 | 0 | 0 | 0% |
| `glob` | 11 | 0 | 0 | 0% |
| `check_merge_readiness` | 9 | 0 | 0 | 0% |
| `create_pr` | 9 | 0 | 0 | 0% |
| `create_sub_issue` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 8 | 0 | 0 | 0% |
| `merge_pr` | 7 | 0 | 0 | 0% |
| `launch_sub_agent` | 6 | 0 | 0 | 0% |
| `list_pr_review_comments` | 6 | 0 | 0 | 0% |
| `request_close_issue` | 6 | 0 | 0 | 0% |
| `list_prs` | 4 | 0 | 0 | 0% |
| `create_root_issue` | 2 | 0 | 0 | 0% |
| `delegate_readonly` | 2 | 0 | 0 | 0% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `sync_branch` | 2 | 1 | 0 | 50% |
| `update_pr` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |
| `merge_base_into_branch` | 1 | 0 | 0 | 0% |
| `search_remote_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 699 | 62.2% |
| `edit` | 397 | 35.4% |
| `verify` | 13 | 1.2% |
| `open` | 7 | 0.6% |
| `search` | 7 | 0.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 29 | 93.5% |
| `pipeline-setup` | 2 | 6.5% |

## All time

39 sessions.

**Ran to an end without a report:** 4 of 27 sessions whose last run the core recorded as `completed` — 14.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 3 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**34,582,576 tokens** over 23 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.2% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 778,935 | 3,048,409 | 8,728,226 | 8,728,226 | 34,582,576 |
| messages per session | 128 | 154 | 261 | 261 | 4,023 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 24 | 61.5% |
| `atomaton` | 8 | 20.5% |
| `reviewer` | 7 | 17.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,123 | 58 | 12 | 5.2% |
| `read` | 241 | 3 | 0 | 1.2% |
| `write` | 218 | 0 | 0 | 0% |
| `edit` | 63 | 0 | 0 | 0% |
| `grep` | 63 | 0 | 0 | 0% |
| `fetch` | 59 | 3 | 0 | 5.1% |
| `load_skill` | 31 | 0 | 0 | 0% |
| `get_issue` | 27 | 0 | 0 | 0% |
| `commit_and_push` | 23 | 2 | 0 | 8.7% |
| `list` | 22 | 0 | 0 | 0% |
| `get_pr` | 18 | 0 | 0 | 0% |
| `get_issue_comments` | 17 | 0 | 0 | 0% |
| `get_branch` | 14 | 0 | 0 | 0% |
| `get_check_runs` | 13 | 0 | 0 | 0% |
| `get_pr_diff` | 11 | 0 | 0 | 0% |
| `glob` | 11 | 0 | 0 | 0% |
| `check_merge_readiness` | 9 | 0 | 0 | 0% |
| `create_pr` | 9 | 0 | 0 | 0% |
| `create_sub_issue` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 8 | 0 | 0 | 0% |
| `merge_pr` | 7 | 0 | 0 | 0% |
| `launch_sub_agent` | 6 | 0 | 0 | 0% |
| `list_pr_review_comments` | 6 | 0 | 0 | 0% |
| `request_close_issue` | 6 | 0 | 0 | 0% |
| `list_prs` | 4 | 0 | 0 | 0% |
| `create_root_issue` | 2 | 0 | 0 | 0% |
| `delegate_readonly` | 2 | 0 | 0 | 0% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `sync_branch` | 2 | 1 | 0 | 50% |
| `update_pr` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |
| `merge_base_into_branch` | 1 | 0 | 0 | 0% |
| `search_remote_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 699 | 62.2% |
| `edit` | 397 | 35.4% |
| `verify` | 13 | 1.2% |
| `open` | 7 | 0.6% |
| `search` | 7 | 0.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 29 | 93.5% |
| `pipeline-setup` | 2 | 6.5% |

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
