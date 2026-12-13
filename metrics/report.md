# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-13.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,719 | 1.9% | 69 | 1,848 | 3 | 18.9 |
| Last 30 days | 2,018 | 3% | 71 | 2,070 | 3 | 19.4 |
| Last year | 2,018 | 3% | 71 | 2,070 | 3 | 19.4 |
| All time | 2,018 | 3% | 71 | 2,070 | 3 | 19.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,957 |
| `failed` | 43 |
| `context_limit` | 18 |

## Last 7 days

158 sessions.

**Ran to an end without a report:** 37 of 153 sessions whose last run the core recorded as `completed` — 24.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**224,702,787 tokens** over 167 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.3% of that prompt was served from cache**, over the 166 of 167 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 817,077 | 3,484,670 | 9,504,367 | 11,126,683 | 224,702,787 |
| messages per session | 132 | 212 | 388 | 473 | 20,518 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 54 | 34.2% |
| `engineer` | 51 | 32.3% |
| `atomaton` | 47 | 29.7% |
| `designer` | 6 | 3.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,849 | 78 | 61 | 2.7% |
| `read` | 1,406 | 19 | 0 | 1.4% |
| `grep` | 448 | 3 | 2 | 0.7% |
| `edit` | 359 | 6 | 0 | 1.7% |
| `fetch` | 349 | 60 | 0 | 17.2% |
| `write` | 253 | 6 | 0 | 2.4% |
| `get_check_runs` | 120 | 3 | 0 | 2.5% |
| `get_pr` | 114 | 0 | 0 | 0% |
| `load_skill` | 101 | 0 | 0 | 0% |
| `commit_and_push` | 99 | 5 | 0 | 5.1% |
| `check_merge_readiness` | 91 | 0 | 0 | 0% |
| `get_issue` | 85 | 0 | 0 | 0% |
| `list` | 80 | 0 | 0 | 0% |
| `create_pr` | 79 | 3 | 0 | 3.8% |
| `glob` | 76 | 0 | 0 | 0% |
| `get_pr_reviews` | 72 | 0 | 0 | 0% |
| `get_issue_comments` | 71 | 0 | 0 | 0% |
| `get_pr_diff` | 64 | 0 | 0 | 0% |
| `get_branch` | 61 | 0 | 0 | 0% |
| `list_pr_review_comments` | 56 | 0 | 0 | 0% |
| `create_sub_issue` | 55 | 1 | 0 | 1.8% |
| `merge_pr` | 54 | 0 | 0 | 0% |
| `launch_sub_agent` | 39 | 0 | 0 | 0% |
| `request_close_issue` | 33 | 1 | 0 | 3% |
| `publish_draft` | 23 | 0 | 0 | 0% |
| `update_pr` | 18 | 3 | 0 | 16.7% |
| `list_prs` | 14 | 0 | 0 | 0% |
| `search_issues` | 13 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `search_remote_code` | 8 | 3 | 0 | 37.5% |
| `create_root_issue` | 7 | 0 | 0 | 0% |
| `delegate` | 6 | 0 | 0 | 0% |
| `list_issues` | 6 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `merge_base_into_branch` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `render` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |
| `sync_branch` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,867 | 65.5% |
| `edit` | 611 | 21.4% |
| `search` | 177 | 6.2% |
| `open` | 121 | 4.2% |
| `verify` | 73 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 83 | 82.2% |
| `web-search` | 8 | 7.9% |
| `vector-design` | 3 | 3% |
| `pipeline-setup` | 2 | 2% |
| `visual-design` | 2 | 2% |
| `environment` | 1 | 1% |
| `invariant-shape` | 1 | 1% |
| `secrets-in-a-check` | 1 | 1% |

## Last 30 days

175 sessions.

**Ran to an end without a report:** 39 of 166 sessions whose last run the core recorded as `completed` — 23.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**249,135,068 tokens** over 185 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.6% of that prompt was served from cache**, over the 184 of 185 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 817,077 | 3,102,601 | 9,504,367 | 11,126,683 | 249,135,068 |
| messages per session | 130 | 212 | 388 | 473 | 22,573 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 60 | 34.3% |
| `reviewer` | 58 | 33.1% |
| `atomaton` | 51 | 29.1% |
| `designer` | 6 | 3.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,396 | 129 | 72 | 3.8% |
| `read` | 1,541 | 22 | 0 | 1.4% |
| `grep` | 493 | 3 | 2 | 0.6% |
| `edit` | 418 | 6 | 0 | 1.4% |
| `fetch` | 398 | 60 | 0 | 15.1% |
| `write` | 376 | 6 | 0 | 1.6% |
| `get_check_runs` | 126 | 3 | 0 | 2.4% |
| `get_pr` | 124 | 0 | 0 | 0% |
| `load_skill` | 113 | 0 | 0 | 0% |
| `commit_and_push` | 111 | 7 | 0 | 6.3% |
| `get_issue` | 103 | 0 | 0 | 0% |
| `list` | 96 | 0 | 0 | 0% |
| `check_merge_readiness` | 95 | 0 | 0 | 0% |
| `get_issue_comments` | 87 | 0 | 0 | 0% |
| `create_pr` | 84 | 3 | 0 | 3.6% |
| `glob` | 83 | 0 | 0 | 0% |
| `get_pr_reviews` | 76 | 0 | 0 | 0% |
| `get_branch` | 71 | 0 | 0 | 0% |
| `get_pr_diff` | 70 | 0 | 0 | 0% |
| `list_pr_review_comments` | 58 | 0 | 0 | 0% |
| `merge_pr` | 58 | 0 | 0 | 0% |
| `create_sub_issue` | 55 | 1 | 0 | 1.8% |
| `launch_sub_agent` | 39 | 0 | 0 | 0% |
| `request_close_issue` | 38 | 1 | 0 | 2.6% |
| `publish_draft` | 23 | 0 | 0 | 0% |
| `update_pr` | 20 | 3 | 0 | 15% |
| `list_prs` | 16 | 0 | 0 | 0% |
| `search_issues` | 13 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `search_remote_code` | 9 | 3 | 0 | 33.3% |
| `delegate` | 7 | 0 | 0 | 0% |
| `list_issues` | 6 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `merge_base_into_branch` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `render` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,270 | 66.8% |
| `edit` | 730 | 21.5% |
| `search` | 184 | 5.4% |
| `open` | 128 | 3.8% |
| `verify` | 84 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 94 | 83.2% |
| `web-search` | 8 | 7.1% |
| `pipeline-setup` | 3 | 2.7% |
| `vector-design` | 3 | 2.7% |
| `visual-design` | 2 | 1.8% |
| `environment` | 1 | 0.9% |
| `invariant-shape` | 1 | 0.9% |
| `secrets-in-a-check` | 1 | 0.9% |

## Last year

175 sessions.

**Ran to an end without a report:** 39 of 166 sessions whose last run the core recorded as `completed` — 23.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**249,135,068 tokens** over 185 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.6% of that prompt was served from cache**, over the 184 of 185 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 817,077 | 3,102,601 | 9,504,367 | 11,126,683 | 249,135,068 |
| messages per session | 130 | 212 | 388 | 473 | 22,573 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 60 | 34.3% |
| `reviewer` | 58 | 33.1% |
| `atomaton` | 51 | 29.1% |
| `designer` | 6 | 3.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,396 | 129 | 72 | 3.8% |
| `read` | 1,541 | 22 | 0 | 1.4% |
| `grep` | 493 | 3 | 2 | 0.6% |
| `edit` | 418 | 6 | 0 | 1.4% |
| `fetch` | 398 | 60 | 0 | 15.1% |
| `write` | 376 | 6 | 0 | 1.6% |
| `get_check_runs` | 126 | 3 | 0 | 2.4% |
| `get_pr` | 124 | 0 | 0 | 0% |
| `load_skill` | 113 | 0 | 0 | 0% |
| `commit_and_push` | 111 | 7 | 0 | 6.3% |
| `get_issue` | 103 | 0 | 0 | 0% |
| `list` | 96 | 0 | 0 | 0% |
| `check_merge_readiness` | 95 | 0 | 0 | 0% |
| `get_issue_comments` | 87 | 0 | 0 | 0% |
| `create_pr` | 84 | 3 | 0 | 3.6% |
| `glob` | 83 | 0 | 0 | 0% |
| `get_pr_reviews` | 76 | 0 | 0 | 0% |
| `get_branch` | 71 | 0 | 0 | 0% |
| `get_pr_diff` | 70 | 0 | 0 | 0% |
| `list_pr_review_comments` | 58 | 0 | 0 | 0% |
| `merge_pr` | 58 | 0 | 0 | 0% |
| `create_sub_issue` | 55 | 1 | 0 | 1.8% |
| `launch_sub_agent` | 39 | 0 | 0 | 0% |
| `request_close_issue` | 38 | 1 | 0 | 2.6% |
| `publish_draft` | 23 | 0 | 0 | 0% |
| `update_pr` | 20 | 3 | 0 | 15% |
| `list_prs` | 16 | 0 | 0 | 0% |
| `search_issues` | 13 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `search_remote_code` | 9 | 3 | 0 | 33.3% |
| `delegate` | 7 | 0 | 0 | 0% |
| `list_issues` | 6 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `merge_base_into_branch` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `render` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,270 | 66.8% |
| `edit` | 730 | 21.5% |
| `search` | 184 | 5.4% |
| `open` | 128 | 3.8% |
| `verify` | 84 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 94 | 83.2% |
| `web-search` | 8 | 7.1% |
| `pipeline-setup` | 3 | 2.7% |
| `vector-design` | 3 | 2.7% |
| `visual-design` | 2 | 1.8% |
| `environment` | 1 | 0.9% |
| `invariant-shape` | 1 | 0.9% |
| `secrets-in-a-check` | 1 | 0.9% |

## All time

182 sessions.

**Ran to an end without a report:** 39 of 166 sessions whose last run the core recorded as `completed` — 23.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 7 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**249,135,068 tokens** over 185 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.6% of that prompt was served from cache**, over the 184 of 185 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 817,077 | 3,102,601 | 9,504,367 | 11,126,683 | 249,135,068 |
| messages per session | 129 | 207 | 388 | 473 | 22,593 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 66 | 36.3% |
| `reviewer` | 58 | 31.9% |
| `atomaton` | 51 | 28% |
| `designer` | 7 | 3.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,396 | 129 | 72 | 3.8% |
| `read` | 1,541 | 22 | 0 | 1.4% |
| `grep` | 493 | 3 | 2 | 0.6% |
| `edit` | 418 | 6 | 0 | 1.4% |
| `fetch` | 398 | 60 | 0 | 15.1% |
| `write` | 376 | 6 | 0 | 1.6% |
| `get_check_runs` | 126 | 3 | 0 | 2.4% |
| `get_pr` | 124 | 0 | 0 | 0% |
| `load_skill` | 113 | 0 | 0 | 0% |
| `commit_and_push` | 111 | 7 | 0 | 6.3% |
| `get_issue` | 103 | 0 | 0 | 0% |
| `list` | 96 | 0 | 0 | 0% |
| `check_merge_readiness` | 95 | 0 | 0 | 0% |
| `get_issue_comments` | 87 | 0 | 0 | 0% |
| `create_pr` | 84 | 3 | 0 | 3.6% |
| `glob` | 83 | 0 | 0 | 0% |
| `get_pr_reviews` | 76 | 0 | 0 | 0% |
| `get_branch` | 71 | 0 | 0 | 0% |
| `get_pr_diff` | 70 | 0 | 0 | 0% |
| `list_pr_review_comments` | 58 | 0 | 0 | 0% |
| `merge_pr` | 58 | 0 | 0 | 0% |
| `create_sub_issue` | 55 | 1 | 0 | 1.8% |
| `launch_sub_agent` | 39 | 0 | 0 | 0% |
| `request_close_issue` | 38 | 1 | 0 | 2.6% |
| `publish_draft` | 23 | 0 | 0 | 0% |
| `update_pr` | 20 | 3 | 0 | 15% |
| `list_prs` | 16 | 0 | 0 | 0% |
| `search_issues` | 13 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `search_remote_code` | 9 | 3 | 0 | 33.3% |
| `delegate` | 7 | 0 | 0 | 0% |
| `list_issues` | 6 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `merge_base_into_branch` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `render` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,270 | 66.8% |
| `edit` | 730 | 21.5% |
| `search` | 184 | 5.4% |
| `open` | 128 | 3.8% |
| `verify` | 84 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 94 | 83.2% |
| `web-search` | 8 | 7.1% |
| `pipeline-setup` | 3 | 2.7% |
| `vector-design` | 3 | 2.7% |
| `visual-design` | 2 | 1.8% |
| `environment` | 1 | 0.9% |
| `invariant-shape` | 1 | 0.9% |
| `secrets-in-a-check` | 1 | 0.9% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

Nothing reported a problem alongside an answer.

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `gh-actions-surface`
- `on-demand-audit`
