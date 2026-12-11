# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-11.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,727 | 2.3% | 67 | 1,848 | 3 | 19.0 |
| Last 30 days | 1,938 | 3.1% | 71 | 2,070 | 3 | 19.5 |
| Last year | 1,938 | 3.1% | 71 | 2,070 | 3 | 19.5 |
| All time | 1,938 | 3.1% | 71 | 2,070 | 3 | 19.5 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,878 |
| `failed` | 42 |
| `context_limit` | 18 |

## Last 7 days

154 sessions.

**Ran to an end without a report:** 34 of 146 sessions whose last run the core recorded as `completed` — 23.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**181,909,834 tokens** over 155 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**86.9% of that prompt was served from cache**, over the 154 of 155 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 762,871 | 2,601,108 | 8,073,808 | 8,728,226 | 181,909,834 |
| messages per session | 129 | 202 | 305 | 473 | 19,467 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 53 | 34.4% |
| `reviewer` | 52 | 33.8% |
| `atomaton` | 46 | 29.9% |
| `designer` | 3 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,857 | 106 | 65 | 3.7% |
| `read` | 1,303 | 17 | 0 | 1.3% |
| `grep` | 443 | 3 | 2 | 0.7% |
| `edit` | 352 | 5 | 0 | 1.4% |
| `fetch` | 349 | 58 | 0 | 16.6% |
| `write` | 256 | 6 | 0 | 2.3% |
| `get_check_runs` | 119 | 3 | 0 | 2.5% |
| `get_pr` | 114 | 0 | 0 | 0% |
| `load_skill` | 97 | 0 | 0 | 0% |
| `commit_and_push` | 95 | 5 | 0 | 5.3% |
| `get_issue` | 90 | 0 | 0 | 0% |
| `check_merge_readiness` | 89 | 0 | 0 | 0% |
| `list` | 79 | 0 | 0 | 0% |
| `create_pr` | 75 | 2 | 0 | 2.7% |
| `glob` | 75 | 0 | 0 | 0% |
| `get_issue_comments` | 74 | 0 | 0 | 0% |
| `get_pr_reviews` | 70 | 0 | 0 | 0% |
| `get_branch` | 63 | 0 | 0 | 0% |
| `get_pr_diff` | 63 | 0 | 0 | 0% |
| `list_pr_review_comments` | 55 | 0 | 0 | 0% |
| `merge_pr` | 54 | 0 | 0 | 0% |
| `create_sub_issue` | 50 | 1 | 0 | 2% |
| `launch_sub_agent` | 38 | 0 | 0 | 0% |
| `request_close_issue` | 33 | 1 | 0 | 3% |
| `update_pr` | 17 | 3 | 0 | 17.6% |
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
| `other` | 1,898 | 66.4% |
| `edit` | 620 | 21.7% |
| `search` | 161 | 5.6% |
| `open` | 114 | 4% |
| `verify` | 64 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 81 | 83.5% |
| `web-search` | 8 | 8.2% |
| `vector-design` | 3 | 3.1% |
| `pipeline-setup` | 2 | 2.1% |
| `environment` | 1 | 1% |
| `invariant-shape` | 1 | 1% |
| `secrets-in-a-check` | 1 | 1% |

## Last 30 days

161 sessions.

**Ran to an end without a report:** 35 of 152 sessions whose last run the core recorded as `completed` — 23%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**192,608,438 tokens** over 165 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.1% of that prompt was served from cache**, over the 164 of 165 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 2,620,953 | 8,073,808 | 8,728,226 | 192,608,438 |
| messages per session | 129 | 203 | 305 | 473 | 20,410 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 55 | 34.2% |
| `reviewer` | 54 | 33.5% |
| `atomaton` | 49 | 30.4% |
| `designer` | 3 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,060 | 122 | 72 | 4% |
| `read` | 1,377 | 19 | 0 | 1.4% |
| `grep` | 473 | 3 | 2 | 0.6% |
| `fetch` | 383 | 58 | 0 | 15.1% |
| `edit` | 373 | 5 | 0 | 1.3% |
| `write` | 341 | 6 | 0 | 1.8% |
| `get_check_runs` | 122 | 3 | 0 | 2.5% |
| `get_pr` | 119 | 0 | 0 | 0% |
| `commit_and_push` | 103 | 7 | 0 | 6.8% |
| `load_skill` | 103 | 0 | 0 | 0% |
| `get_issue` | 100 | 0 | 0 | 0% |
| `check_merge_readiness` | 91 | 0 | 0 | 0% |
| `list` | 89 | 0 | 0 | 0% |
| `glob` | 81 | 0 | 0 | 0% |
| `get_issue_comments` | 80 | 0 | 0 | 0% |
| `create_pr` | 78 | 2 | 0 | 2.6% |
| `get_pr_reviews` | 72 | 0 | 0 | 0% |
| `get_branch` | 69 | 0 | 0 | 0% |
| `get_pr_diff` | 67 | 0 | 0 | 0% |
| `list_pr_review_comments` | 56 | 0 | 0 | 0% |
| `merge_pr` | 56 | 0 | 0 | 0% |
| `create_sub_issue` | 50 | 1 | 0 | 2% |
| `launch_sub_agent` | 38 | 0 | 0 | 0% |
| `request_close_issue` | 36 | 1 | 0 | 2.8% |
| `update_pr` | 19 | 3 | 0 | 15.8% |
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
| `other` | 2,048 | 66.9% |
| `edit` | 651 | 21.3% |
| `search` | 168 | 5.5% |
| `open` | 118 | 3.9% |
| `verify` | 75 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 86 | 83.5% |
| `web-search` | 8 | 7.8% |
| `pipeline-setup` | 3 | 2.9% |
| `vector-design` | 3 | 2.9% |
| `environment` | 1 | 1% |
| `invariant-shape` | 1 | 1% |
| `secrets-in-a-check` | 1 | 1% |

## Last year

161 sessions.

**Ran to an end without a report:** 35 of 152 sessions whose last run the core recorded as `completed` — 23%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**192,608,438 tokens** over 165 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.1% of that prompt was served from cache**, over the 164 of 165 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 2,620,953 | 8,073,808 | 8,728,226 | 192,608,438 |
| messages per session | 129 | 203 | 305 | 473 | 20,410 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 55 | 34.2% |
| `reviewer` | 54 | 33.5% |
| `atomaton` | 49 | 30.4% |
| `designer` | 3 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,060 | 122 | 72 | 4% |
| `read` | 1,377 | 19 | 0 | 1.4% |
| `grep` | 473 | 3 | 2 | 0.6% |
| `fetch` | 383 | 58 | 0 | 15.1% |
| `edit` | 373 | 5 | 0 | 1.3% |
| `write` | 341 | 6 | 0 | 1.8% |
| `get_check_runs` | 122 | 3 | 0 | 2.5% |
| `get_pr` | 119 | 0 | 0 | 0% |
| `commit_and_push` | 103 | 7 | 0 | 6.8% |
| `load_skill` | 103 | 0 | 0 | 0% |
| `get_issue` | 100 | 0 | 0 | 0% |
| `check_merge_readiness` | 91 | 0 | 0 | 0% |
| `list` | 89 | 0 | 0 | 0% |
| `glob` | 81 | 0 | 0 | 0% |
| `get_issue_comments` | 80 | 0 | 0 | 0% |
| `create_pr` | 78 | 2 | 0 | 2.6% |
| `get_pr_reviews` | 72 | 0 | 0 | 0% |
| `get_branch` | 69 | 0 | 0 | 0% |
| `get_pr_diff` | 67 | 0 | 0 | 0% |
| `list_pr_review_comments` | 56 | 0 | 0 | 0% |
| `merge_pr` | 56 | 0 | 0 | 0% |
| `create_sub_issue` | 50 | 1 | 0 | 2% |
| `launch_sub_agent` | 38 | 0 | 0 | 0% |
| `request_close_issue` | 36 | 1 | 0 | 2.8% |
| `update_pr` | 19 | 3 | 0 | 15.8% |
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
| `other` | 2,048 | 66.9% |
| `edit` | 651 | 21.3% |
| `search` | 168 | 5.5% |
| `open` | 118 | 3.9% |
| `verify` | 75 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 86 | 83.5% |
| `web-search` | 8 | 7.8% |
| `pipeline-setup` | 3 | 2.9% |
| `vector-design` | 3 | 2.9% |
| `environment` | 1 | 1% |
| `invariant-shape` | 1 | 1% |
| `secrets-in-a-check` | 1 | 1% |

## All time

164 sessions.

**Ran to an end without a report:** 35 of 152 sessions whose last run the core recorded as `completed` — 23%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 3 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**192,608,438 tokens** over 165 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.1% of that prompt was served from cache**, over the 164 of 165 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 2,620,953 | 8,073,808 | 8,728,226 | 192,608,438 |
| messages per session | 129 | 203 | 305 | 473 | 20,419 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 58 | 35.4% |
| `reviewer` | 54 | 32.9% |
| `atomaton` | 49 | 29.9% |
| `designer` | 3 | 1.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,060 | 122 | 72 | 4% |
| `read` | 1,377 | 19 | 0 | 1.4% |
| `grep` | 473 | 3 | 2 | 0.6% |
| `fetch` | 383 | 58 | 0 | 15.1% |
| `edit` | 373 | 5 | 0 | 1.3% |
| `write` | 341 | 6 | 0 | 1.8% |
| `get_check_runs` | 122 | 3 | 0 | 2.5% |
| `get_pr` | 119 | 0 | 0 | 0% |
| `commit_and_push` | 103 | 7 | 0 | 6.8% |
| `load_skill` | 103 | 0 | 0 | 0% |
| `get_issue` | 100 | 0 | 0 | 0% |
| `check_merge_readiness` | 91 | 0 | 0 | 0% |
| `list` | 89 | 0 | 0 | 0% |
| `glob` | 81 | 0 | 0 | 0% |
| `get_issue_comments` | 80 | 0 | 0 | 0% |
| `create_pr` | 78 | 2 | 0 | 2.6% |
| `get_pr_reviews` | 72 | 0 | 0 | 0% |
| `get_branch` | 69 | 0 | 0 | 0% |
| `get_pr_diff` | 67 | 0 | 0 | 0% |
| `list_pr_review_comments` | 56 | 0 | 0 | 0% |
| `merge_pr` | 56 | 0 | 0 | 0% |
| `create_sub_issue` | 50 | 1 | 0 | 2% |
| `launch_sub_agent` | 38 | 0 | 0 | 0% |
| `request_close_issue` | 36 | 1 | 0 | 2.8% |
| `update_pr` | 19 | 3 | 0 | 15.8% |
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
| `other` | 2,048 | 66.9% |
| `edit` | 651 | 21.3% |
| `search` | 168 | 5.5% |
| `open` | 118 | 3.9% |
| `verify` | 75 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 86 | 83.5% |
| `web-search` | 8 | 7.8% |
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
