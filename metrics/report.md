# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-09.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 495 | 6.7% | 78 | 2,070 | 6 | 15.0 |
| Last 30 days | 495 | 6.7% | 78 | 2,070 | 6 | 15.0 |
| Last year | 495 | 6.7% | 78 | 2,070 | 6 | 15.0 |
| All time | 495 | 6.7% | 78 | 2,070 | 6 | 15.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 462 |
| `context_limit` | 18 |
| `failed` | 15 |

## Last 7 days

119 sessions.

**Ran to an end without a report:** 23 of 110 sessions whose last run the core recorded as `completed` — 20.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**151,529,223 tokens** over 124 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.2% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 2,905,367 | 8,073,808 | 8,728,226 | 151,529,223 |
| messages per session | 112 | 188 | 277 | 473 | 13,589 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 46 | 38.7% |
| `reviewer` | 41 | 34.5% |
| `atomaton` | 29 | 24.4% |
| `designer` | 3 | 2.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,678 | 111 | 55 | 4.1% |
| `read` | 1,229 | 17 | 0 | 1.4% |
| `grep` | 382 | 2 | 2 | 0.5% |
| `write` | 331 | 5 | 0 | 1.5% |
| `fetch` | 291 | 41 | 0 | 14.1% |
| `edit` | 276 | 2 | 0 | 0.7% |
| `get_pr` | 101 | 0 | 0 | 0% |
| `get_check_runs` | 95 | 2 | 0 | 2.1% |
| `get_issue` | 95 | 0 | 0 | 0% |
| `load_skill` | 85 | 0 | 0 | 0% |
| `list` | 82 | 0 | 0 | 0% |
| `commit_and_push` | 80 | 7 | 0 | 8.8% |
| `check_merge_readiness` | 73 | 0 | 0 | 0% |
| `get_issue_comments` | 73 | 0 | 0 | 0% |
| `glob` | 70 | 0 | 0 | 0% |
| `get_pr_reviews` | 63 | 0 | 0 | 0% |
| `create_pr` | 61 | 1 | 0 | 1.6% |
| `get_pr_diff` | 61 | 0 | 0 | 0% |
| `get_branch` | 56 | 0 | 0 | 0% |
| `list_pr_review_comments` | 50 | 0 | 0 | 0% |
| `merge_pr` | 49 | 0 | 0 | 0% |
| `create_sub_issue` | 47 | 1 | 0 | 2.1% |
| `launch_sub_agent` | 35 | 0 | 0 | 0% |
| `request_close_issue` | 32 | 0 | 0 | 0% |
| `list_prs` | 15 | 0 | 0 | 0% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `update_pr` | 12 | 1 | 0 | 8.3% |
| `search_issues` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `delegate_large` | 8 | 0 | 0 | 0% |
| `search_remote_code` | 8 | 3 | 0 | 37.5% |
| `delegate` | 7 | 0 | 0 | 0% |
| `delegate_readonly` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `list_issues` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `merge_base_into_branch` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,831 | 68.4% |
| `edit` | 619 | 23.1% |
| `search` | 107 | 4% |
| `open` | 74 | 2.8% |
| `verify` | 47 | 1.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 73 | 85.9% |
| `web-search` | 5 | 5.9% |
| `vector-design` | 3 | 3.5% |
| `pipeline-setup` | 2 | 2.4% |
| `environment` | 1 | 1.2% |
| `secrets-in-a-check` | 1 | 1.2% |

## Last 30 days

119 sessions.

**Ran to an end without a report:** 23 of 110 sessions whose last run the core recorded as `completed` — 20.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**151,529,223 tokens** over 124 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.2% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 2,905,367 | 8,073,808 | 8,728,226 | 151,529,223 |
| messages per session | 112 | 188 | 277 | 473 | 13,589 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 46 | 38.7% |
| `reviewer` | 41 | 34.5% |
| `atomaton` | 29 | 24.4% |
| `designer` | 3 | 2.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,678 | 111 | 55 | 4.1% |
| `read` | 1,229 | 17 | 0 | 1.4% |
| `grep` | 382 | 2 | 2 | 0.5% |
| `write` | 331 | 5 | 0 | 1.5% |
| `fetch` | 291 | 41 | 0 | 14.1% |
| `edit` | 276 | 2 | 0 | 0.7% |
| `get_pr` | 101 | 0 | 0 | 0% |
| `get_check_runs` | 95 | 2 | 0 | 2.1% |
| `get_issue` | 95 | 0 | 0 | 0% |
| `load_skill` | 85 | 0 | 0 | 0% |
| `list` | 82 | 0 | 0 | 0% |
| `commit_and_push` | 80 | 7 | 0 | 8.8% |
| `check_merge_readiness` | 73 | 0 | 0 | 0% |
| `get_issue_comments` | 73 | 0 | 0 | 0% |
| `glob` | 70 | 0 | 0 | 0% |
| `get_pr_reviews` | 63 | 0 | 0 | 0% |
| `create_pr` | 61 | 1 | 0 | 1.6% |
| `get_pr_diff` | 61 | 0 | 0 | 0% |
| `get_branch` | 56 | 0 | 0 | 0% |
| `list_pr_review_comments` | 50 | 0 | 0 | 0% |
| `merge_pr` | 49 | 0 | 0 | 0% |
| `create_sub_issue` | 47 | 1 | 0 | 2.1% |
| `launch_sub_agent` | 35 | 0 | 0 | 0% |
| `request_close_issue` | 32 | 0 | 0 | 0% |
| `list_prs` | 15 | 0 | 0 | 0% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `update_pr` | 12 | 1 | 0 | 8.3% |
| `search_issues` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `delegate_large` | 8 | 0 | 0 | 0% |
| `search_remote_code` | 8 | 3 | 0 | 37.5% |
| `delegate` | 7 | 0 | 0 | 0% |
| `delegate_readonly` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `list_issues` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `merge_base_into_branch` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,831 | 68.4% |
| `edit` | 619 | 23.1% |
| `search` | 107 | 4% |
| `open` | 74 | 2.8% |
| `verify` | 47 | 1.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 73 | 85.9% |
| `web-search` | 5 | 5.9% |
| `vector-design` | 3 | 3.5% |
| `pipeline-setup` | 2 | 2.4% |
| `environment` | 1 | 1.2% |
| `secrets-in-a-check` | 1 | 1.2% |

## Last year

119 sessions.

**Ran to an end without a report:** 23 of 110 sessions whose last run the core recorded as `completed` — 20.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**151,529,223 tokens** over 124 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.2% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 2,905,367 | 8,073,808 | 8,728,226 | 151,529,223 |
| messages per session | 112 | 188 | 277 | 473 | 13,589 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 46 | 38.7% |
| `reviewer` | 41 | 34.5% |
| `atomaton` | 29 | 24.4% |
| `designer` | 3 | 2.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,678 | 111 | 55 | 4.1% |
| `read` | 1,229 | 17 | 0 | 1.4% |
| `grep` | 382 | 2 | 2 | 0.5% |
| `write` | 331 | 5 | 0 | 1.5% |
| `fetch` | 291 | 41 | 0 | 14.1% |
| `edit` | 276 | 2 | 0 | 0.7% |
| `get_pr` | 101 | 0 | 0 | 0% |
| `get_check_runs` | 95 | 2 | 0 | 2.1% |
| `get_issue` | 95 | 0 | 0 | 0% |
| `load_skill` | 85 | 0 | 0 | 0% |
| `list` | 82 | 0 | 0 | 0% |
| `commit_and_push` | 80 | 7 | 0 | 8.8% |
| `check_merge_readiness` | 73 | 0 | 0 | 0% |
| `get_issue_comments` | 73 | 0 | 0 | 0% |
| `glob` | 70 | 0 | 0 | 0% |
| `get_pr_reviews` | 63 | 0 | 0 | 0% |
| `create_pr` | 61 | 1 | 0 | 1.6% |
| `get_pr_diff` | 61 | 0 | 0 | 0% |
| `get_branch` | 56 | 0 | 0 | 0% |
| `list_pr_review_comments` | 50 | 0 | 0 | 0% |
| `merge_pr` | 49 | 0 | 0 | 0% |
| `create_sub_issue` | 47 | 1 | 0 | 2.1% |
| `launch_sub_agent` | 35 | 0 | 0 | 0% |
| `request_close_issue` | 32 | 0 | 0 | 0% |
| `list_prs` | 15 | 0 | 0 | 0% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `update_pr` | 12 | 1 | 0 | 8.3% |
| `search_issues` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `delegate_large` | 8 | 0 | 0 | 0% |
| `search_remote_code` | 8 | 3 | 0 | 37.5% |
| `delegate` | 7 | 0 | 0 | 0% |
| `delegate_readonly` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `list_issues` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `merge_base_into_branch` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,831 | 68.4% |
| `edit` | 619 | 23.1% |
| `search` | 107 | 4% |
| `open` | 74 | 2.8% |
| `verify` | 47 | 1.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 73 | 85.9% |
| `web-search` | 5 | 5.9% |
| `vector-design` | 3 | 3.5% |
| `pipeline-setup` | 2 | 2.4% |
| `environment` | 1 | 1.2% |
| `secrets-in-a-check` | 1 | 1.2% |

## All time

122 sessions.

**Ran to an end without a report:** 23 of 110 sessions whose last run the core recorded as `completed` — 20.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 3 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**151,529,223 tokens** over 124 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.2% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 2,905,367 | 8,073,808 | 8,728,226 | 151,529,223 |
| messages per session | 110 | 183 | 277 | 473 | 13,598 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 49 | 40.2% |
| `reviewer` | 41 | 33.6% |
| `atomaton` | 29 | 23.8% |
| `designer` | 3 | 2.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,678 | 111 | 55 | 4.1% |
| `read` | 1,229 | 17 | 0 | 1.4% |
| `grep` | 382 | 2 | 2 | 0.5% |
| `write` | 331 | 5 | 0 | 1.5% |
| `fetch` | 291 | 41 | 0 | 14.1% |
| `edit` | 276 | 2 | 0 | 0.7% |
| `get_pr` | 101 | 0 | 0 | 0% |
| `get_check_runs` | 95 | 2 | 0 | 2.1% |
| `get_issue` | 95 | 0 | 0 | 0% |
| `load_skill` | 85 | 0 | 0 | 0% |
| `list` | 82 | 0 | 0 | 0% |
| `commit_and_push` | 80 | 7 | 0 | 8.8% |
| `check_merge_readiness` | 73 | 0 | 0 | 0% |
| `get_issue_comments` | 73 | 0 | 0 | 0% |
| `glob` | 70 | 0 | 0 | 0% |
| `get_pr_reviews` | 63 | 0 | 0 | 0% |
| `create_pr` | 61 | 1 | 0 | 1.6% |
| `get_pr_diff` | 61 | 0 | 0 | 0% |
| `get_branch` | 56 | 0 | 0 | 0% |
| `list_pr_review_comments` | 50 | 0 | 0 | 0% |
| `merge_pr` | 49 | 0 | 0 | 0% |
| `create_sub_issue` | 47 | 1 | 0 | 2.1% |
| `launch_sub_agent` | 35 | 0 | 0 | 0% |
| `request_close_issue` | 32 | 0 | 0 | 0% |
| `list_prs` | 15 | 0 | 0 | 0% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `update_pr` | 12 | 1 | 0 | 8.3% |
| `search_issues` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `delegate_large` | 8 | 0 | 0 | 0% |
| `search_remote_code` | 8 | 3 | 0 | 37.5% |
| `delegate` | 7 | 0 | 0 | 0% |
| `delegate_readonly` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `list_issues` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `merge_base_into_branch` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,831 | 68.4% |
| `edit` | 619 | 23.1% |
| `search` | 107 | 4% |
| `open` | 74 | 2.8% |
| `verify` | 47 | 1.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 73 | 85.9% |
| `web-search` | 5 | 5.9% |
| `vector-design` | 3 | 3.5% |
| `pipeline-setup` | 2 | 2.4% |
| `environment` | 1 | 1.2% |
| `secrets-in-a-check` | 1 | 1.2% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

Nothing reported a problem alongside an answer.

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Servers never called:

- `svg_render`

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `gh-actions-surface`
- `invariant-shape`
- `on-demand-audit`
- `visual-design`
