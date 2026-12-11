# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-11.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,557 | 2.4% | 67 | 1,848 | 3 | 19.0 |
| Last 30 days | 1,753 | 3.3% | 71 | 2,070 | 3 | 19.5 |
| Last year | 1,753 | 3.3% | 71 | 2,070 | 3 | 19.5 |
| All time | 1,753 | 3.3% | 71 | 2,070 | 3 | 19.5 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,696 |
| `failed` | 39 |
| `context_limit` | 18 |

## Last 7 days

149 sessions.

**Ran to an end without a report:** 30 of 141 sessions whose last run the core recorded as `completed` — 21.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**175,423,150 tokens** over 150 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87% of that prompt was served from cache**, over the 149 of 150 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 762,871 | 2,601,108 | 8,073,808 | 8,728,226 | 175,423,150 |
| messages per session | 129 | 194 | 305 | 473 | 18,606 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 53 | 35.6% |
| `reviewer` | 50 | 33.6% |
| `atomaton` | 43 | 28.9% |
| `designer` | 3 | 2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,768 | 100 | 61 | 3.6% |
| `read` | 1,287 | 17 | 0 | 1.3% |
| `grep` | 434 | 3 | 2 | 0.7% |
| `fetch` | 341 | 55 | 0 | 16.1% |
| `edit` | 323 | 4 | 0 | 1.2% |
| `write` | 255 | 6 | 0 | 2.4% |
| `get_check_runs` | 114 | 2 | 0 | 1.8% |
| `get_pr` | 111 | 0 | 0 | 0% |
| `commit_and_push` | 93 | 5 | 0 | 5.4% |
| `load_skill` | 93 | 0 | 0 | 0% |
| `get_issue` | 90 | 0 | 0 | 0% |
| `check_merge_readiness` | 85 | 0 | 0 | 0% |
| `list` | 79 | 0 | 0 | 0% |
| `create_pr` | 73 | 2 | 0 | 2.7% |
| `get_issue_comments` | 72 | 0 | 0 | 0% |
| `glob` | 72 | 0 | 0 | 0% |
| `get_pr_reviews` | 69 | 0 | 0 | 0% |
| `get_pr_diff` | 61 | 0 | 0 | 0% |
| `get_branch` | 60 | 0 | 0 | 0% |
| `list_pr_review_comments` | 54 | 0 | 0 | 0% |
| `merge_pr` | 52 | 0 | 0 | 0% |
| `create_sub_issue` | 49 | 1 | 0 | 2% |
| `launch_sub_agent` | 37 | 0 | 0 | 0% |
| `request_close_issue` | 32 | 1 | 0 | 3.1% |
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
| `search_code` | 2 | 0 | 0 | 0% |
| `sync_branch` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,865 | 67.4% |
| `edit` | 610 | 22% |
| `search` | 150 | 5.4% |
| `open` | 96 | 3.5% |
| `verify` | 47 | 1.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 79 | 84.9% |
| `web-search` | 7 | 7.5% |
| `vector-design` | 3 | 3.2% |
| `pipeline-setup` | 2 | 2.2% |
| `environment` | 1 | 1.1% |
| `secrets-in-a-check` | 1 | 1.1% |

## Last 30 days

156 sessions.

**Ran to an end without a report:** 31 of 147 sessions whose last run the core recorded as `completed` — 21.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**186,121,754 tokens** over 160 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.2% of that prompt was served from cache**, over the 159 of 160 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 2,620,953 | 8,073,808 | 8,728,226 | 186,121,754 |
| messages per session | 129 | 200 | 305 | 473 | 19,549 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 55 | 35.3% |
| `reviewer` | 52 | 33.3% |
| `atomaton` | 46 | 29.5% |
| `designer` | 3 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,971 | 116 | 68 | 3.9% |
| `read` | 1,361 | 19 | 0 | 1.4% |
| `grep` | 464 | 3 | 2 | 0.6% |
| `fetch` | 375 | 55 | 0 | 14.7% |
| `edit` | 344 | 4 | 0 | 1.2% |
| `write` | 340 | 6 | 0 | 1.8% |
| `get_check_runs` | 117 | 2 | 0 | 1.7% |
| `get_pr` | 116 | 0 | 0 | 0% |
| `commit_and_push` | 101 | 7 | 0 | 6.9% |
| `get_issue` | 100 | 0 | 0 | 0% |
| `load_skill` | 99 | 0 | 0 | 0% |
| `list` | 89 | 0 | 0 | 0% |
| `check_merge_readiness` | 87 | 0 | 0 | 0% |
| `get_issue_comments` | 78 | 0 | 0 | 0% |
| `glob` | 78 | 0 | 0 | 0% |
| `create_pr` | 76 | 2 | 0 | 2.6% |
| `get_pr_reviews` | 71 | 0 | 0 | 0% |
| `get_branch` | 66 | 0 | 0 | 0% |
| `get_pr_diff` | 65 | 0 | 0 | 0% |
| `list_pr_review_comments` | 55 | 0 | 0 | 0% |
| `merge_pr` | 54 | 0 | 0 | 0% |
| `create_sub_issue` | 49 | 1 | 0 | 2% |
| `launch_sub_agent` | 37 | 0 | 0 | 0% |
| `request_close_issue` | 35 | 1 | 0 | 2.9% |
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
| `search_code` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,015 | 67.8% |
| `edit` | 641 | 21.6% |
| `search` | 157 | 5.3% |
| `open` | 100 | 3.4% |
| `verify` | 58 | 2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 84 | 84.8% |
| `web-search` | 7 | 7.1% |
| `pipeline-setup` | 3 | 3% |
| `vector-design` | 3 | 3% |
| `environment` | 1 | 1% |
| `secrets-in-a-check` | 1 | 1% |

## Last year

156 sessions.

**Ran to an end without a report:** 31 of 147 sessions whose last run the core recorded as `completed` — 21.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**186,121,754 tokens** over 160 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.2% of that prompt was served from cache**, over the 159 of 160 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 2,620,953 | 8,073,808 | 8,728,226 | 186,121,754 |
| messages per session | 129 | 200 | 305 | 473 | 19,549 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 55 | 35.3% |
| `reviewer` | 52 | 33.3% |
| `atomaton` | 46 | 29.5% |
| `designer` | 3 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,971 | 116 | 68 | 3.9% |
| `read` | 1,361 | 19 | 0 | 1.4% |
| `grep` | 464 | 3 | 2 | 0.6% |
| `fetch` | 375 | 55 | 0 | 14.7% |
| `edit` | 344 | 4 | 0 | 1.2% |
| `write` | 340 | 6 | 0 | 1.8% |
| `get_check_runs` | 117 | 2 | 0 | 1.7% |
| `get_pr` | 116 | 0 | 0 | 0% |
| `commit_and_push` | 101 | 7 | 0 | 6.9% |
| `get_issue` | 100 | 0 | 0 | 0% |
| `load_skill` | 99 | 0 | 0 | 0% |
| `list` | 89 | 0 | 0 | 0% |
| `check_merge_readiness` | 87 | 0 | 0 | 0% |
| `get_issue_comments` | 78 | 0 | 0 | 0% |
| `glob` | 78 | 0 | 0 | 0% |
| `create_pr` | 76 | 2 | 0 | 2.6% |
| `get_pr_reviews` | 71 | 0 | 0 | 0% |
| `get_branch` | 66 | 0 | 0 | 0% |
| `get_pr_diff` | 65 | 0 | 0 | 0% |
| `list_pr_review_comments` | 55 | 0 | 0 | 0% |
| `merge_pr` | 54 | 0 | 0 | 0% |
| `create_sub_issue` | 49 | 1 | 0 | 2% |
| `launch_sub_agent` | 37 | 0 | 0 | 0% |
| `request_close_issue` | 35 | 1 | 0 | 2.9% |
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
| `search_code` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,015 | 67.8% |
| `edit` | 641 | 21.6% |
| `search` | 157 | 5.3% |
| `open` | 100 | 3.4% |
| `verify` | 58 | 2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 84 | 84.8% |
| `web-search` | 7 | 7.1% |
| `pipeline-setup` | 3 | 3% |
| `vector-design` | 3 | 3% |
| `environment` | 1 | 1% |
| `secrets-in-a-check` | 1 | 1% |

## All time

159 sessions.

**Ran to an end without a report:** 31 of 147 sessions whose last run the core recorded as `completed` — 21.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 3 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**186,121,754 tokens** over 160 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.2% of that prompt was served from cache**, over the 159 of 160 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 2,620,953 | 8,073,808 | 8,728,226 | 186,121,754 |
| messages per session | 129 | 200 | 305 | 473 | 19,558 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 58 | 36.5% |
| `reviewer` | 52 | 32.7% |
| `atomaton` | 46 | 28.9% |
| `designer` | 3 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,971 | 116 | 68 | 3.9% |
| `read` | 1,361 | 19 | 0 | 1.4% |
| `grep` | 464 | 3 | 2 | 0.6% |
| `fetch` | 375 | 55 | 0 | 14.7% |
| `edit` | 344 | 4 | 0 | 1.2% |
| `write` | 340 | 6 | 0 | 1.8% |
| `get_check_runs` | 117 | 2 | 0 | 1.7% |
| `get_pr` | 116 | 0 | 0 | 0% |
| `commit_and_push` | 101 | 7 | 0 | 6.9% |
| `get_issue` | 100 | 0 | 0 | 0% |
| `load_skill` | 99 | 0 | 0 | 0% |
| `list` | 89 | 0 | 0 | 0% |
| `check_merge_readiness` | 87 | 0 | 0 | 0% |
| `get_issue_comments` | 78 | 0 | 0 | 0% |
| `glob` | 78 | 0 | 0 | 0% |
| `create_pr` | 76 | 2 | 0 | 2.6% |
| `get_pr_reviews` | 71 | 0 | 0 | 0% |
| `get_branch` | 66 | 0 | 0 | 0% |
| `get_pr_diff` | 65 | 0 | 0 | 0% |
| `list_pr_review_comments` | 55 | 0 | 0 | 0% |
| `merge_pr` | 54 | 0 | 0 | 0% |
| `create_sub_issue` | 49 | 1 | 0 | 2% |
| `launch_sub_agent` | 37 | 0 | 0 | 0% |
| `request_close_issue` | 35 | 1 | 0 | 2.9% |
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
| `search_code` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,015 | 67.8% |
| `edit` | 641 | 21.6% |
| `search` | 157 | 5.3% |
| `open` | 100 | 3.4% |
| `verify` | 58 | 2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 84 | 84.8% |
| `web-search` | 7 | 7.1% |
| `pipeline-setup` | 3 | 3% |
| `vector-design` | 3 | 3% |
| `environment` | 1 | 1% |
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
- `invariant-shape`
- `on-demand-audit`
- `visual-design`
