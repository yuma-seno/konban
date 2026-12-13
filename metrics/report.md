# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-13.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,785 | 2% | 71 | 1,848 | 3 | 18.1 |
| Last 30 days | 2,085 | 3% | 71 | 2,070 | 3 | 18.3 |
| Last year | 2,085 | 3% | 71 | 2,070 | 3 | 18.3 |
| All time | 2,085 | 3% | 71 | 2,070 | 3 | 18.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,022 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

178 sessions.

**Ran to an end without a report:** 40 of 173 sessions whose last run the core recorded as `completed` — 23.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**314,568,850 tokens** over 197 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.1% of that prompt was served from cache**, over the 196 of 197 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 901,256 | 3,739,363 | 10,526,878 | 11,126,683 | 314,568,850 |
| messages per session | 129 | 219 | 388 | 473 | 23,618 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 63 | 35.4% |
| `engineer` | 59 | 33.1% |
| `atomaton` | 50 | 28.1% |
| `designer` | 6 | 3.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,413 | 106 | 66 | 3.1% |
| `read` | 1,815 | 21 | 0 | 1.2% |
| `grep` | 597 | 5 | 2 | 0.8% |
| `edit` | 407 | 7 | 0 | 1.7% |
| `fetch` | 397 | 62 | 0 | 15.6% |
| `write` | 286 | 7 | 0 | 2.4% |
| `get_check_runs` | 155 | 3 | 0 | 1.9% |
| `commit_and_push` | 133 | 7 | 0 | 5.3% |
| `get_pr` | 131 | 0 | 0 | 0% |
| `check_merge_readiness` | 130 | 0 | 0 | 0% |
| `load_skill` | 110 | 0 | 0 | 0% |
| `list` | 97 | 0 | 0 | 0% |
| `get_issue` | 95 | 0 | 0 | 0% |
| `glob` | 91 | 0 | 0 | 0% |
| `create_pr` | 87 | 4 | 0 | 4.6% |
| `get_pr_diff` | 81 | 0 | 0 | 0% |
| `get_issue_comments` | 80 | 0 | 0 | 0% |
| `get_pr_reviews` | 79 | 0 | 0 | 0% |
| `get_branch` | 68 | 0 | 0 | 0% |
| `merge_pr` | 61 | 0 | 0 | 0% |
| `list_pr_review_comments` | 60 | 0 | 0 | 0% |
| `create_sub_issue` | 55 | 1 | 0 | 1.8% |
| `update_pr` | 40 | 3 | 0 | 7.5% |
| `launch_sub_agent` | 39 | 0 | 0 | 0% |
| `request_close_issue` | 38 | 1 | 0 | 2.6% |
| `publish_draft` | 36 | 0 | 0 | 0% |
| `search_issues` | 20 | 0 | 0 | 0% |
| `list_prs` | 15 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 10 | 0 | 0 | 0% |
| `search_remote_code` | 10 | 4 | 0 | 40% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `delegate` | 7 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `render` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |
| `sync_branch` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,280 | 66.8% |
| `edit` | 741 | 21.7% |
| `search` | 192 | 5.6% |
| `open` | 124 | 3.6% |
| `verify` | 76 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 91 | 82.7% |
| `web-search` | 8 | 7.3% |
| `vector-design` | 3 | 2.7% |
| `invariant-shape` | 2 | 1.8% |
| `pipeline-setup` | 2 | 1.8% |
| `visual-design` | 2 | 1.8% |
| `environment` | 1 | 0.9% |
| `secrets-in-a-check` | 1 | 0.9% |

## Last 30 days

195 sessions.

**Ran to an end without a report:** 42 of 186 sessions whose last run the core recorded as `completed` — 22.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**339,001,131 tokens** over 215 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.3% of that prompt was served from cache**, over the 214 of 215 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 880,701 | 3,707,772 | 9,636,881 | 11,126,683 | 339,001,131 |
| messages per session | 129 | 219 | 388 | 473 | 25,673 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 68 | 34.9% |
| `reviewer` | 67 | 34.4% |
| `atomaton` | 54 | 27.7% |
| `designer` | 6 | 3.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,960 | 157 | 77 | 4% |
| `read` | 1,950 | 24 | 0 | 1.2% |
| `grep` | 642 | 5 | 2 | 0.8% |
| `edit` | 466 | 7 | 0 | 1.5% |
| `fetch` | 446 | 62 | 0 | 13.9% |
| `write` | 409 | 7 | 0 | 1.7% |
| `get_check_runs` | 161 | 3 | 0 | 1.9% |
| `commit_and_push` | 145 | 9 | 0 | 6.2% |
| `get_pr` | 141 | 0 | 0 | 0% |
| `check_merge_readiness` | 134 | 0 | 0 | 0% |
| `load_skill` | 122 | 0 | 0 | 0% |
| `get_issue` | 113 | 0 | 0 | 0% |
| `list` | 113 | 0 | 0 | 0% |
| `glob` | 98 | 0 | 0 | 0% |
| `get_issue_comments` | 96 | 0 | 0 | 0% |
| `create_pr` | 92 | 4 | 0 | 4.3% |
| `get_pr_diff` | 87 | 0 | 0 | 0% |
| `get_pr_reviews` | 83 | 0 | 0 | 0% |
| `get_branch` | 78 | 0 | 0 | 0% |
| `merge_pr` | 65 | 0 | 0 | 0% |
| `list_pr_review_comments` | 62 | 0 | 0 | 0% |
| `create_sub_issue` | 55 | 1 | 0 | 1.8% |
| `request_close_issue` | 43 | 1 | 0 | 2.3% |
| `update_pr` | 42 | 3 | 0 | 7.1% |
| `launch_sub_agent` | 39 | 0 | 0 | 0% |
| `publish_draft` | 36 | 0 | 0 | 0% |
| `search_issues` | 20 | 0 | 0 | 0% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `create_root_issue` | 11 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `merge_base_into_branch` | 10 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `delegate` | 8 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `render` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,683 | 67.8% |
| `edit` | 860 | 21.7% |
| `search` | 199 | 5% |
| `open` | 131 | 3.3% |
| `verify` | 87 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 102 | 83.6% |
| `web-search` | 8 | 6.6% |
| `pipeline-setup` | 3 | 2.5% |
| `vector-design` | 3 | 2.5% |
| `invariant-shape` | 2 | 1.6% |
| `visual-design` | 2 | 1.6% |
| `environment` | 1 | 0.8% |
| `secrets-in-a-check` | 1 | 0.8% |

## Last year

195 sessions.

**Ran to an end without a report:** 42 of 186 sessions whose last run the core recorded as `completed` — 22.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**339,001,131 tokens** over 215 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.3% of that prompt was served from cache**, over the 214 of 215 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 880,701 | 3,707,772 | 9,636,881 | 11,126,683 | 339,001,131 |
| messages per session | 129 | 219 | 388 | 473 | 25,673 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 68 | 34.9% |
| `reviewer` | 67 | 34.4% |
| `atomaton` | 54 | 27.7% |
| `designer` | 6 | 3.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,960 | 157 | 77 | 4% |
| `read` | 1,950 | 24 | 0 | 1.2% |
| `grep` | 642 | 5 | 2 | 0.8% |
| `edit` | 466 | 7 | 0 | 1.5% |
| `fetch` | 446 | 62 | 0 | 13.9% |
| `write` | 409 | 7 | 0 | 1.7% |
| `get_check_runs` | 161 | 3 | 0 | 1.9% |
| `commit_and_push` | 145 | 9 | 0 | 6.2% |
| `get_pr` | 141 | 0 | 0 | 0% |
| `check_merge_readiness` | 134 | 0 | 0 | 0% |
| `load_skill` | 122 | 0 | 0 | 0% |
| `get_issue` | 113 | 0 | 0 | 0% |
| `list` | 113 | 0 | 0 | 0% |
| `glob` | 98 | 0 | 0 | 0% |
| `get_issue_comments` | 96 | 0 | 0 | 0% |
| `create_pr` | 92 | 4 | 0 | 4.3% |
| `get_pr_diff` | 87 | 0 | 0 | 0% |
| `get_pr_reviews` | 83 | 0 | 0 | 0% |
| `get_branch` | 78 | 0 | 0 | 0% |
| `merge_pr` | 65 | 0 | 0 | 0% |
| `list_pr_review_comments` | 62 | 0 | 0 | 0% |
| `create_sub_issue` | 55 | 1 | 0 | 1.8% |
| `request_close_issue` | 43 | 1 | 0 | 2.3% |
| `update_pr` | 42 | 3 | 0 | 7.1% |
| `launch_sub_agent` | 39 | 0 | 0 | 0% |
| `publish_draft` | 36 | 0 | 0 | 0% |
| `search_issues` | 20 | 0 | 0 | 0% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `create_root_issue` | 11 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `merge_base_into_branch` | 10 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `delegate` | 8 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `render` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,683 | 67.8% |
| `edit` | 860 | 21.7% |
| `search` | 199 | 5% |
| `open` | 131 | 3.3% |
| `verify` | 87 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 102 | 83.6% |
| `web-search` | 8 | 6.6% |
| `pipeline-setup` | 3 | 2.5% |
| `vector-design` | 3 | 2.5% |
| `invariant-shape` | 2 | 1.6% |
| `visual-design` | 2 | 1.6% |
| `environment` | 1 | 0.8% |
| `secrets-in-a-check` | 1 | 0.8% |

## All time

203 sessions.

**Ran to an end without a report:** 42 of 186 sessions whose last run the core recorded as `completed` — 22.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 8 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**339,001,131 tokens** over 215 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.3% of that prompt was served from cache**, over the 214 of 215 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 880,701 | 3,707,772 | 9,636,881 | 11,126,683 | 339,001,131 |
| messages per session | 129 | 218 | 352 | 473 | 25,696 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 75 | 36.9% |
| `reviewer` | 67 | 33% |
| `atomaton` | 54 | 26.6% |
| `designer` | 7 | 3.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,960 | 157 | 77 | 4% |
| `read` | 1,950 | 24 | 0 | 1.2% |
| `grep` | 642 | 5 | 2 | 0.8% |
| `edit` | 466 | 7 | 0 | 1.5% |
| `fetch` | 446 | 62 | 0 | 13.9% |
| `write` | 409 | 7 | 0 | 1.7% |
| `get_check_runs` | 161 | 3 | 0 | 1.9% |
| `commit_and_push` | 145 | 9 | 0 | 6.2% |
| `get_pr` | 141 | 0 | 0 | 0% |
| `check_merge_readiness` | 134 | 0 | 0 | 0% |
| `load_skill` | 122 | 0 | 0 | 0% |
| `get_issue` | 113 | 0 | 0 | 0% |
| `list` | 113 | 0 | 0 | 0% |
| `glob` | 98 | 0 | 0 | 0% |
| `get_issue_comments` | 96 | 0 | 0 | 0% |
| `create_pr` | 92 | 4 | 0 | 4.3% |
| `get_pr_diff` | 87 | 0 | 0 | 0% |
| `get_pr_reviews` | 83 | 0 | 0 | 0% |
| `get_branch` | 78 | 0 | 0 | 0% |
| `merge_pr` | 65 | 0 | 0 | 0% |
| `list_pr_review_comments` | 62 | 0 | 0 | 0% |
| `create_sub_issue` | 55 | 1 | 0 | 1.8% |
| `request_close_issue` | 43 | 1 | 0 | 2.3% |
| `update_pr` | 42 | 3 | 0 | 7.1% |
| `launch_sub_agent` | 39 | 0 | 0 | 0% |
| `publish_draft` | 36 | 0 | 0 | 0% |
| `search_issues` | 20 | 0 | 0 | 0% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `create_root_issue` | 11 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `merge_base_into_branch` | 10 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `delegate` | 8 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `render` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,683 | 67.8% |
| `edit` | 860 | 21.7% |
| `search` | 199 | 5% |
| `open` | 131 | 3.3% |
| `verify` | 87 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 102 | 83.6% |
| `web-search` | 8 | 6.6% |
| `pipeline-setup` | 3 | 2.5% |
| `vector-design` | 3 | 2.5% |
| `invariant-shape` | 2 | 1.6% |
| `visual-design` | 2 | 1.6% |
| `environment` | 1 | 0.8% |
| `secrets-in-a-check` | 1 | 0.8% |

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
