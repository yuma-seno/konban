# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-11.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,478 | 2.4% | 67 | 1,848 | 3 | 18.9 |
| Last 30 days | 1,668 | 3.4% | 71 | 2,070 | 3 | 19.5 |
| Last year | 1,668 | 3.4% | 71 | 2,070 | 3 | 19.5 |
| All time | 1,668 | 3.4% | 71 | 2,070 | 3 | 19.5 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,612 |
| `failed` | 38 |
| `context_limit` | 18 |

## Last 7 days

146 sessions.

**Ran to an end without a report:** 31 of 138 sessions whose last run the core recorded as `completed` — 22.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**173,298,513 tokens** over 147 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.2% of that prompt was served from cache**, over the 146 of 147 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 760,040 | 2,601,108 | 8,073,808 | 8,728,226 | 173,298,513 |
| messages per session | 129 | 192 | 287 | 473 | 18,083 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 52 | 35.6% |
| `reviewer` | 49 | 33.6% |
| `atomaton` | 42 | 28.8% |
| `designer` | 3 | 2.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,741 | 98 | 59 | 3.6% |
| `read` | 1,266 | 17 | 0 | 1.3% |
| `grep` | 422 | 3 | 2 | 0.7% |
| `fetch` | 331 | 53 | 0 | 16% |
| `edit` | 321 | 4 | 0 | 1.2% |
| `write` | 255 | 6 | 0 | 2.4% |
| `get_check_runs` | 112 | 2 | 0 | 1.8% |
| `get_pr` | 110 | 0 | 0 | 0% |
| `commit_and_push` | 92 | 5 | 0 | 5.4% |
| `load_skill` | 91 | 0 | 0 | 0% |
| `get_issue` | 89 | 0 | 0 | 0% |
| `check_merge_readiness` | 82 | 0 | 0 | 0% |
| `list` | 77 | 0 | 0 | 0% |
| `create_pr` | 73 | 2 | 0 | 2.7% |
| `get_issue_comments` | 71 | 0 | 0 | 0% |
| `glob` | 69 | 0 | 0 | 0% |
| `get_pr_reviews` | 68 | 0 | 0 | 0% |
| `get_pr_diff` | 61 | 0 | 0 | 0% |
| `get_branch` | 60 | 0 | 0 | 0% |
| `list_pr_review_comments` | 54 | 0 | 0 | 0% |
| `merge_pr` | 52 | 0 | 0 | 0% |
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
| `other` | 1,853 | 67.6% |
| `edit` | 607 | 22.1% |
| `search` | 140 | 5.1% |
| `open` | 94 | 3.4% |
| `verify` | 47 | 1.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 77 | 84.6% |
| `web-search` | 7 | 7.7% |
| `vector-design` | 3 | 3.3% |
| `pipeline-setup` | 2 | 2.2% |
| `environment` | 1 | 1.1% |
| `secrets-in-a-check` | 1 | 1.1% |

## Last 30 days

153 sessions.

**Ran to an end without a report:** 32 of 144 sessions whose last run the core recorded as `completed` — 22.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**183,997,117 tokens** over 157 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.3% of that prompt was served from cache**, over the 156 of 157 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 762,871 | 2,620,953 | 8,073,808 | 8,728,226 | 183,997,117 |
| messages per session | 129 | 194 | 287 | 473 | 19,026 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 54 | 35.3% |
| `reviewer` | 51 | 33.3% |
| `atomaton` | 45 | 29.4% |
| `designer` | 3 | 2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,944 | 114 | 66 | 3.9% |
| `read` | 1,340 | 19 | 0 | 1.4% |
| `grep` | 452 | 3 | 2 | 0.7% |
| `fetch` | 365 | 53 | 0 | 14.5% |
| `edit` | 342 | 4 | 0 | 1.2% |
| `write` | 340 | 6 | 0 | 1.8% |
| `get_check_runs` | 115 | 2 | 0 | 1.7% |
| `get_pr` | 115 | 0 | 0 | 0% |
| `commit_and_push` | 100 | 7 | 0 | 7% |
| `get_issue` | 99 | 0 | 0 | 0% |
| `load_skill` | 97 | 0 | 0 | 0% |
| `list` | 87 | 0 | 0 | 0% |
| `check_merge_readiness` | 84 | 0 | 0 | 0% |
| `get_issue_comments` | 77 | 0 | 0 | 0% |
| `create_pr` | 76 | 2 | 0 | 2.6% |
| `glob` | 75 | 0 | 0 | 0% |
| `get_pr_reviews` | 70 | 0 | 0 | 0% |
| `get_branch` | 66 | 0 | 0 | 0% |
| `get_pr_diff` | 65 | 0 | 0 | 0% |
| `list_pr_review_comments` | 55 | 0 | 0 | 0% |
| `merge_pr` | 54 | 0 | 0 | 0% |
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
| `other` | 2,003 | 68% |
| `edit` | 638 | 21.7% |
| `search` | 147 | 5% |
| `open` | 98 | 3.3% |
| `verify` | 58 | 2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 82 | 84.5% |
| `web-search` | 7 | 7.2% |
| `pipeline-setup` | 3 | 3.1% |
| `vector-design` | 3 | 3.1% |
| `environment` | 1 | 1% |
| `secrets-in-a-check` | 1 | 1% |

## Last year

153 sessions.

**Ran to an end without a report:** 32 of 144 sessions whose last run the core recorded as `completed` — 22.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**183,997,117 tokens** over 157 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.3% of that prompt was served from cache**, over the 156 of 157 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 762,871 | 2,620,953 | 8,073,808 | 8,728,226 | 183,997,117 |
| messages per session | 129 | 194 | 287 | 473 | 19,026 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 54 | 35.3% |
| `reviewer` | 51 | 33.3% |
| `atomaton` | 45 | 29.4% |
| `designer` | 3 | 2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,944 | 114 | 66 | 3.9% |
| `read` | 1,340 | 19 | 0 | 1.4% |
| `grep` | 452 | 3 | 2 | 0.7% |
| `fetch` | 365 | 53 | 0 | 14.5% |
| `edit` | 342 | 4 | 0 | 1.2% |
| `write` | 340 | 6 | 0 | 1.8% |
| `get_check_runs` | 115 | 2 | 0 | 1.7% |
| `get_pr` | 115 | 0 | 0 | 0% |
| `commit_and_push` | 100 | 7 | 0 | 7% |
| `get_issue` | 99 | 0 | 0 | 0% |
| `load_skill` | 97 | 0 | 0 | 0% |
| `list` | 87 | 0 | 0 | 0% |
| `check_merge_readiness` | 84 | 0 | 0 | 0% |
| `get_issue_comments` | 77 | 0 | 0 | 0% |
| `create_pr` | 76 | 2 | 0 | 2.6% |
| `glob` | 75 | 0 | 0 | 0% |
| `get_pr_reviews` | 70 | 0 | 0 | 0% |
| `get_branch` | 66 | 0 | 0 | 0% |
| `get_pr_diff` | 65 | 0 | 0 | 0% |
| `list_pr_review_comments` | 55 | 0 | 0 | 0% |
| `merge_pr` | 54 | 0 | 0 | 0% |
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
| `other` | 2,003 | 68% |
| `edit` | 638 | 21.7% |
| `search` | 147 | 5% |
| `open` | 98 | 3.3% |
| `verify` | 58 | 2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 82 | 84.5% |
| `web-search` | 7 | 7.2% |
| `pipeline-setup` | 3 | 3.1% |
| `vector-design` | 3 | 3.1% |
| `environment` | 1 | 1% |
| `secrets-in-a-check` | 1 | 1% |

## All time

156 sessions.

**Ran to an end without a report:** 32 of 144 sessions whose last run the core recorded as `completed` — 22.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 3 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**183,997,117 tokens** over 157 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.3% of that prompt was served from cache**, over the 156 of 157 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 762,871 | 2,620,953 | 8,073,808 | 8,728,226 | 183,997,117 |
| messages per session | 129 | 194 | 287 | 473 | 19,035 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 57 | 36.5% |
| `reviewer` | 51 | 32.7% |
| `atomaton` | 45 | 28.8% |
| `designer` | 3 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,944 | 114 | 66 | 3.9% |
| `read` | 1,340 | 19 | 0 | 1.4% |
| `grep` | 452 | 3 | 2 | 0.7% |
| `fetch` | 365 | 53 | 0 | 14.5% |
| `edit` | 342 | 4 | 0 | 1.2% |
| `write` | 340 | 6 | 0 | 1.8% |
| `get_check_runs` | 115 | 2 | 0 | 1.7% |
| `get_pr` | 115 | 0 | 0 | 0% |
| `commit_and_push` | 100 | 7 | 0 | 7% |
| `get_issue` | 99 | 0 | 0 | 0% |
| `load_skill` | 97 | 0 | 0 | 0% |
| `list` | 87 | 0 | 0 | 0% |
| `check_merge_readiness` | 84 | 0 | 0 | 0% |
| `get_issue_comments` | 77 | 0 | 0 | 0% |
| `create_pr` | 76 | 2 | 0 | 2.6% |
| `glob` | 75 | 0 | 0 | 0% |
| `get_pr_reviews` | 70 | 0 | 0 | 0% |
| `get_branch` | 66 | 0 | 0 | 0% |
| `get_pr_diff` | 65 | 0 | 0 | 0% |
| `list_pr_review_comments` | 55 | 0 | 0 | 0% |
| `merge_pr` | 54 | 0 | 0 | 0% |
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
| `other` | 2,003 | 68% |
| `edit` | 638 | 21.7% |
| `search` | 147 | 5% |
| `open` | 98 | 3.3% |
| `verify` | 58 | 2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 82 | 84.5% |
| `web-search` | 7 | 7.2% |
| `pipeline-setup` | 3 | 3.1% |
| `vector-design` | 3 | 3.1% |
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
