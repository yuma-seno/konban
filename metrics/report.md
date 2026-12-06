# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-06.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 128 | 18% | 94 | 2,070 | 7 | 15.4 |
| Last 30 days | 128 | 18% | 94 | 2,070 | 7 | 15.4 |
| Last year | 128 | 18% | 94 | 2,070 | 7 | 15.4 |
| All time | 128 | 18% | 94 | 2,070 | 7 | 15.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 105 |
| `context_limit` | 18 |
| `failed` | 5 |

## Last 7 days

48 sessions.

**Ran to an end without a report:** 7 of 39 sessions whose last run the core recorded as `completed` — 17.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**48,804,029 tokens** over 34 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.7% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 880,701 | 3,048,409 | 8,728,226 | 8,728,226 | 48,804,029 |
| messages per session | 129 | 164 | 261 | 261 | 5,366 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 25 | 52.1% |
| `reviewer` | 13 | 27.1% |
| `atomaton` | 10 | 20.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,271 | 62 | 16 | 4.9% |
| `read` | 407 | 4 | 0 | 1% |
| `write` | 230 | 0 | 0 | 0% |
| `grep` | 127 | 0 | 1 | 0% |
| `edit` | 106 | 0 | 0 | 0% |
| `fetch` | 62 | 3 | 0 | 4.8% |
| `load_skill` | 37 | 0 | 0 | 0% |
| `get_pr` | 36 | 0 | 0 | 0% |
| `get_issue` | 35 | 0 | 0 | 0% |
| `get_check_runs` | 33 | 0 | 0 | 0% |
| `commit_and_push` | 31 | 2 | 0 | 6.5% |
| `list` | 29 | 0 | 0 | 0% |
| `get_issue_comments` | 28 | 0 | 0 | 0% |
| `glob` | 26 | 0 | 0 | 0% |
| `get_pr_diff` | 25 | 0 | 0 | 0% |
| `check_merge_readiness` | 23 | 0 | 0 | 0% |
| `get_branch` | 23 | 0 | 0 | 0% |
| `create_pr` | 21 | 0 | 0 | 0% |
| `create_sub_issue` | 20 | 0 | 0 | 0% |
| `get_pr_reviews` | 20 | 0 | 0 | 0% |
| `merge_pr` | 18 | 0 | 0 | 0% |
| `list_pr_review_comments` | 17 | 0 | 0 | 0% |
| `launch_sub_agent` | 13 | 0 | 0 | 0% |
| `request_close_issue` | 11 | 0 | 0 | 0% |
| `search_issues` | 5 | 0 | 0 | 0% |
| `delegate_readonly` | 4 | 0 | 0 | 0% |
| `list_prs` | 4 | 0 | 0 | 0% |
| `update_pr` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 3 | 0 | 0 | 0% |
| `create_root_issue` | 2 | 0 | 0 | 0% |
| `sync_branch` | 2 | 1 | 0 | 50% |
| `delegate` | 1 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |
| `merge_base_into_branch` | 1 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |
| `search_remote_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 809 | 63.7% |
| `edit` | 422 | 33.2% |
| `verify` | 24 | 1.9% |
| `open` | 9 | 0.7% |
| `search` | 7 | 0.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 35 | 94.6% |
| `pipeline-setup` | 2 | 5.4% |

## Last 30 days

48 sessions.

**Ran to an end without a report:** 7 of 39 sessions whose last run the core recorded as `completed` — 17.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**48,804,029 tokens** over 34 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.7% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 880,701 | 3,048,409 | 8,728,226 | 8,728,226 | 48,804,029 |
| messages per session | 129 | 164 | 261 | 261 | 5,366 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 25 | 52.1% |
| `reviewer` | 13 | 27.1% |
| `atomaton` | 10 | 20.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,271 | 62 | 16 | 4.9% |
| `read` | 407 | 4 | 0 | 1% |
| `write` | 230 | 0 | 0 | 0% |
| `grep` | 127 | 0 | 1 | 0% |
| `edit` | 106 | 0 | 0 | 0% |
| `fetch` | 62 | 3 | 0 | 4.8% |
| `load_skill` | 37 | 0 | 0 | 0% |
| `get_pr` | 36 | 0 | 0 | 0% |
| `get_issue` | 35 | 0 | 0 | 0% |
| `get_check_runs` | 33 | 0 | 0 | 0% |
| `commit_and_push` | 31 | 2 | 0 | 6.5% |
| `list` | 29 | 0 | 0 | 0% |
| `get_issue_comments` | 28 | 0 | 0 | 0% |
| `glob` | 26 | 0 | 0 | 0% |
| `get_pr_diff` | 25 | 0 | 0 | 0% |
| `check_merge_readiness` | 23 | 0 | 0 | 0% |
| `get_branch` | 23 | 0 | 0 | 0% |
| `create_pr` | 21 | 0 | 0 | 0% |
| `create_sub_issue` | 20 | 0 | 0 | 0% |
| `get_pr_reviews` | 20 | 0 | 0 | 0% |
| `merge_pr` | 18 | 0 | 0 | 0% |
| `list_pr_review_comments` | 17 | 0 | 0 | 0% |
| `launch_sub_agent` | 13 | 0 | 0 | 0% |
| `request_close_issue` | 11 | 0 | 0 | 0% |
| `search_issues` | 5 | 0 | 0 | 0% |
| `delegate_readonly` | 4 | 0 | 0 | 0% |
| `list_prs` | 4 | 0 | 0 | 0% |
| `update_pr` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 3 | 0 | 0 | 0% |
| `create_root_issue` | 2 | 0 | 0 | 0% |
| `sync_branch` | 2 | 1 | 0 | 50% |
| `delegate` | 1 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |
| `merge_base_into_branch` | 1 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |
| `search_remote_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 809 | 63.7% |
| `edit` | 422 | 33.2% |
| `verify` | 24 | 1.9% |
| `open` | 9 | 0.7% |
| `search` | 7 | 0.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 35 | 94.6% |
| `pipeline-setup` | 2 | 5.4% |

## Last year

48 sessions.

**Ran to an end without a report:** 7 of 39 sessions whose last run the core recorded as `completed` — 17.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**48,804,029 tokens** over 34 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.7% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 880,701 | 3,048,409 | 8,728,226 | 8,728,226 | 48,804,029 |
| messages per session | 129 | 164 | 261 | 261 | 5,366 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 25 | 52.1% |
| `reviewer` | 13 | 27.1% |
| `atomaton` | 10 | 20.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,271 | 62 | 16 | 4.9% |
| `read` | 407 | 4 | 0 | 1% |
| `write` | 230 | 0 | 0 | 0% |
| `grep` | 127 | 0 | 1 | 0% |
| `edit` | 106 | 0 | 0 | 0% |
| `fetch` | 62 | 3 | 0 | 4.8% |
| `load_skill` | 37 | 0 | 0 | 0% |
| `get_pr` | 36 | 0 | 0 | 0% |
| `get_issue` | 35 | 0 | 0 | 0% |
| `get_check_runs` | 33 | 0 | 0 | 0% |
| `commit_and_push` | 31 | 2 | 0 | 6.5% |
| `list` | 29 | 0 | 0 | 0% |
| `get_issue_comments` | 28 | 0 | 0 | 0% |
| `glob` | 26 | 0 | 0 | 0% |
| `get_pr_diff` | 25 | 0 | 0 | 0% |
| `check_merge_readiness` | 23 | 0 | 0 | 0% |
| `get_branch` | 23 | 0 | 0 | 0% |
| `create_pr` | 21 | 0 | 0 | 0% |
| `create_sub_issue` | 20 | 0 | 0 | 0% |
| `get_pr_reviews` | 20 | 0 | 0 | 0% |
| `merge_pr` | 18 | 0 | 0 | 0% |
| `list_pr_review_comments` | 17 | 0 | 0 | 0% |
| `launch_sub_agent` | 13 | 0 | 0 | 0% |
| `request_close_issue` | 11 | 0 | 0 | 0% |
| `search_issues` | 5 | 0 | 0 | 0% |
| `delegate_readonly` | 4 | 0 | 0 | 0% |
| `list_prs` | 4 | 0 | 0 | 0% |
| `update_pr` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 3 | 0 | 0 | 0% |
| `create_root_issue` | 2 | 0 | 0 | 0% |
| `sync_branch` | 2 | 1 | 0 | 50% |
| `delegate` | 1 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |
| `merge_base_into_branch` | 1 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |
| `search_remote_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 809 | 63.7% |
| `edit` | 422 | 33.2% |
| `verify` | 24 | 1.9% |
| `open` | 9 | 0.7% |
| `search` | 7 | 0.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 35 | 94.6% |
| `pipeline-setup` | 2 | 5.4% |

## All time

51 sessions.

**Ran to an end without a report:** 7 of 39 sessions whose last run the core recorded as `completed` — 17.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 3 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**48,804,029 tokens** over 34 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.7% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 880,701 | 3,048,409 | 8,728,226 | 8,728,226 | 48,804,029 |
| messages per session | 120 | 163 | 261 | 261 | 5,375 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 28 | 54.9% |
| `reviewer` | 13 | 25.5% |
| `atomaton` | 10 | 19.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,271 | 62 | 16 | 4.9% |
| `read` | 407 | 4 | 0 | 1% |
| `write` | 230 | 0 | 0 | 0% |
| `grep` | 127 | 0 | 1 | 0% |
| `edit` | 106 | 0 | 0 | 0% |
| `fetch` | 62 | 3 | 0 | 4.8% |
| `load_skill` | 37 | 0 | 0 | 0% |
| `get_pr` | 36 | 0 | 0 | 0% |
| `get_issue` | 35 | 0 | 0 | 0% |
| `get_check_runs` | 33 | 0 | 0 | 0% |
| `commit_and_push` | 31 | 2 | 0 | 6.5% |
| `list` | 29 | 0 | 0 | 0% |
| `get_issue_comments` | 28 | 0 | 0 | 0% |
| `glob` | 26 | 0 | 0 | 0% |
| `get_pr_diff` | 25 | 0 | 0 | 0% |
| `check_merge_readiness` | 23 | 0 | 0 | 0% |
| `get_branch` | 23 | 0 | 0 | 0% |
| `create_pr` | 21 | 0 | 0 | 0% |
| `create_sub_issue` | 20 | 0 | 0 | 0% |
| `get_pr_reviews` | 20 | 0 | 0 | 0% |
| `merge_pr` | 18 | 0 | 0 | 0% |
| `list_pr_review_comments` | 17 | 0 | 0 | 0% |
| `launch_sub_agent` | 13 | 0 | 0 | 0% |
| `request_close_issue` | 11 | 0 | 0 | 0% |
| `search_issues` | 5 | 0 | 0 | 0% |
| `delegate_readonly` | 4 | 0 | 0 | 0% |
| `list_prs` | 4 | 0 | 0 | 0% |
| `update_pr` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 3 | 0 | 0 | 0% |
| `create_root_issue` | 2 | 0 | 0 | 0% |
| `sync_branch` | 2 | 1 | 0 | 50% |
| `delegate` | 1 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |
| `merge_base_into_branch` | 1 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |
| `search_remote_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 809 | 63.7% |
| `edit` | 422 | 33.2% |
| `verify` | 24 | 1.9% |
| `open` | 9 | 0.7% |
| `search` | 7 | 0.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 35 | 94.6% |
| `pipeline-setup` | 2 | 5.4% |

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
