# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-06.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 196 | 13.8% | 97 | 2,070 | 8 | 13.0 |
| Last 30 days | 196 | 13.8% | 97 | 2,070 | 8 | 13.0 |
| Last year | 196 | 13.8% | 97 | 2,070 | 8 | 13.0 |
| All time | 196 | 13.8% | 97 | 2,070 | 8 | 13.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 169 |
| `context_limit` | 18 |
| `failed` | 9 |

## Last 7 days

76 sessions.

**Ran to an end without a report:** 11 of 67 sessions whose last run the core recorded as `completed` — 16.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**72,063,810 tokens** over 57 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.5% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 819,778 | 2,620,953 | 8,728,226 | 8,728,226 | 72,063,810 |
| messages per session | 114 | 164 | 261 | 261 | 8,096 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 35 | 46.1% |
| `reviewer` | 27 | 35.5% |
| `atomaton` | 14 | 18.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,693 | 73 | 30 | 4.3% |
| `read` | 792 | 11 | 0 | 1.4% |
| `write` | 274 | 1 | 0 | 0.4% |
| `grep` | 219 | 0 | 2 | 0% |
| `edit` | 171 | 0 | 0 | 0% |
| `fetch` | 111 | 5 | 0 | 4.5% |
| `get_check_runs` | 69 | 2 | 0 | 2.9% |
| `get_issue` | 63 | 0 | 0 | 0% |
| `get_pr` | 63 | 0 | 0 | 0% |
| `list` | 56 | 0 | 0 | 0% |
| `load_skill` | 53 | 0 | 0 | 0% |
| `get_pr_diff` | 51 | 0 | 0 | 0% |
| `commit_and_push` | 48 | 4 | 0 | 8.3% |
| `get_issue_comments` | 44 | 0 | 0 | 0% |
| `check_merge_readiness` | 43 | 0 | 0 | 0% |
| `glob` | 43 | 0 | 0 | 0% |
| `get_branch` | 42 | 0 | 0 | 0% |
| `get_pr_reviews` | 37 | 0 | 0 | 0% |
| `merge_pr` | 34 | 0 | 0 | 0% |
| `create_pr` | 33 | 0 | 0 | 0% |
| `create_sub_issue` | 30 | 1 | 0 | 3.3% |
| `list_pr_review_comments` | 30 | 0 | 0 | 0% |
| `request_close_issue` | 22 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 0 | 0 | 0% |
| `list_prs` | 14 | 0 | 0 | 0% |
| `update_pr` | 6 | 1 | 0 | 16.7% |
| `delegate_readonly` | 5 | 0 | 0 | 0% |
| `search_issues` | 5 | 0 | 0 | 0% |
| `search_remote_code` | 5 | 2 | 0 | 40% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `create_root_issue` | 3 | 0 | 0 | 0% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `delegate` | 2 | 0 | 0 | 0% |
| `list_issues` | 2 | 0 | 0 | 0% |
| `merge_base_into_branch` | 1 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,159 | 68.5% |
| `edit` | 453 | 26.8% |
| `verify` | 34 | 2% |
| `open` | 26 | 1.5% |
| `search` | 21 | 1.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 51 | 96.2% |
| `pipeline-setup` | 2 | 3.8% |

## Last 30 days

76 sessions.

**Ran to an end without a report:** 11 of 67 sessions whose last run the core recorded as `completed` — 16.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**72,063,810 tokens** over 57 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.5% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 819,778 | 2,620,953 | 8,728,226 | 8,728,226 | 72,063,810 |
| messages per session | 114 | 164 | 261 | 261 | 8,096 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 35 | 46.1% |
| `reviewer` | 27 | 35.5% |
| `atomaton` | 14 | 18.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,693 | 73 | 30 | 4.3% |
| `read` | 792 | 11 | 0 | 1.4% |
| `write` | 274 | 1 | 0 | 0.4% |
| `grep` | 219 | 0 | 2 | 0% |
| `edit` | 171 | 0 | 0 | 0% |
| `fetch` | 111 | 5 | 0 | 4.5% |
| `get_check_runs` | 69 | 2 | 0 | 2.9% |
| `get_issue` | 63 | 0 | 0 | 0% |
| `get_pr` | 63 | 0 | 0 | 0% |
| `list` | 56 | 0 | 0 | 0% |
| `load_skill` | 53 | 0 | 0 | 0% |
| `get_pr_diff` | 51 | 0 | 0 | 0% |
| `commit_and_push` | 48 | 4 | 0 | 8.3% |
| `get_issue_comments` | 44 | 0 | 0 | 0% |
| `check_merge_readiness` | 43 | 0 | 0 | 0% |
| `glob` | 43 | 0 | 0 | 0% |
| `get_branch` | 42 | 0 | 0 | 0% |
| `get_pr_reviews` | 37 | 0 | 0 | 0% |
| `merge_pr` | 34 | 0 | 0 | 0% |
| `create_pr` | 33 | 0 | 0 | 0% |
| `create_sub_issue` | 30 | 1 | 0 | 3.3% |
| `list_pr_review_comments` | 30 | 0 | 0 | 0% |
| `request_close_issue` | 22 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 0 | 0 | 0% |
| `list_prs` | 14 | 0 | 0 | 0% |
| `update_pr` | 6 | 1 | 0 | 16.7% |
| `delegate_readonly` | 5 | 0 | 0 | 0% |
| `search_issues` | 5 | 0 | 0 | 0% |
| `search_remote_code` | 5 | 2 | 0 | 40% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `create_root_issue` | 3 | 0 | 0 | 0% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `delegate` | 2 | 0 | 0 | 0% |
| `list_issues` | 2 | 0 | 0 | 0% |
| `merge_base_into_branch` | 1 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,159 | 68.5% |
| `edit` | 453 | 26.8% |
| `verify` | 34 | 2% |
| `open` | 26 | 1.5% |
| `search` | 21 | 1.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 51 | 96.2% |
| `pipeline-setup` | 2 | 3.8% |

## Last year

76 sessions.

**Ran to an end without a report:** 11 of 67 sessions whose last run the core recorded as `completed` — 16.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**72,063,810 tokens** over 57 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.5% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 819,778 | 2,620,953 | 8,728,226 | 8,728,226 | 72,063,810 |
| messages per session | 114 | 164 | 261 | 261 | 8,096 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 35 | 46.1% |
| `reviewer` | 27 | 35.5% |
| `atomaton` | 14 | 18.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,693 | 73 | 30 | 4.3% |
| `read` | 792 | 11 | 0 | 1.4% |
| `write` | 274 | 1 | 0 | 0.4% |
| `grep` | 219 | 0 | 2 | 0% |
| `edit` | 171 | 0 | 0 | 0% |
| `fetch` | 111 | 5 | 0 | 4.5% |
| `get_check_runs` | 69 | 2 | 0 | 2.9% |
| `get_issue` | 63 | 0 | 0 | 0% |
| `get_pr` | 63 | 0 | 0 | 0% |
| `list` | 56 | 0 | 0 | 0% |
| `load_skill` | 53 | 0 | 0 | 0% |
| `get_pr_diff` | 51 | 0 | 0 | 0% |
| `commit_and_push` | 48 | 4 | 0 | 8.3% |
| `get_issue_comments` | 44 | 0 | 0 | 0% |
| `check_merge_readiness` | 43 | 0 | 0 | 0% |
| `glob` | 43 | 0 | 0 | 0% |
| `get_branch` | 42 | 0 | 0 | 0% |
| `get_pr_reviews` | 37 | 0 | 0 | 0% |
| `merge_pr` | 34 | 0 | 0 | 0% |
| `create_pr` | 33 | 0 | 0 | 0% |
| `create_sub_issue` | 30 | 1 | 0 | 3.3% |
| `list_pr_review_comments` | 30 | 0 | 0 | 0% |
| `request_close_issue` | 22 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 0 | 0 | 0% |
| `list_prs` | 14 | 0 | 0 | 0% |
| `update_pr` | 6 | 1 | 0 | 16.7% |
| `delegate_readonly` | 5 | 0 | 0 | 0% |
| `search_issues` | 5 | 0 | 0 | 0% |
| `search_remote_code` | 5 | 2 | 0 | 40% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `create_root_issue` | 3 | 0 | 0 | 0% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `delegate` | 2 | 0 | 0 | 0% |
| `list_issues` | 2 | 0 | 0 | 0% |
| `merge_base_into_branch` | 1 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,159 | 68.5% |
| `edit` | 453 | 26.8% |
| `verify` | 34 | 2% |
| `open` | 26 | 1.5% |
| `search` | 21 | 1.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 51 | 96.2% |
| `pipeline-setup` | 2 | 3.8% |

## All time

79 sessions.

**Ran to an end without a report:** 11 of 67 sessions whose last run the core recorded as `completed` — 16.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 3 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**72,063,810 tokens** over 57 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.5% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 819,778 | 2,620,953 | 8,728,226 | 8,728,226 | 72,063,810 |
| messages per session | 113 | 164 | 261 | 261 | 8,105 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 38 | 48.1% |
| `reviewer` | 27 | 34.2% |
| `atomaton` | 14 | 17.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,693 | 73 | 30 | 4.3% |
| `read` | 792 | 11 | 0 | 1.4% |
| `write` | 274 | 1 | 0 | 0.4% |
| `grep` | 219 | 0 | 2 | 0% |
| `edit` | 171 | 0 | 0 | 0% |
| `fetch` | 111 | 5 | 0 | 4.5% |
| `get_check_runs` | 69 | 2 | 0 | 2.9% |
| `get_issue` | 63 | 0 | 0 | 0% |
| `get_pr` | 63 | 0 | 0 | 0% |
| `list` | 56 | 0 | 0 | 0% |
| `load_skill` | 53 | 0 | 0 | 0% |
| `get_pr_diff` | 51 | 0 | 0 | 0% |
| `commit_and_push` | 48 | 4 | 0 | 8.3% |
| `get_issue_comments` | 44 | 0 | 0 | 0% |
| `check_merge_readiness` | 43 | 0 | 0 | 0% |
| `glob` | 43 | 0 | 0 | 0% |
| `get_branch` | 42 | 0 | 0 | 0% |
| `get_pr_reviews` | 37 | 0 | 0 | 0% |
| `merge_pr` | 34 | 0 | 0 | 0% |
| `create_pr` | 33 | 0 | 0 | 0% |
| `create_sub_issue` | 30 | 1 | 0 | 3.3% |
| `list_pr_review_comments` | 30 | 0 | 0 | 0% |
| `request_close_issue` | 22 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 0 | 0 | 0% |
| `list_prs` | 14 | 0 | 0 | 0% |
| `update_pr` | 6 | 1 | 0 | 16.7% |
| `delegate_readonly` | 5 | 0 | 0 | 0% |
| `search_issues` | 5 | 0 | 0 | 0% |
| `search_remote_code` | 5 | 2 | 0 | 40% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `create_root_issue` | 3 | 0 | 0 | 0% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `delegate` | 2 | 0 | 0 | 0% |
| `list_issues` | 2 | 0 | 0 | 0% |
| `merge_base_into_branch` | 1 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,159 | 68.5% |
| `edit` | 453 | 26.8% |
| `verify` | 34 | 2% |
| `open` | 26 | 1.5% |
| `search` | 21 | 1.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 51 | 96.2% |
| `pipeline-setup` | 2 | 3.8% |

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
- `vector-design`
- `visual-design`
- `web-search`
