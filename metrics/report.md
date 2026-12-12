# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-12.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,681 | 2% | 68 | 1,848 | 3 | 19.0 |
| Last 30 days | 1,980 | 3.1% | 71 | 2,070 | 3 | 19.5 |
| Last year | 1,980 | 3.1% | 71 | 2,070 | 3 | 19.5 |
| All time | 1,980 | 3.1% | 71 | 2,070 | 3 | 19.5 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,919 |
| `failed` | 43 |
| `context_limit` | 18 |

## Last 7 days

146 sessions.

**Ran to an end without a report:** 33 of 141 sessions whose last run the core recorded as `completed` — 23.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**180,842,473 tokens** over 153 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**86.5% of that prompt was served from cache**, over the 152 of 153 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 760,040 | 2,601,108 | 8,728,226 | 9,504,367 | 180,842,473 |
| messages per session | 132 | 207 | 388 | 473 | 19,213 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 51 | 34.9% |
| `engineer` | 47 | 32.2% |
| `atomaton` | 45 | 30.8% |
| `designer` | 3 | 2.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,600 | 73 | 61 | 2.8% |
| `read` | 1,264 | 16 | 0 | 1.3% |
| `grep` | 432 | 3 | 2 | 0.7% |
| `edit` | 346 | 6 | 0 | 1.7% |
| `fetch` | 339 | 59 | 0 | 17.4% |
| `write` | 218 | 6 | 0 | 2.8% |
| `get_check_runs` | 117 | 3 | 0 | 2.6% |
| `get_pr` | 111 | 0 | 0 | 0% |
| `commit_and_push` | 93 | 5 | 0 | 5.4% |
| `load_skill` | 92 | 0 | 0 | 0% |
| `check_merge_readiness` | 90 | 0 | 0 | 0% |
| `get_issue` | 83 | 0 | 0 | 0% |
| `create_pr` | 74 | 2 | 0 | 2.7% |
| `glob` | 74 | 0 | 0 | 0% |
| `list` | 73 | 0 | 0 | 0% |
| `get_pr_reviews` | 69 | 0 | 0 | 0% |
| `get_issue_comments` | 65 | 0 | 0 | 0% |
| `get_pr_diff` | 62 | 0 | 0 | 0% |
| `get_branch` | 60 | 0 | 0 | 0% |
| `list_pr_review_comments` | 54 | 0 | 0 | 0% |
| `merge_pr` | 53 | 0 | 0 | 0% |
| `create_sub_issue` | 50 | 1 | 0 | 2% |
| `launch_sub_agent` | 38 | 0 | 0 | 0% |
| `request_close_issue` | 32 | 1 | 0 | 3.1% |
| `update_pr` | 18 | 3 | 0 | 16.7% |
| `list_prs` | 14 | 0 | 0 | 0% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `search_issues` | 13 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `search_remote_code` | 8 | 3 | 0 | 37.5% |
| `create_root_issue` | 7 | 0 | 0 | 0% |
| `delegate` | 6 | 0 | 0 | 0% |
| `list_issues` | 6 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `merge_base_into_branch` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |
| `sync_branch` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,692 | 65.1% |
| `edit` | 548 | 21.1% |
| `search` | 173 | 6.7% |
| `open` | 114 | 4.4% |
| `verify` | 73 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 76 | 82.6% |
| `web-search` | 8 | 8.7% |
| `vector-design` | 3 | 3.3% |
| `pipeline-setup` | 2 | 2.2% |
| `environment` | 1 | 1.1% |
| `invariant-shape` | 1 | 1.1% |
| `secrets-in-a-check` | 1 | 1.1% |

## Last 30 days

163 sessions.

**Ran to an end without a report:** 35 of 154 sessions whose last run the core recorded as `completed` — 22.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**205,274,754 tokens** over 171 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.2% of that prompt was served from cache**, over the 170 of 171 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 2,620,953 | 8,728,226 | 9,504,367 | 205,274,754 |
| messages per session | 132 | 207 | 388 | 473 | 21,268 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 56 | 34.4% |
| `reviewer` | 55 | 33.7% |
| `atomaton` | 49 | 30.1% |
| `designer` | 3 | 1.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,147 | 124 | 72 | 3.9% |
| `read` | 1,399 | 19 | 0 | 1.4% |
| `grep` | 477 | 3 | 2 | 0.6% |
| `edit` | 405 | 6 | 0 | 1.5% |
| `fetch` | 388 | 59 | 0 | 15.2% |
| `write` | 341 | 6 | 0 | 1.8% |
| `get_check_runs` | 123 | 3 | 0 | 2.4% |
| `get_pr` | 121 | 0 | 0 | 0% |
| `commit_and_push` | 105 | 7 | 0 | 6.7% |
| `load_skill` | 104 | 0 | 0 | 0% |
| `get_issue` | 101 | 0 | 0 | 0% |
| `check_merge_readiness` | 94 | 0 | 0 | 0% |
| `list` | 89 | 0 | 0 | 0% |
| `get_issue_comments` | 81 | 0 | 0 | 0% |
| `glob` | 81 | 0 | 0 | 0% |
| `create_pr` | 79 | 2 | 0 | 2.5% |
| `get_pr_reviews` | 73 | 0 | 0 | 0% |
| `get_branch` | 70 | 0 | 0 | 0% |
| `get_pr_diff` | 68 | 0 | 0 | 0% |
| `merge_pr` | 57 | 0 | 0 | 0% |
| `list_pr_review_comments` | 56 | 0 | 0 | 0% |
| `create_sub_issue` | 50 | 1 | 0 | 2% |
| `launch_sub_agent` | 38 | 0 | 0 | 0% |
| `request_close_issue` | 37 | 1 | 0 | 2.7% |
| `update_pr` | 20 | 3 | 0 | 15% |
| `list_prs` | 16 | 0 | 0 | 0% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `search_issues` | 13 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `search_remote_code` | 9 | 3 | 0 | 33.3% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `delegate` | 7 | 0 | 0 | 0% |
| `list_issues` | 6 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `merge_base_into_branch` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,095 | 66.6% |
| `edit` | 667 | 21.2% |
| `search` | 180 | 5.7% |
| `open` | 121 | 3.8% |
| `verify` | 84 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 87 | 83.7% |
| `web-search` | 8 | 7.7% |
| `pipeline-setup` | 3 | 2.9% |
| `vector-design` | 3 | 2.9% |
| `environment` | 1 | 1% |
| `invariant-shape` | 1 | 1% |
| `secrets-in-a-check` | 1 | 1% |

## Last year

163 sessions.

**Ran to an end without a report:** 35 of 154 sessions whose last run the core recorded as `completed` — 22.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**205,274,754 tokens** over 171 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.2% of that prompt was served from cache**, over the 170 of 171 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 2,620,953 | 8,728,226 | 9,504,367 | 205,274,754 |
| messages per session | 132 | 207 | 388 | 473 | 21,268 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 56 | 34.4% |
| `reviewer` | 55 | 33.7% |
| `atomaton` | 49 | 30.1% |
| `designer` | 3 | 1.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,147 | 124 | 72 | 3.9% |
| `read` | 1,399 | 19 | 0 | 1.4% |
| `grep` | 477 | 3 | 2 | 0.6% |
| `edit` | 405 | 6 | 0 | 1.5% |
| `fetch` | 388 | 59 | 0 | 15.2% |
| `write` | 341 | 6 | 0 | 1.8% |
| `get_check_runs` | 123 | 3 | 0 | 2.4% |
| `get_pr` | 121 | 0 | 0 | 0% |
| `commit_and_push` | 105 | 7 | 0 | 6.7% |
| `load_skill` | 104 | 0 | 0 | 0% |
| `get_issue` | 101 | 0 | 0 | 0% |
| `check_merge_readiness` | 94 | 0 | 0 | 0% |
| `list` | 89 | 0 | 0 | 0% |
| `get_issue_comments` | 81 | 0 | 0 | 0% |
| `glob` | 81 | 0 | 0 | 0% |
| `create_pr` | 79 | 2 | 0 | 2.5% |
| `get_pr_reviews` | 73 | 0 | 0 | 0% |
| `get_branch` | 70 | 0 | 0 | 0% |
| `get_pr_diff` | 68 | 0 | 0 | 0% |
| `merge_pr` | 57 | 0 | 0 | 0% |
| `list_pr_review_comments` | 56 | 0 | 0 | 0% |
| `create_sub_issue` | 50 | 1 | 0 | 2% |
| `launch_sub_agent` | 38 | 0 | 0 | 0% |
| `request_close_issue` | 37 | 1 | 0 | 2.7% |
| `update_pr` | 20 | 3 | 0 | 15% |
| `list_prs` | 16 | 0 | 0 | 0% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `search_issues` | 13 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `search_remote_code` | 9 | 3 | 0 | 33.3% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `delegate` | 7 | 0 | 0 | 0% |
| `list_issues` | 6 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `merge_base_into_branch` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,095 | 66.6% |
| `edit` | 667 | 21.2% |
| `search` | 180 | 5.7% |
| `open` | 121 | 3.8% |
| `verify` | 84 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 87 | 83.7% |
| `web-search` | 8 | 7.7% |
| `pipeline-setup` | 3 | 2.9% |
| `vector-design` | 3 | 2.9% |
| `environment` | 1 | 1% |
| `invariant-shape` | 1 | 1% |
| `secrets-in-a-check` | 1 | 1% |

## All time

166 sessions.

**Ran to an end without a report:** 35 of 154 sessions whose last run the core recorded as `completed` — 22.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 3 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**205,274,754 tokens** over 171 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.2% of that prompt was served from cache**, over the 170 of 171 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 2,620,953 | 8,728,226 | 9,504,367 | 205,274,754 |
| messages per session | 130 | 207 | 388 | 473 | 21,277 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 59 | 35.5% |
| `reviewer` | 55 | 33.1% |
| `atomaton` | 49 | 29.5% |
| `designer` | 3 | 1.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,147 | 124 | 72 | 3.9% |
| `read` | 1,399 | 19 | 0 | 1.4% |
| `grep` | 477 | 3 | 2 | 0.6% |
| `edit` | 405 | 6 | 0 | 1.5% |
| `fetch` | 388 | 59 | 0 | 15.2% |
| `write` | 341 | 6 | 0 | 1.8% |
| `get_check_runs` | 123 | 3 | 0 | 2.4% |
| `get_pr` | 121 | 0 | 0 | 0% |
| `commit_and_push` | 105 | 7 | 0 | 6.7% |
| `load_skill` | 104 | 0 | 0 | 0% |
| `get_issue` | 101 | 0 | 0 | 0% |
| `check_merge_readiness` | 94 | 0 | 0 | 0% |
| `list` | 89 | 0 | 0 | 0% |
| `get_issue_comments` | 81 | 0 | 0 | 0% |
| `glob` | 81 | 0 | 0 | 0% |
| `create_pr` | 79 | 2 | 0 | 2.5% |
| `get_pr_reviews` | 73 | 0 | 0 | 0% |
| `get_branch` | 70 | 0 | 0 | 0% |
| `get_pr_diff` | 68 | 0 | 0 | 0% |
| `merge_pr` | 57 | 0 | 0 | 0% |
| `list_pr_review_comments` | 56 | 0 | 0 | 0% |
| `create_sub_issue` | 50 | 1 | 0 | 2% |
| `launch_sub_agent` | 38 | 0 | 0 | 0% |
| `request_close_issue` | 37 | 1 | 0 | 2.7% |
| `update_pr` | 20 | 3 | 0 | 15% |
| `list_prs` | 16 | 0 | 0 | 0% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `search_issues` | 13 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `search_remote_code` | 9 | 3 | 0 | 33.3% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `delegate` | 7 | 0 | 0 | 0% |
| `list_issues` | 6 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `merge_base_into_branch` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,095 | 66.6% |
| `edit` | 667 | 21.2% |
| `search` | 180 | 5.7% |
| `open` | 121 | 3.8% |
| `verify` | 84 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 87 | 83.7% |
| `web-search` | 8 | 7.7% |
| `pipeline-setup` | 3 | 2.9% |
| `vector-design` | 3 | 2.9% |
| `environment` | 1 | 1% |
| `invariant-shape` | 1 | 1% |
| `secrets-in-a-check` | 1 | 1% |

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
- `on-demand-audit`
- `visual-design`
