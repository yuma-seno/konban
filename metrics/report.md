# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-12.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,649 | 2% | 67 | 1,848 | 3 | 19.4 |
| Last 30 days | 1,944 | 3.1% | 71 | 2,070 | 3 | 19.5 |
| Last year | 1,944 | 3.1% | 71 | 2,070 | 3 | 19.5 |
| All time | 1,944 | 3.1% | 71 | 2,070 | 3 | 19.5 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,884 |
| `failed` | 42 |
| `context_limit` | 18 |

## Last 7 days

144 sessions.

**Ran to an end without a report:** 32 of 139 sessions whose last run the core recorded as `completed` — 23%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**179,818,704 tokens** over 152 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**86.7% of that prompt was served from cache**, over the 151 of 152 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 760,040 | 2,601,108 | 8,728,226 | 9,504,367 | 179,818,704 |
| messages per session | 130 | 202 | 388 | 473 | 18,637 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 50 | 34.7% |
| `engineer` | 46 | 31.9% |
| `atomaton` | 45 | 31.3% |
| `designer` | 3 | 2.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,559 | 73 | 61 | 2.9% |
| `read` | 1,254 | 16 | 0 | 1.3% |
| `grep` | 430 | 3 | 2 | 0.7% |
| `fetch` | 334 | 58 | 0 | 17.4% |
| `edit` | 329 | 6 | 0 | 1.8% |
| `write` | 218 | 6 | 0 | 2.8% |
| `get_check_runs` | 117 | 3 | 0 | 2.6% |
| `get_pr` | 111 | 0 | 0 | 0% |
| `commit_and_push` | 92 | 5 | 0 | 5.4% |
| `load_skill` | 91 | 0 | 0 | 0% |
| `check_merge_readiness` | 89 | 0 | 0 | 0% |
| `get_issue` | 83 | 0 | 0 | 0% |
| `glob` | 74 | 0 | 0 | 0% |
| `create_pr` | 73 | 2 | 0 | 2.7% |
| `list` | 73 | 0 | 0 | 0% |
| `get_pr_reviews` | 69 | 0 | 0 | 0% |
| `get_issue_comments` | 64 | 0 | 0 | 0% |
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
| `other` | 1,652 | 64.6% |
| `edit` | 547 | 21.4% |
| `search` | 173 | 6.8% |
| `open` | 114 | 4.5% |
| `verify` | 73 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 75 | 82.4% |
| `web-search` | 8 | 8.8% |
| `vector-design` | 3 | 3.3% |
| `pipeline-setup` | 2 | 2.2% |
| `environment` | 1 | 1.1% |
| `invariant-shape` | 1 | 1.1% |
| `secrets-in-a-check` | 1 | 1.1% |

## Last 30 days

161 sessions.

**Ran to an end without a report:** 34 of 152 sessions whose last run the core recorded as `completed` — 22.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**204,250,985 tokens** over 170 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.4% of that prompt was served from cache**, over the 169 of 170 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 2,905,367 | 8,728,226 | 9,504,367 | 204,250,985 |
| messages per session | 129 | 203 | 388 | 473 | 20,692 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 55 | 34.2% |
| `reviewer` | 54 | 33.5% |
| `atomaton` | 49 | 30.4% |
| `designer` | 3 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,106 | 124 | 72 | 4% |
| `read` | 1,389 | 19 | 0 | 1.4% |
| `grep` | 475 | 3 | 2 | 0.6% |
| `edit` | 388 | 6 | 0 | 1.5% |
| `fetch` | 383 | 58 | 0 | 15.1% |
| `write` | 341 | 6 | 0 | 1.8% |
| `get_check_runs` | 123 | 3 | 0 | 2.4% |
| `get_pr` | 121 | 0 | 0 | 0% |
| `commit_and_push` | 104 | 7 | 0 | 6.7% |
| `load_skill` | 103 | 0 | 0 | 0% |
| `get_issue` | 101 | 0 | 0 | 0% |
| `check_merge_readiness` | 93 | 0 | 0 | 0% |
| `list` | 89 | 0 | 0 | 0% |
| `glob` | 81 | 0 | 0 | 0% |
| `get_issue_comments` | 80 | 0 | 0 | 0% |
| `create_pr` | 78 | 2 | 0 | 2.6% |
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
| `other` | 2,055 | 66.2% |
| `edit` | 666 | 21.4% |
| `search` | 180 | 5.8% |
| `open` | 121 | 3.9% |
| `verify` | 84 | 2.7% |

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

**Ran to an end without a report:** 34 of 152 sessions whose last run the core recorded as `completed` — 22.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**204,250,985 tokens** over 170 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.4% of that prompt was served from cache**, over the 169 of 170 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 2,905,367 | 8,728,226 | 9,504,367 | 204,250,985 |
| messages per session | 129 | 203 | 388 | 473 | 20,692 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 55 | 34.2% |
| `reviewer` | 54 | 33.5% |
| `atomaton` | 49 | 30.4% |
| `designer` | 3 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,106 | 124 | 72 | 4% |
| `read` | 1,389 | 19 | 0 | 1.4% |
| `grep` | 475 | 3 | 2 | 0.6% |
| `edit` | 388 | 6 | 0 | 1.5% |
| `fetch` | 383 | 58 | 0 | 15.1% |
| `write` | 341 | 6 | 0 | 1.8% |
| `get_check_runs` | 123 | 3 | 0 | 2.4% |
| `get_pr` | 121 | 0 | 0 | 0% |
| `commit_and_push` | 104 | 7 | 0 | 6.7% |
| `load_skill` | 103 | 0 | 0 | 0% |
| `get_issue` | 101 | 0 | 0 | 0% |
| `check_merge_readiness` | 93 | 0 | 0 | 0% |
| `list` | 89 | 0 | 0 | 0% |
| `glob` | 81 | 0 | 0 | 0% |
| `get_issue_comments` | 80 | 0 | 0 | 0% |
| `create_pr` | 78 | 2 | 0 | 2.6% |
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
| `other` | 2,055 | 66.2% |
| `edit` | 666 | 21.4% |
| `search` | 180 | 5.8% |
| `open` | 121 | 3.9% |
| `verify` | 84 | 2.7% |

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

**Ran to an end without a report:** 34 of 152 sessions whose last run the core recorded as `completed` — 22.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 3 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**204,250,985 tokens** over 170 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.4% of that prompt was served from cache**, over the 169 of 170 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 2,905,367 | 8,728,226 | 9,504,367 | 204,250,985 |
| messages per session | 129 | 203 | 388 | 473 | 20,701 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 58 | 35.4% |
| `reviewer` | 54 | 32.9% |
| `atomaton` | 49 | 29.9% |
| `designer` | 3 | 1.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,106 | 124 | 72 | 4% |
| `read` | 1,389 | 19 | 0 | 1.4% |
| `grep` | 475 | 3 | 2 | 0.6% |
| `edit` | 388 | 6 | 0 | 1.5% |
| `fetch` | 383 | 58 | 0 | 15.1% |
| `write` | 341 | 6 | 0 | 1.8% |
| `get_check_runs` | 123 | 3 | 0 | 2.4% |
| `get_pr` | 121 | 0 | 0 | 0% |
| `commit_and_push` | 104 | 7 | 0 | 6.7% |
| `load_skill` | 103 | 0 | 0 | 0% |
| `get_issue` | 101 | 0 | 0 | 0% |
| `check_merge_readiness` | 93 | 0 | 0 | 0% |
| `list` | 89 | 0 | 0 | 0% |
| `glob` | 81 | 0 | 0 | 0% |
| `get_issue_comments` | 80 | 0 | 0 | 0% |
| `create_pr` | 78 | 2 | 0 | 2.6% |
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
| `other` | 2,055 | 66.2% |
| `edit` | 666 | 21.4% |
| `search` | 180 | 5.8% |
| `open` | 121 | 3.9% |
| `verify` | 84 | 2.7% |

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
