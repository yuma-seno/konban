# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-09.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 498 | 6.6% | 80 | 2,070 | 6 | 15.0 |
| Last 30 days | 498 | 6.6% | 80 | 2,070 | 6 | 15.0 |
| Last year | 498 | 6.6% | 80 | 2,070 | 6 | 15.0 |
| All time | 498 | 6.6% | 80 | 2,070 | 6 | 15.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 465 |
| `context_limit` | 18 |
| `failed` | 15 |

## Last 7 days

121 sessions.

**Ran to an end without a report:** 25 of 112 sessions whose last run the core recorded as `completed` — 22.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**152,108,216 tokens** over 125 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.2% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 760,040 | 2,905,367 | 8,073,808 | 8,728,226 | 152,108,216 |
| messages per session | 112 | 183 | 277 | 473 | 13,799 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 47 | 38.8% |
| `reviewer` | 42 | 34.7% |
| `atomaton` | 29 | 24% |
| `designer` | 3 | 2.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,708 | 111 | 57 | 4.1% |
| `read` | 1,244 | 17 | 0 | 1.4% |
| `grep` | 386 | 2 | 2 | 0.5% |
| `write` | 333 | 6 | 0 | 1.8% |
| `fetch` | 295 | 41 | 0 | 13.9% |
| `edit` | 286 | 2 | 0 | 0.7% |
| `get_pr` | 104 | 0 | 0 | 0% |
| `get_check_runs` | 96 | 2 | 0 | 2.1% |
| `get_issue` | 96 | 0 | 0 | 0% |
| `load_skill` | 87 | 0 | 0 | 0% |
| `list` | 82 | 0 | 0 | 0% |
| `commit_and_push` | 81 | 7 | 0 | 8.6% |
| `get_issue_comments` | 75 | 0 | 0 | 0% |
| `check_merge_readiness` | 74 | 0 | 0 | 0% |
| `glob` | 71 | 0 | 0 | 0% |
| `get_pr_reviews` | 64 | 0 | 0 | 0% |
| `create_pr` | 62 | 1 | 0 | 1.6% |
| `get_pr_diff` | 62 | 0 | 0 | 0% |
| `get_branch` | 57 | 0 | 0 | 0% |
| `list_pr_review_comments` | 51 | 0 | 0 | 0% |
| `merge_pr` | 50 | 0 | 0 | 0% |
| `create_sub_issue` | 48 | 1 | 0 | 2.1% |
| `launch_sub_agent` | 36 | 0 | 0 | 0% |
| `request_close_issue` | 32 | 0 | 0 | 0% |
| `list_prs` | 16 | 0 | 0 | 0% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `search_issues` | 13 | 0 | 0 | 0% |
| `update_pr` | 12 | 1 | 0 | 8.3% |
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
| `other` | 1,855 | 68.5% |
| `edit` | 621 | 22.9% |
| `search` | 109 | 4% |
| `open` | 76 | 2.8% |
| `verify` | 47 | 1.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 74 | 85.1% |
| `web-search` | 6 | 6.9% |
| `vector-design` | 3 | 3.4% |
| `pipeline-setup` | 2 | 2.3% |
| `environment` | 1 | 1.1% |
| `secrets-in-a-check` | 1 | 1.1% |

## Last 30 days

121 sessions.

**Ran to an end without a report:** 25 of 112 sessions whose last run the core recorded as `completed` — 22.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**152,108,216 tokens** over 125 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.2% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 760,040 | 2,905,367 | 8,073,808 | 8,728,226 | 152,108,216 |
| messages per session | 112 | 183 | 277 | 473 | 13,799 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 47 | 38.8% |
| `reviewer` | 42 | 34.7% |
| `atomaton` | 29 | 24% |
| `designer` | 3 | 2.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,708 | 111 | 57 | 4.1% |
| `read` | 1,244 | 17 | 0 | 1.4% |
| `grep` | 386 | 2 | 2 | 0.5% |
| `write` | 333 | 6 | 0 | 1.8% |
| `fetch` | 295 | 41 | 0 | 13.9% |
| `edit` | 286 | 2 | 0 | 0.7% |
| `get_pr` | 104 | 0 | 0 | 0% |
| `get_check_runs` | 96 | 2 | 0 | 2.1% |
| `get_issue` | 96 | 0 | 0 | 0% |
| `load_skill` | 87 | 0 | 0 | 0% |
| `list` | 82 | 0 | 0 | 0% |
| `commit_and_push` | 81 | 7 | 0 | 8.6% |
| `get_issue_comments` | 75 | 0 | 0 | 0% |
| `check_merge_readiness` | 74 | 0 | 0 | 0% |
| `glob` | 71 | 0 | 0 | 0% |
| `get_pr_reviews` | 64 | 0 | 0 | 0% |
| `create_pr` | 62 | 1 | 0 | 1.6% |
| `get_pr_diff` | 62 | 0 | 0 | 0% |
| `get_branch` | 57 | 0 | 0 | 0% |
| `list_pr_review_comments` | 51 | 0 | 0 | 0% |
| `merge_pr` | 50 | 0 | 0 | 0% |
| `create_sub_issue` | 48 | 1 | 0 | 2.1% |
| `launch_sub_agent` | 36 | 0 | 0 | 0% |
| `request_close_issue` | 32 | 0 | 0 | 0% |
| `list_prs` | 16 | 0 | 0 | 0% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `search_issues` | 13 | 0 | 0 | 0% |
| `update_pr` | 12 | 1 | 0 | 8.3% |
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
| `other` | 1,855 | 68.5% |
| `edit` | 621 | 22.9% |
| `search` | 109 | 4% |
| `open` | 76 | 2.8% |
| `verify` | 47 | 1.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 74 | 85.1% |
| `web-search` | 6 | 6.9% |
| `vector-design` | 3 | 3.4% |
| `pipeline-setup` | 2 | 2.3% |
| `environment` | 1 | 1.1% |
| `secrets-in-a-check` | 1 | 1.1% |

## Last year

121 sessions.

**Ran to an end without a report:** 25 of 112 sessions whose last run the core recorded as `completed` — 22.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**152,108,216 tokens** over 125 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.2% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 760,040 | 2,905,367 | 8,073,808 | 8,728,226 | 152,108,216 |
| messages per session | 112 | 183 | 277 | 473 | 13,799 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 47 | 38.8% |
| `reviewer` | 42 | 34.7% |
| `atomaton` | 29 | 24% |
| `designer` | 3 | 2.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,708 | 111 | 57 | 4.1% |
| `read` | 1,244 | 17 | 0 | 1.4% |
| `grep` | 386 | 2 | 2 | 0.5% |
| `write` | 333 | 6 | 0 | 1.8% |
| `fetch` | 295 | 41 | 0 | 13.9% |
| `edit` | 286 | 2 | 0 | 0.7% |
| `get_pr` | 104 | 0 | 0 | 0% |
| `get_check_runs` | 96 | 2 | 0 | 2.1% |
| `get_issue` | 96 | 0 | 0 | 0% |
| `load_skill` | 87 | 0 | 0 | 0% |
| `list` | 82 | 0 | 0 | 0% |
| `commit_and_push` | 81 | 7 | 0 | 8.6% |
| `get_issue_comments` | 75 | 0 | 0 | 0% |
| `check_merge_readiness` | 74 | 0 | 0 | 0% |
| `glob` | 71 | 0 | 0 | 0% |
| `get_pr_reviews` | 64 | 0 | 0 | 0% |
| `create_pr` | 62 | 1 | 0 | 1.6% |
| `get_pr_diff` | 62 | 0 | 0 | 0% |
| `get_branch` | 57 | 0 | 0 | 0% |
| `list_pr_review_comments` | 51 | 0 | 0 | 0% |
| `merge_pr` | 50 | 0 | 0 | 0% |
| `create_sub_issue` | 48 | 1 | 0 | 2.1% |
| `launch_sub_agent` | 36 | 0 | 0 | 0% |
| `request_close_issue` | 32 | 0 | 0 | 0% |
| `list_prs` | 16 | 0 | 0 | 0% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `search_issues` | 13 | 0 | 0 | 0% |
| `update_pr` | 12 | 1 | 0 | 8.3% |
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
| `other` | 1,855 | 68.5% |
| `edit` | 621 | 22.9% |
| `search` | 109 | 4% |
| `open` | 76 | 2.8% |
| `verify` | 47 | 1.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 74 | 85.1% |
| `web-search` | 6 | 6.9% |
| `vector-design` | 3 | 3.4% |
| `pipeline-setup` | 2 | 2.3% |
| `environment` | 1 | 1.1% |
| `secrets-in-a-check` | 1 | 1.1% |

## All time

124 sessions.

**Ran to an end without a report:** 25 of 112 sessions whose last run the core recorded as `completed` — 22.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 3 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**152,108,216 tokens** over 125 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.2% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 760,040 | 2,905,367 | 8,073,808 | 8,728,226 | 152,108,216 |
| messages per session | 110 | 183 | 277 | 473 | 13,808 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 50 | 40.3% |
| `reviewer` | 42 | 33.9% |
| `atomaton` | 29 | 23.4% |
| `designer` | 3 | 2.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,708 | 111 | 57 | 4.1% |
| `read` | 1,244 | 17 | 0 | 1.4% |
| `grep` | 386 | 2 | 2 | 0.5% |
| `write` | 333 | 6 | 0 | 1.8% |
| `fetch` | 295 | 41 | 0 | 13.9% |
| `edit` | 286 | 2 | 0 | 0.7% |
| `get_pr` | 104 | 0 | 0 | 0% |
| `get_check_runs` | 96 | 2 | 0 | 2.1% |
| `get_issue` | 96 | 0 | 0 | 0% |
| `load_skill` | 87 | 0 | 0 | 0% |
| `list` | 82 | 0 | 0 | 0% |
| `commit_and_push` | 81 | 7 | 0 | 8.6% |
| `get_issue_comments` | 75 | 0 | 0 | 0% |
| `check_merge_readiness` | 74 | 0 | 0 | 0% |
| `glob` | 71 | 0 | 0 | 0% |
| `get_pr_reviews` | 64 | 0 | 0 | 0% |
| `create_pr` | 62 | 1 | 0 | 1.6% |
| `get_pr_diff` | 62 | 0 | 0 | 0% |
| `get_branch` | 57 | 0 | 0 | 0% |
| `list_pr_review_comments` | 51 | 0 | 0 | 0% |
| `merge_pr` | 50 | 0 | 0 | 0% |
| `create_sub_issue` | 48 | 1 | 0 | 2.1% |
| `launch_sub_agent` | 36 | 0 | 0 | 0% |
| `request_close_issue` | 32 | 0 | 0 | 0% |
| `list_prs` | 16 | 0 | 0 | 0% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `search_issues` | 13 | 0 | 0 | 0% |
| `update_pr` | 12 | 1 | 0 | 8.3% |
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
| `other` | 1,855 | 68.5% |
| `edit` | 621 | 22.9% |
| `search` | 109 | 4% |
| `open` | 76 | 2.8% |
| `verify` | 47 | 1.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 74 | 85.1% |
| `web-search` | 6 | 6.9% |
| `vector-design` | 3 | 3.4% |
| `pipeline-setup` | 2 | 2.3% |
| `environment` | 1 | 1.1% |
| `secrets-in-a-check` | 1 | 1.1% |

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
