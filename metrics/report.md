# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-11.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,448 | 2.5% | 63 | 1,848 | 3 | 19.0 |
| Last 30 days | 1,635 | 3.4% | 71 | 2,070 | 3 | 19.5 |
| Last year | 1,635 | 3.4% | 71 | 2,070 | 3 | 19.5 |
| All time | 1,635 | 3.4% | 71 | 2,070 | 3 | 19.5 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,580 |
| `failed` | 37 |
| `context_limit` | 18 |

## Last 7 days

143 sessions.

**Ran to an end without a report:** 29 of 135 sessions whose last run the core recorded as `completed` — 21.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**171,811,606 tokens** over 146 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.4% of that prompt was served from cache**, over the 145 of 146 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 760,040 | 2,601,108 | 8,073,808 | 8,728,226 | 171,811,606 |
| messages per session | 129 | 188 | 287 | 473 | 17,499 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 50 | 35% |
| `reviewer` | 48 | 33.6% |
| `atomaton` | 42 | 29.4% |
| `designer` | 3 | 2.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,665 | 97 | 56 | 3.6% |
| `read` | 1,245 | 15 | 0 | 1.2% |
| `grep` | 419 | 3 | 2 | 0.7% |
| `fetch` | 328 | 53 | 0 | 16.2% |
| `edit` | 307 | 4 | 0 | 1.3% |
| `write` | 248 | 6 | 0 | 2.4% |
| `get_check_runs` | 112 | 2 | 0 | 1.8% |
| `get_pr` | 109 | 0 | 0 | 0% |
| `commit_and_push` | 90 | 5 | 0 | 5.6% |
| `get_issue` | 89 | 0 | 0 | 0% |
| `load_skill` | 89 | 0 | 0 | 0% |
| `check_merge_readiness` | 81 | 0 | 0 | 0% |
| `list` | 76 | 0 | 0 | 0% |
| `create_pr` | 71 | 2 | 0 | 2.8% |
| `get_issue_comments` | 70 | 0 | 0 | 0% |
| `glob` | 69 | 0 | 0 | 0% |
| `get_pr_reviews` | 68 | 0 | 0 | 0% |
| `get_pr_diff` | 61 | 0 | 0 | 0% |
| `get_branch` | 60 | 0 | 0 | 0% |
| `list_pr_review_comments` | 54 | 0 | 0 | 0% |
| `merge_pr` | 51 | 0 | 0 | 0% |
| `create_sub_issue` | 49 | 1 | 0 | 2% |
| `launch_sub_agent` | 37 | 0 | 0 | 0% |
| `request_close_issue` | 32 | 1 | 0 | 3.1% |
| `update_pr` | 16 | 3 | 0 | 18.8% |
| `list_prs` | 15 | 0 | 0 | 0% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `search_issues` | 13 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `search_remote_code` | 8 | 3 | 0 | 37.5% |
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
| `other` | 1,808 | 67.8% |
| `edit` | 603 | 22.6% |
| `search` | 129 | 4.8% |
| `open` | 78 | 2.9% |
| `verify` | 47 | 1.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 76 | 85.4% |
| `web-search` | 7 | 7.9% |
| `vector-design` | 3 | 3.4% |
| `environment` | 1 | 1.1% |
| `pipeline-setup` | 1 | 1.1% |
| `secrets-in-a-check` | 1 | 1.1% |

## Last 30 days

150 sessions.

**Ran to an end without a report:** 30 of 141 sessions whose last run the core recorded as `completed` — 21.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**182,510,210 tokens** over 156 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.5% of that prompt was served from cache**, over the 155 of 156 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 762,871 | 2,620,953 | 8,073,808 | 8,728,226 | 182,510,210 |
| messages per session | 129 | 194 | 287 | 473 | 18,442 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 52 | 34.7% |
| `reviewer` | 50 | 33.3% |
| `atomaton` | 45 | 30% |
| `designer` | 3 | 2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,868 | 113 | 63 | 3.9% |
| `read` | 1,319 | 17 | 0 | 1.3% |
| `grep` | 449 | 3 | 2 | 0.7% |
| `fetch` | 362 | 53 | 0 | 14.6% |
| `write` | 333 | 6 | 0 | 1.8% |
| `edit` | 328 | 4 | 0 | 1.2% |
| `get_check_runs` | 115 | 2 | 0 | 1.7% |
| `get_pr` | 114 | 0 | 0 | 0% |
| `get_issue` | 99 | 0 | 0 | 0% |
| `commit_and_push` | 98 | 7 | 0 | 7.1% |
| `load_skill` | 95 | 0 | 0 | 0% |
| `list` | 86 | 0 | 0 | 0% |
| `check_merge_readiness` | 83 | 0 | 0 | 0% |
| `get_issue_comments` | 76 | 0 | 0 | 0% |
| `glob` | 75 | 0 | 0 | 0% |
| `create_pr` | 74 | 2 | 0 | 2.7% |
| `get_pr_reviews` | 70 | 0 | 0 | 0% |
| `get_branch` | 66 | 0 | 0 | 0% |
| `get_pr_diff` | 65 | 0 | 0 | 0% |
| `list_pr_review_comments` | 55 | 0 | 0 | 0% |
| `merge_pr` | 53 | 0 | 0 | 0% |
| `create_sub_issue` | 49 | 1 | 0 | 2% |
| `launch_sub_agent` | 37 | 0 | 0 | 0% |
| `request_close_issue` | 35 | 1 | 0 | 2.9% |
| `update_pr` | 18 | 3 | 0 | 16.7% |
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
| `other` | 1,958 | 68.3% |
| `edit` | 634 | 22.1% |
| `search` | 136 | 4.7% |
| `open` | 82 | 2.9% |
| `verify` | 58 | 2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 81 | 85.3% |
| `web-search` | 7 | 7.4% |
| `vector-design` | 3 | 3.2% |
| `pipeline-setup` | 2 | 2.1% |
| `environment` | 1 | 1.1% |
| `secrets-in-a-check` | 1 | 1.1% |

## Last year

150 sessions.

**Ran to an end without a report:** 30 of 141 sessions whose last run the core recorded as `completed` — 21.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**182,510,210 tokens** over 156 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.5% of that prompt was served from cache**, over the 155 of 156 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 762,871 | 2,620,953 | 8,073,808 | 8,728,226 | 182,510,210 |
| messages per session | 129 | 194 | 287 | 473 | 18,442 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 52 | 34.7% |
| `reviewer` | 50 | 33.3% |
| `atomaton` | 45 | 30% |
| `designer` | 3 | 2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,868 | 113 | 63 | 3.9% |
| `read` | 1,319 | 17 | 0 | 1.3% |
| `grep` | 449 | 3 | 2 | 0.7% |
| `fetch` | 362 | 53 | 0 | 14.6% |
| `write` | 333 | 6 | 0 | 1.8% |
| `edit` | 328 | 4 | 0 | 1.2% |
| `get_check_runs` | 115 | 2 | 0 | 1.7% |
| `get_pr` | 114 | 0 | 0 | 0% |
| `get_issue` | 99 | 0 | 0 | 0% |
| `commit_and_push` | 98 | 7 | 0 | 7.1% |
| `load_skill` | 95 | 0 | 0 | 0% |
| `list` | 86 | 0 | 0 | 0% |
| `check_merge_readiness` | 83 | 0 | 0 | 0% |
| `get_issue_comments` | 76 | 0 | 0 | 0% |
| `glob` | 75 | 0 | 0 | 0% |
| `create_pr` | 74 | 2 | 0 | 2.7% |
| `get_pr_reviews` | 70 | 0 | 0 | 0% |
| `get_branch` | 66 | 0 | 0 | 0% |
| `get_pr_diff` | 65 | 0 | 0 | 0% |
| `list_pr_review_comments` | 55 | 0 | 0 | 0% |
| `merge_pr` | 53 | 0 | 0 | 0% |
| `create_sub_issue` | 49 | 1 | 0 | 2% |
| `launch_sub_agent` | 37 | 0 | 0 | 0% |
| `request_close_issue` | 35 | 1 | 0 | 2.9% |
| `update_pr` | 18 | 3 | 0 | 16.7% |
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
| `other` | 1,958 | 68.3% |
| `edit` | 634 | 22.1% |
| `search` | 136 | 4.7% |
| `open` | 82 | 2.9% |
| `verify` | 58 | 2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 81 | 85.3% |
| `web-search` | 7 | 7.4% |
| `vector-design` | 3 | 3.2% |
| `pipeline-setup` | 2 | 2.1% |
| `environment` | 1 | 1.1% |
| `secrets-in-a-check` | 1 | 1.1% |

## All time

153 sessions.

**Ran to an end without a report:** 30 of 141 sessions whose last run the core recorded as `completed` — 21.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 3 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**182,510,210 tokens** over 156 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.5% of that prompt was served from cache**, over the 155 of 156 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 762,871 | 2,620,953 | 8,073,808 | 8,728,226 | 182,510,210 |
| messages per session | 124 | 192 | 287 | 473 | 18,451 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 55 | 35.9% |
| `reviewer` | 50 | 32.7% |
| `atomaton` | 45 | 29.4% |
| `designer` | 3 | 2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,868 | 113 | 63 | 3.9% |
| `read` | 1,319 | 17 | 0 | 1.3% |
| `grep` | 449 | 3 | 2 | 0.7% |
| `fetch` | 362 | 53 | 0 | 14.6% |
| `write` | 333 | 6 | 0 | 1.8% |
| `edit` | 328 | 4 | 0 | 1.2% |
| `get_check_runs` | 115 | 2 | 0 | 1.7% |
| `get_pr` | 114 | 0 | 0 | 0% |
| `get_issue` | 99 | 0 | 0 | 0% |
| `commit_and_push` | 98 | 7 | 0 | 7.1% |
| `load_skill` | 95 | 0 | 0 | 0% |
| `list` | 86 | 0 | 0 | 0% |
| `check_merge_readiness` | 83 | 0 | 0 | 0% |
| `get_issue_comments` | 76 | 0 | 0 | 0% |
| `glob` | 75 | 0 | 0 | 0% |
| `create_pr` | 74 | 2 | 0 | 2.7% |
| `get_pr_reviews` | 70 | 0 | 0 | 0% |
| `get_branch` | 66 | 0 | 0 | 0% |
| `get_pr_diff` | 65 | 0 | 0 | 0% |
| `list_pr_review_comments` | 55 | 0 | 0 | 0% |
| `merge_pr` | 53 | 0 | 0 | 0% |
| `create_sub_issue` | 49 | 1 | 0 | 2% |
| `launch_sub_agent` | 37 | 0 | 0 | 0% |
| `request_close_issue` | 35 | 1 | 0 | 2.9% |
| `update_pr` | 18 | 3 | 0 | 16.7% |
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
| `other` | 1,958 | 68.3% |
| `edit` | 634 | 22.1% |
| `search` | 136 | 4.7% |
| `open` | 82 | 2.9% |
| `verify` | 58 | 2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 81 | 85.3% |
| `web-search` | 7 | 7.4% |
| `vector-design` | 3 | 3.2% |
| `pipeline-setup` | 2 | 2.1% |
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
