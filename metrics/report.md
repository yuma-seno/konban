# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-09.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 437 | 7.1% | 82 | 2,070 | 6 | 14.6 |
| Last 30 days | 437 | 7.1% | 82 | 2,070 | 6 | 14.6 |
| Last year | 437 | 7.1% | 82 | 2,070 | 6 | 14.6 |
| All time | 437 | 7.1% | 82 | 2,070 | 6 | 14.6 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 406 |
| `context_limit` | 18 |
| `failed` | 13 |

## Last 7 days

117 sessions.

**Ran to an end without a report:** 23 of 108 sessions whose last run the core recorded as `completed` — 21.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**150,289,678 tokens** over 123 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.4% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 760,040 | 2,905,367 | 8,073,808 | 8,728,226 | 150,289,678 |
| messages per session | 113 | 188 | 277 | 473 | 13,385 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 46 | 39.3% |
| `reviewer` | 40 | 34.2% |
| `atomaton` | 28 | 23.9% |
| `designer` | 3 | 2.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,672 | 111 | 55 | 4.2% |
| `read` | 1,219 | 17 | 0 | 1.4% |
| `grep` | 377 | 2 | 2 | 0.5% |
| `write` | 331 | 5 | 0 | 1.5% |
| `fetch` | 288 | 40 | 0 | 13.9% |
| `edit` | 275 | 2 | 0 | 0.7% |
| `get_pr` | 97 | 0 | 0 | 0% |
| `get_issue` | 95 | 0 | 0 | 0% |
| `get_check_runs` | 92 | 2 | 0 | 2.2% |
| `load_skill` | 85 | 0 | 0 | 0% |
| `list` | 82 | 0 | 0 | 0% |
| `commit_and_push` | 79 | 7 | 0 | 8.9% |
| `get_issue_comments` | 73 | 0 | 0 | 0% |
| `check_merge_readiness` | 71 | 0 | 0 | 0% |
| `glob` | 70 | 0 | 0 | 0% |
| `get_pr_diff` | 61 | 0 | 0 | 0% |
| `create_pr` | 60 | 1 | 0 | 1.7% |
| `get_pr_reviews` | 60 | 0 | 0 | 0% |
| `get_branch` | 56 | 0 | 0 | 0% |
| `merge_pr` | 49 | 0 | 0 | 0% |
| `list_pr_review_comments` | 48 | 0 | 0 | 0% |
| `create_sub_issue` | 46 | 1 | 0 | 2.2% |
| `launch_sub_agent` | 34 | 0 | 0 | 0% |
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
| `other` | 1,825 | 68.3% |
| `edit` | 619 | 23.2% |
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

117 sessions.

**Ran to an end without a report:** 23 of 108 sessions whose last run the core recorded as `completed` — 21.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**150,289,678 tokens** over 123 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.4% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 760,040 | 2,905,367 | 8,073,808 | 8,728,226 | 150,289,678 |
| messages per session | 113 | 188 | 277 | 473 | 13,385 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 46 | 39.3% |
| `reviewer` | 40 | 34.2% |
| `atomaton` | 28 | 23.9% |
| `designer` | 3 | 2.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,672 | 111 | 55 | 4.2% |
| `read` | 1,219 | 17 | 0 | 1.4% |
| `grep` | 377 | 2 | 2 | 0.5% |
| `write` | 331 | 5 | 0 | 1.5% |
| `fetch` | 288 | 40 | 0 | 13.9% |
| `edit` | 275 | 2 | 0 | 0.7% |
| `get_pr` | 97 | 0 | 0 | 0% |
| `get_issue` | 95 | 0 | 0 | 0% |
| `get_check_runs` | 92 | 2 | 0 | 2.2% |
| `load_skill` | 85 | 0 | 0 | 0% |
| `list` | 82 | 0 | 0 | 0% |
| `commit_and_push` | 79 | 7 | 0 | 8.9% |
| `get_issue_comments` | 73 | 0 | 0 | 0% |
| `check_merge_readiness` | 71 | 0 | 0 | 0% |
| `glob` | 70 | 0 | 0 | 0% |
| `get_pr_diff` | 61 | 0 | 0 | 0% |
| `create_pr` | 60 | 1 | 0 | 1.7% |
| `get_pr_reviews` | 60 | 0 | 0 | 0% |
| `get_branch` | 56 | 0 | 0 | 0% |
| `merge_pr` | 49 | 0 | 0 | 0% |
| `list_pr_review_comments` | 48 | 0 | 0 | 0% |
| `create_sub_issue` | 46 | 1 | 0 | 2.2% |
| `launch_sub_agent` | 34 | 0 | 0 | 0% |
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
| `other` | 1,825 | 68.3% |
| `edit` | 619 | 23.2% |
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

117 sessions.

**Ran to an end without a report:** 23 of 108 sessions whose last run the core recorded as `completed` — 21.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**150,289,678 tokens** over 123 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.4% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 760,040 | 2,905,367 | 8,073,808 | 8,728,226 | 150,289,678 |
| messages per session | 113 | 188 | 277 | 473 | 13,385 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 46 | 39.3% |
| `reviewer` | 40 | 34.2% |
| `atomaton` | 28 | 23.9% |
| `designer` | 3 | 2.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,672 | 111 | 55 | 4.2% |
| `read` | 1,219 | 17 | 0 | 1.4% |
| `grep` | 377 | 2 | 2 | 0.5% |
| `write` | 331 | 5 | 0 | 1.5% |
| `fetch` | 288 | 40 | 0 | 13.9% |
| `edit` | 275 | 2 | 0 | 0.7% |
| `get_pr` | 97 | 0 | 0 | 0% |
| `get_issue` | 95 | 0 | 0 | 0% |
| `get_check_runs` | 92 | 2 | 0 | 2.2% |
| `load_skill` | 85 | 0 | 0 | 0% |
| `list` | 82 | 0 | 0 | 0% |
| `commit_and_push` | 79 | 7 | 0 | 8.9% |
| `get_issue_comments` | 73 | 0 | 0 | 0% |
| `check_merge_readiness` | 71 | 0 | 0 | 0% |
| `glob` | 70 | 0 | 0 | 0% |
| `get_pr_diff` | 61 | 0 | 0 | 0% |
| `create_pr` | 60 | 1 | 0 | 1.7% |
| `get_pr_reviews` | 60 | 0 | 0 | 0% |
| `get_branch` | 56 | 0 | 0 | 0% |
| `merge_pr` | 49 | 0 | 0 | 0% |
| `list_pr_review_comments` | 48 | 0 | 0 | 0% |
| `create_sub_issue` | 46 | 1 | 0 | 2.2% |
| `launch_sub_agent` | 34 | 0 | 0 | 0% |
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
| `other` | 1,825 | 68.3% |
| `edit` | 619 | 23.2% |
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

120 sessions.

**Ran to an end without a report:** 23 of 108 sessions whose last run the core recorded as `completed` — 21.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 3 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**150,289,678 tokens** over 123 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.4% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 760,040 | 2,905,367 | 8,073,808 | 8,728,226 | 150,289,678 |
| messages per session | 112 | 188 | 277 | 473 | 13,394 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 49 | 40.8% |
| `reviewer` | 40 | 33.3% |
| `atomaton` | 28 | 23.3% |
| `designer` | 3 | 2.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,672 | 111 | 55 | 4.2% |
| `read` | 1,219 | 17 | 0 | 1.4% |
| `grep` | 377 | 2 | 2 | 0.5% |
| `write` | 331 | 5 | 0 | 1.5% |
| `fetch` | 288 | 40 | 0 | 13.9% |
| `edit` | 275 | 2 | 0 | 0.7% |
| `get_pr` | 97 | 0 | 0 | 0% |
| `get_issue` | 95 | 0 | 0 | 0% |
| `get_check_runs` | 92 | 2 | 0 | 2.2% |
| `load_skill` | 85 | 0 | 0 | 0% |
| `list` | 82 | 0 | 0 | 0% |
| `commit_and_push` | 79 | 7 | 0 | 8.9% |
| `get_issue_comments` | 73 | 0 | 0 | 0% |
| `check_merge_readiness` | 71 | 0 | 0 | 0% |
| `glob` | 70 | 0 | 0 | 0% |
| `get_pr_diff` | 61 | 0 | 0 | 0% |
| `create_pr` | 60 | 1 | 0 | 1.7% |
| `get_pr_reviews` | 60 | 0 | 0 | 0% |
| `get_branch` | 56 | 0 | 0 | 0% |
| `merge_pr` | 49 | 0 | 0 | 0% |
| `list_pr_review_comments` | 48 | 0 | 0 | 0% |
| `create_sub_issue` | 46 | 1 | 0 | 2.2% |
| `launch_sub_agent` | 34 | 0 | 0 | 0% |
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
| `other` | 1,825 | 68.3% |
| `edit` | 619 | 23.2% |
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
