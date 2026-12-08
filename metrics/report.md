# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-08.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 253 | 11.1% | 99 | 2,070 | 9 | 12.3 |
| Last 30 days | 253 | 11.1% | 99 | 2,070 | 9 | 12.3 |
| Last year | 253 | 11.1% | 99 | 2,070 | 9 | 12.3 |
| All time | 253 | 11.1% | 99 | 2,070 | 9 | 12.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 225 |
| `context_limit` | 18 |
| `failed` | 10 |

## Last 7 days

98 sessions.

**Ran to an end without a report:** 20 of 89 sessions whose last run the core recorded as `completed` — 22.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**123,418,019 tokens** over 88 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.5% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 827,038 | 3,537,072 | 8,728,226 | 8,728,226 | 123,418,019 |
| messages per session | 112 | 176 | 277 | 277 | 10,464 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 40 | 40.8% |
| `reviewer` | 33 | 33.7% |
| `atomaton` | 22 | 22.4% |
| `designer` | 3 | 3.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,177 | 95 | 36 | 4.4% |
| `read` | 1,045 | 14 | 0 | 1.3% |
| `write` | 307 | 3 | 0 | 1% |
| `grep` | 302 | 2 | 2 | 0.7% |
| `fetch` | 215 | 32 | 0 | 14.9% |
| `edit` | 201 | 0 | 0 | 0% |
| `get_issue` | 79 | 0 | 0 | 0% |
| `get_check_runs` | 75 | 2 | 0 | 2.7% |
| `get_pr` | 73 | 0 | 0 | 0% |
| `list` | 73 | 0 | 0 | 0% |
| `load_skill` | 71 | 0 | 0 | 0% |
| `get_issue_comments` | 59 | 0 | 0 | 0% |
| `commit_and_push` | 57 | 5 | 0 | 8.8% |
| `glob` | 56 | 0 | 0 | 0% |
| `get_pr_diff` | 55 | 0 | 0 | 0% |
| `check_merge_readiness` | 51 | 0 | 0 | 0% |
| `get_branch` | 46 | 0 | 0 | 0% |
| `get_pr_reviews` | 44 | 0 | 0 | 0% |
| `create_pr` | 41 | 1 | 0 | 2.4% |
| `merge_pr` | 37 | 0 | 0 | 0% |
| `create_sub_issue` | 36 | 1 | 0 | 2.8% |
| `list_pr_review_comments` | 36 | 0 | 0 | 0% |
| `request_close_issue` | 27 | 0 | 0 | 0% |
| `launch_sub_agent` | 24 | 0 | 0 | 0% |
| `list_prs` | 14 | 0 | 0 | 0% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `search_issues` | 10 | 0 | 0 | 0% |
| `delegate_large` | 8 | 0 | 0 | 0% |
| `create_root_issue` | 7 | 0 | 0 | 0% |
| `delegate_readonly` | 7 | 0 | 0 | 0% |
| `update_pr` | 7 | 1 | 0 | 14.3% |
| `delegate` | 6 | 0 | 0 | 0% |
| `search_remote_code` | 5 | 2 | 0 | 40% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `list_issues` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `merge_base_into_branch` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,454 | 66.8% |
| `edit` | 586 | 26.9% |
| `search` | 55 | 2.5% |
| `open` | 45 | 2.1% |
| `verify` | 37 | 1.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 64 | 90.1% |
| `vector-design` | 3 | 4.2% |
| `pipeline-setup` | 2 | 2.8% |
| `web-search` | 2 | 2.8% |

## Last 30 days

98 sessions.

**Ran to an end without a report:** 20 of 89 sessions whose last run the core recorded as `completed` — 22.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**123,418,019 tokens** over 88 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.5% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 827,038 | 3,537,072 | 8,728,226 | 8,728,226 | 123,418,019 |
| messages per session | 112 | 176 | 277 | 277 | 10,464 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 40 | 40.8% |
| `reviewer` | 33 | 33.7% |
| `atomaton` | 22 | 22.4% |
| `designer` | 3 | 3.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,177 | 95 | 36 | 4.4% |
| `read` | 1,045 | 14 | 0 | 1.3% |
| `write` | 307 | 3 | 0 | 1% |
| `grep` | 302 | 2 | 2 | 0.7% |
| `fetch` | 215 | 32 | 0 | 14.9% |
| `edit` | 201 | 0 | 0 | 0% |
| `get_issue` | 79 | 0 | 0 | 0% |
| `get_check_runs` | 75 | 2 | 0 | 2.7% |
| `get_pr` | 73 | 0 | 0 | 0% |
| `list` | 73 | 0 | 0 | 0% |
| `load_skill` | 71 | 0 | 0 | 0% |
| `get_issue_comments` | 59 | 0 | 0 | 0% |
| `commit_and_push` | 57 | 5 | 0 | 8.8% |
| `glob` | 56 | 0 | 0 | 0% |
| `get_pr_diff` | 55 | 0 | 0 | 0% |
| `check_merge_readiness` | 51 | 0 | 0 | 0% |
| `get_branch` | 46 | 0 | 0 | 0% |
| `get_pr_reviews` | 44 | 0 | 0 | 0% |
| `create_pr` | 41 | 1 | 0 | 2.4% |
| `merge_pr` | 37 | 0 | 0 | 0% |
| `create_sub_issue` | 36 | 1 | 0 | 2.8% |
| `list_pr_review_comments` | 36 | 0 | 0 | 0% |
| `request_close_issue` | 27 | 0 | 0 | 0% |
| `launch_sub_agent` | 24 | 0 | 0 | 0% |
| `list_prs` | 14 | 0 | 0 | 0% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `search_issues` | 10 | 0 | 0 | 0% |
| `delegate_large` | 8 | 0 | 0 | 0% |
| `create_root_issue` | 7 | 0 | 0 | 0% |
| `delegate_readonly` | 7 | 0 | 0 | 0% |
| `update_pr` | 7 | 1 | 0 | 14.3% |
| `delegate` | 6 | 0 | 0 | 0% |
| `search_remote_code` | 5 | 2 | 0 | 40% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `list_issues` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `merge_base_into_branch` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,454 | 66.8% |
| `edit` | 586 | 26.9% |
| `search` | 55 | 2.5% |
| `open` | 45 | 2.1% |
| `verify` | 37 | 1.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 64 | 90.1% |
| `vector-design` | 3 | 4.2% |
| `pipeline-setup` | 2 | 2.8% |
| `web-search` | 2 | 2.8% |

## Last year

98 sessions.

**Ran to an end without a report:** 20 of 89 sessions whose last run the core recorded as `completed` — 22.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**123,418,019 tokens** over 88 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.5% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 827,038 | 3,537,072 | 8,728,226 | 8,728,226 | 123,418,019 |
| messages per session | 112 | 176 | 277 | 277 | 10,464 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 40 | 40.8% |
| `reviewer` | 33 | 33.7% |
| `atomaton` | 22 | 22.4% |
| `designer` | 3 | 3.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,177 | 95 | 36 | 4.4% |
| `read` | 1,045 | 14 | 0 | 1.3% |
| `write` | 307 | 3 | 0 | 1% |
| `grep` | 302 | 2 | 2 | 0.7% |
| `fetch` | 215 | 32 | 0 | 14.9% |
| `edit` | 201 | 0 | 0 | 0% |
| `get_issue` | 79 | 0 | 0 | 0% |
| `get_check_runs` | 75 | 2 | 0 | 2.7% |
| `get_pr` | 73 | 0 | 0 | 0% |
| `list` | 73 | 0 | 0 | 0% |
| `load_skill` | 71 | 0 | 0 | 0% |
| `get_issue_comments` | 59 | 0 | 0 | 0% |
| `commit_and_push` | 57 | 5 | 0 | 8.8% |
| `glob` | 56 | 0 | 0 | 0% |
| `get_pr_diff` | 55 | 0 | 0 | 0% |
| `check_merge_readiness` | 51 | 0 | 0 | 0% |
| `get_branch` | 46 | 0 | 0 | 0% |
| `get_pr_reviews` | 44 | 0 | 0 | 0% |
| `create_pr` | 41 | 1 | 0 | 2.4% |
| `merge_pr` | 37 | 0 | 0 | 0% |
| `create_sub_issue` | 36 | 1 | 0 | 2.8% |
| `list_pr_review_comments` | 36 | 0 | 0 | 0% |
| `request_close_issue` | 27 | 0 | 0 | 0% |
| `launch_sub_agent` | 24 | 0 | 0 | 0% |
| `list_prs` | 14 | 0 | 0 | 0% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `search_issues` | 10 | 0 | 0 | 0% |
| `delegate_large` | 8 | 0 | 0 | 0% |
| `create_root_issue` | 7 | 0 | 0 | 0% |
| `delegate_readonly` | 7 | 0 | 0 | 0% |
| `update_pr` | 7 | 1 | 0 | 14.3% |
| `delegate` | 6 | 0 | 0 | 0% |
| `search_remote_code` | 5 | 2 | 0 | 40% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `list_issues` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `merge_base_into_branch` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,454 | 66.8% |
| `edit` | 586 | 26.9% |
| `search` | 55 | 2.5% |
| `open` | 45 | 2.1% |
| `verify` | 37 | 1.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 64 | 90.1% |
| `vector-design` | 3 | 4.2% |
| `pipeline-setup` | 2 | 2.8% |
| `web-search` | 2 | 2.8% |

## All time

101 sessions.

**Ran to an end without a report:** 20 of 89 sessions whose last run the core recorded as `completed` — 22.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 3 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**123,418,019 tokens** over 88 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.5% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 827,038 | 3,537,072 | 8,728,226 | 8,728,226 | 123,418,019 |
| messages per session | 109 | 171 | 261 | 277 | 10,473 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 43 | 42.6% |
| `reviewer` | 33 | 32.7% |
| `atomaton` | 22 | 21.8% |
| `designer` | 3 | 3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,177 | 95 | 36 | 4.4% |
| `read` | 1,045 | 14 | 0 | 1.3% |
| `write` | 307 | 3 | 0 | 1% |
| `grep` | 302 | 2 | 2 | 0.7% |
| `fetch` | 215 | 32 | 0 | 14.9% |
| `edit` | 201 | 0 | 0 | 0% |
| `get_issue` | 79 | 0 | 0 | 0% |
| `get_check_runs` | 75 | 2 | 0 | 2.7% |
| `get_pr` | 73 | 0 | 0 | 0% |
| `list` | 73 | 0 | 0 | 0% |
| `load_skill` | 71 | 0 | 0 | 0% |
| `get_issue_comments` | 59 | 0 | 0 | 0% |
| `commit_and_push` | 57 | 5 | 0 | 8.8% |
| `glob` | 56 | 0 | 0 | 0% |
| `get_pr_diff` | 55 | 0 | 0 | 0% |
| `check_merge_readiness` | 51 | 0 | 0 | 0% |
| `get_branch` | 46 | 0 | 0 | 0% |
| `get_pr_reviews` | 44 | 0 | 0 | 0% |
| `create_pr` | 41 | 1 | 0 | 2.4% |
| `merge_pr` | 37 | 0 | 0 | 0% |
| `create_sub_issue` | 36 | 1 | 0 | 2.8% |
| `list_pr_review_comments` | 36 | 0 | 0 | 0% |
| `request_close_issue` | 27 | 0 | 0 | 0% |
| `launch_sub_agent` | 24 | 0 | 0 | 0% |
| `list_prs` | 14 | 0 | 0 | 0% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `search_issues` | 10 | 0 | 0 | 0% |
| `delegate_large` | 8 | 0 | 0 | 0% |
| `create_root_issue` | 7 | 0 | 0 | 0% |
| `delegate_readonly` | 7 | 0 | 0 | 0% |
| `update_pr` | 7 | 1 | 0 | 14.3% |
| `delegate` | 6 | 0 | 0 | 0% |
| `search_remote_code` | 5 | 2 | 0 | 40% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `list_issues` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `merge_base_into_branch` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,454 | 66.8% |
| `edit` | 586 | 26.9% |
| `search` | 55 | 2.5% |
| `open` | 45 | 2.1% |
| `verify` | 37 | 1.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 64 | 90.1% |
| `vector-design` | 3 | 4.2% |
| `pipeline-setup` | 2 | 2.8% |
| `web-search` | 2 | 2.8% |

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
