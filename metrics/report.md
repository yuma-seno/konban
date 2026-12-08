# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-08.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 259 | 10.8% | 99 | 2,070 | 9 | 12.3 |
| Last 30 days | 259 | 10.8% | 99 | 2,070 | 9 | 12.3 |
| Last year | 259 | 10.8% | 99 | 2,070 | 9 | 12.3 |
| All time | 259 | 10.8% | 99 | 2,070 | 9 | 12.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 231 |
| `context_limit` | 18 |
| `failed` | 10 |

## Last 7 days

101 sessions.

**Ran to an end without a report:** 19 of 92 sessions whose last run the core recorded as `completed` — 20.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**127,252,969 tokens** over 93 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.5% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 819,778 | 3,048,409 | 8,728,226 | 8,728,226 | 127,252,969 |
| messages per session | 109 | 174 | 261 | 277 | 10,616 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 40 | 39.6% |
| `reviewer` | 34 | 33.7% |
| `atomaton` | 24 | 23.8% |
| `designer` | 3 | 3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,192 | 95 | 37 | 4.3% |
| `read` | 1,063 | 15 | 0 | 1.4% |
| `grep` | 314 | 2 | 2 | 0.6% |
| `write` | 307 | 3 | 0 | 1% |
| `fetch` | 215 | 32 | 0 | 14.9% |
| `edit` | 203 | 0 | 0 | 0% |
| `get_issue` | 80 | 0 | 0 | 0% |
| `get_check_runs` | 77 | 2 | 0 | 2.6% |
| `get_pr` | 76 | 0 | 0 | 0% |
| `list` | 76 | 0 | 0 | 0% |
| `load_skill` | 73 | 0 | 0 | 0% |
| `commit_and_push` | 60 | 5 | 0 | 8.3% |
| `get_issue_comments` | 60 | 0 | 0 | 0% |
| `glob` | 57 | 0 | 0 | 0% |
| `get_pr_diff` | 55 | 0 | 0 | 0% |
| `check_merge_readiness` | 54 | 0 | 0 | 0% |
| `get_branch` | 46 | 0 | 0 | 0% |
| `get_pr_reviews` | 46 | 0 | 0 | 0% |
| `create_pr` | 42 | 1 | 0 | 2.4% |
| `list_pr_review_comments` | 37 | 0 | 0 | 0% |
| `merge_pr` | 37 | 0 | 0 | 0% |
| `create_sub_issue` | 36 | 1 | 0 | 2.8% |
| `request_close_issue` | 27 | 0 | 0 | 0% |
| `launch_sub_agent` | 24 | 0 | 0 | 0% |
| `list_prs` | 14 | 0 | 0 | 0% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `search_issues` | 10 | 0 | 0 | 0% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `delegate_large` | 8 | 0 | 0 | 0% |
| `update_pr` | 8 | 1 | 0 | 12.5% |
| `delegate_readonly` | 7 | 0 | 0 | 0% |
| `delegate` | 6 | 0 | 0 | 0% |
| `search_remote_code` | 5 | 2 | 0 | 40% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `list_issues` | 2 | 0 | 0 | 0% |
| `merge_base_into_branch` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,464 | 66.8% |
| `edit` | 587 | 26.8% |
| `search` | 56 | 2.6% |
| `open` | 48 | 2.2% |
| `verify` | 37 | 1.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 66 | 90.4% |
| `vector-design` | 3 | 4.1% |
| `pipeline-setup` | 2 | 2.7% |
| `web-search` | 2 | 2.7% |

## Last 30 days

101 sessions.

**Ran to an end without a report:** 19 of 92 sessions whose last run the core recorded as `completed` — 20.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**127,252,969 tokens** over 93 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.5% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 819,778 | 3,048,409 | 8,728,226 | 8,728,226 | 127,252,969 |
| messages per session | 109 | 174 | 261 | 277 | 10,616 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 40 | 39.6% |
| `reviewer` | 34 | 33.7% |
| `atomaton` | 24 | 23.8% |
| `designer` | 3 | 3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,192 | 95 | 37 | 4.3% |
| `read` | 1,063 | 15 | 0 | 1.4% |
| `grep` | 314 | 2 | 2 | 0.6% |
| `write` | 307 | 3 | 0 | 1% |
| `fetch` | 215 | 32 | 0 | 14.9% |
| `edit` | 203 | 0 | 0 | 0% |
| `get_issue` | 80 | 0 | 0 | 0% |
| `get_check_runs` | 77 | 2 | 0 | 2.6% |
| `get_pr` | 76 | 0 | 0 | 0% |
| `list` | 76 | 0 | 0 | 0% |
| `load_skill` | 73 | 0 | 0 | 0% |
| `commit_and_push` | 60 | 5 | 0 | 8.3% |
| `get_issue_comments` | 60 | 0 | 0 | 0% |
| `glob` | 57 | 0 | 0 | 0% |
| `get_pr_diff` | 55 | 0 | 0 | 0% |
| `check_merge_readiness` | 54 | 0 | 0 | 0% |
| `get_branch` | 46 | 0 | 0 | 0% |
| `get_pr_reviews` | 46 | 0 | 0 | 0% |
| `create_pr` | 42 | 1 | 0 | 2.4% |
| `list_pr_review_comments` | 37 | 0 | 0 | 0% |
| `merge_pr` | 37 | 0 | 0 | 0% |
| `create_sub_issue` | 36 | 1 | 0 | 2.8% |
| `request_close_issue` | 27 | 0 | 0 | 0% |
| `launch_sub_agent` | 24 | 0 | 0 | 0% |
| `list_prs` | 14 | 0 | 0 | 0% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `search_issues` | 10 | 0 | 0 | 0% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `delegate_large` | 8 | 0 | 0 | 0% |
| `update_pr` | 8 | 1 | 0 | 12.5% |
| `delegate_readonly` | 7 | 0 | 0 | 0% |
| `delegate` | 6 | 0 | 0 | 0% |
| `search_remote_code` | 5 | 2 | 0 | 40% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `list_issues` | 2 | 0 | 0 | 0% |
| `merge_base_into_branch` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,464 | 66.8% |
| `edit` | 587 | 26.8% |
| `search` | 56 | 2.6% |
| `open` | 48 | 2.2% |
| `verify` | 37 | 1.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 66 | 90.4% |
| `vector-design` | 3 | 4.1% |
| `pipeline-setup` | 2 | 2.7% |
| `web-search` | 2 | 2.7% |

## Last year

101 sessions.

**Ran to an end without a report:** 19 of 92 sessions whose last run the core recorded as `completed` — 20.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**127,252,969 tokens** over 93 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.5% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 819,778 | 3,048,409 | 8,728,226 | 8,728,226 | 127,252,969 |
| messages per session | 109 | 174 | 261 | 277 | 10,616 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 40 | 39.6% |
| `reviewer` | 34 | 33.7% |
| `atomaton` | 24 | 23.8% |
| `designer` | 3 | 3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,192 | 95 | 37 | 4.3% |
| `read` | 1,063 | 15 | 0 | 1.4% |
| `grep` | 314 | 2 | 2 | 0.6% |
| `write` | 307 | 3 | 0 | 1% |
| `fetch` | 215 | 32 | 0 | 14.9% |
| `edit` | 203 | 0 | 0 | 0% |
| `get_issue` | 80 | 0 | 0 | 0% |
| `get_check_runs` | 77 | 2 | 0 | 2.6% |
| `get_pr` | 76 | 0 | 0 | 0% |
| `list` | 76 | 0 | 0 | 0% |
| `load_skill` | 73 | 0 | 0 | 0% |
| `commit_and_push` | 60 | 5 | 0 | 8.3% |
| `get_issue_comments` | 60 | 0 | 0 | 0% |
| `glob` | 57 | 0 | 0 | 0% |
| `get_pr_diff` | 55 | 0 | 0 | 0% |
| `check_merge_readiness` | 54 | 0 | 0 | 0% |
| `get_branch` | 46 | 0 | 0 | 0% |
| `get_pr_reviews` | 46 | 0 | 0 | 0% |
| `create_pr` | 42 | 1 | 0 | 2.4% |
| `list_pr_review_comments` | 37 | 0 | 0 | 0% |
| `merge_pr` | 37 | 0 | 0 | 0% |
| `create_sub_issue` | 36 | 1 | 0 | 2.8% |
| `request_close_issue` | 27 | 0 | 0 | 0% |
| `launch_sub_agent` | 24 | 0 | 0 | 0% |
| `list_prs` | 14 | 0 | 0 | 0% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `search_issues` | 10 | 0 | 0 | 0% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `delegate_large` | 8 | 0 | 0 | 0% |
| `update_pr` | 8 | 1 | 0 | 12.5% |
| `delegate_readonly` | 7 | 0 | 0 | 0% |
| `delegate` | 6 | 0 | 0 | 0% |
| `search_remote_code` | 5 | 2 | 0 | 40% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `list_issues` | 2 | 0 | 0 | 0% |
| `merge_base_into_branch` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,464 | 66.8% |
| `edit` | 587 | 26.8% |
| `search` | 56 | 2.6% |
| `open` | 48 | 2.2% |
| `verify` | 37 | 1.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 66 | 90.4% |
| `vector-design` | 3 | 4.1% |
| `pipeline-setup` | 2 | 2.7% |
| `web-search` | 2 | 2.7% |

## All time

104 sessions.

**Ran to an end without a report:** 19 of 92 sessions whose last run the core recorded as `completed` — 20.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 3 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**127,252,969 tokens** over 93 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.5% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 819,778 | 3,048,409 | 8,728,226 | 8,728,226 | 127,252,969 |
| messages per session | 109 | 174 | 261 | 277 | 10,625 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 43 | 41.3% |
| `reviewer` | 34 | 32.7% |
| `atomaton` | 24 | 23.1% |
| `designer` | 3 | 2.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,192 | 95 | 37 | 4.3% |
| `read` | 1,063 | 15 | 0 | 1.4% |
| `grep` | 314 | 2 | 2 | 0.6% |
| `write` | 307 | 3 | 0 | 1% |
| `fetch` | 215 | 32 | 0 | 14.9% |
| `edit` | 203 | 0 | 0 | 0% |
| `get_issue` | 80 | 0 | 0 | 0% |
| `get_check_runs` | 77 | 2 | 0 | 2.6% |
| `get_pr` | 76 | 0 | 0 | 0% |
| `list` | 76 | 0 | 0 | 0% |
| `load_skill` | 73 | 0 | 0 | 0% |
| `commit_and_push` | 60 | 5 | 0 | 8.3% |
| `get_issue_comments` | 60 | 0 | 0 | 0% |
| `glob` | 57 | 0 | 0 | 0% |
| `get_pr_diff` | 55 | 0 | 0 | 0% |
| `check_merge_readiness` | 54 | 0 | 0 | 0% |
| `get_branch` | 46 | 0 | 0 | 0% |
| `get_pr_reviews` | 46 | 0 | 0 | 0% |
| `create_pr` | 42 | 1 | 0 | 2.4% |
| `list_pr_review_comments` | 37 | 0 | 0 | 0% |
| `merge_pr` | 37 | 0 | 0 | 0% |
| `create_sub_issue` | 36 | 1 | 0 | 2.8% |
| `request_close_issue` | 27 | 0 | 0 | 0% |
| `launch_sub_agent` | 24 | 0 | 0 | 0% |
| `list_prs` | 14 | 0 | 0 | 0% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `search_issues` | 10 | 0 | 0 | 0% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `delegate_large` | 8 | 0 | 0 | 0% |
| `update_pr` | 8 | 1 | 0 | 12.5% |
| `delegate_readonly` | 7 | 0 | 0 | 0% |
| `delegate` | 6 | 0 | 0 | 0% |
| `search_remote_code` | 5 | 2 | 0 | 40% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `list_issues` | 2 | 0 | 0 | 0% |
| `merge_base_into_branch` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,464 | 66.8% |
| `edit` | 587 | 26.8% |
| `search` | 56 | 2.6% |
| `open` | 48 | 2.2% |
| `verify` | 37 | 1.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 66 | 90.4% |
| `vector-design` | 3 | 4.1% |
| `pipeline-setup` | 2 | 2.7% |
| `web-search` | 2 | 2.7% |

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
- `environment`
- `gh-actions-surface`
- `invariant-shape`
- `on-demand-audit`
- `secrets-in-a-check`
- `visual-design`
