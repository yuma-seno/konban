# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-13.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,746 | 2% | 69 | 1,848 | 3 | 18.3 |
| Last 30 days | 2,045 | 3.1% | 71 | 2,070 | 3 | 19.0 |
| Last year | 2,045 | 3.1% | 71 | 2,070 | 3 | 19.0 |
| All time | 2,045 | 3.1% | 71 | 2,070 | 3 | 19.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,982 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

171 sessions.

**Ran to an end without a report:** 39 of 165 sessions whose last run the core recorded as `completed` — 23.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**260,701,479 tokens** over 181 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.2% of that prompt was served from cache**, over the 180 of 181 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 819,778 | 3,558,343 | 9,504,367 | 11,126,683 | 260,701,479 |
| messages per session | 129 | 207 | 388 | 473 | 22,142 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 59 | 34.5% |
| `engineer` | 56 | 32.7% |
| `atomaton` | 50 | 29.2% |
| `designer` | 6 | 3.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,154 | 93 | 65 | 2.9% |
| `read` | 1,620 | 21 | 0 | 1.3% |
| `grep` | 514 | 4 | 2 | 0.8% |
| `edit` | 388 | 6 | 0 | 1.5% |
| `fetch` | 378 | 62 | 0 | 16.4% |
| `write` | 284 | 7 | 0 | 2.5% |
| `get_check_runs` | 139 | 3 | 0 | 2.2% |
| `get_pr` | 124 | 0 | 0 | 0% |
| `commit_and_push` | 114 | 7 | 0 | 6.1% |
| `load_skill` | 107 | 0 | 0 | 0% |
| `check_merge_readiness` | 105 | 0 | 0 | 0% |
| `get_issue` | 93 | 0 | 0 | 0% |
| `list` | 90 | 0 | 0 | 0% |
| `create_pr` | 84 | 3 | 0 | 3.6% |
| `glob` | 82 | 0 | 0 | 0% |
| `get_issue_comments` | 79 | 0 | 0 | 0% |
| `get_pr_reviews` | 77 | 0 | 0 | 0% |
| `get_pr_diff` | 72 | 0 | 0 | 0% |
| `get_branch` | 64 | 0 | 0 | 0% |
| `list_pr_review_comments` | 58 | 0 | 0 | 0% |
| `merge_pr` | 58 | 0 | 0 | 0% |
| `create_sub_issue` | 55 | 1 | 0 | 1.8% |
| `launch_sub_agent` | 39 | 0 | 0 | 0% |
| `request_close_issue` | 35 | 1 | 0 | 2.9% |
| `publish_draft` | 30 | 0 | 0 | 0% |
| `update_pr` | 24 | 3 | 0 | 12.5% |
| `search_issues` | 17 | 0 | 0 | 0% |
| `list_prs` | 15 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `search_remote_code` | 10 | 4 | 0 | 40% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `delegate` | 7 | 0 | 0 | 0% |
| `list_issues` | 6 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `merge_base_into_branch` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `render` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |
| `sync_branch` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,086 | 66.1% |
| `edit` | 678 | 21.5% |
| `search` | 191 | 6.1% |
| `open` | 124 | 3.9% |
| `verify` | 75 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 88 | 82.2% |
| `web-search` | 8 | 7.5% |
| `vector-design` | 3 | 2.8% |
| `invariant-shape` | 2 | 1.9% |
| `pipeline-setup` | 2 | 1.9% |
| `visual-design` | 2 | 1.9% |
| `environment` | 1 | 0.9% |
| `secrets-in-a-check` | 1 | 0.9% |

## Last 30 days

188 sessions.

**Ran to an end without a report:** 41 of 178 sessions whose last run the core recorded as `completed` — 23%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**285,133,760 tokens** over 199 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.5% of that prompt was served from cache**, over the 198 of 199 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 819,778 | 3,558,343 | 9,504,367 | 11,126,683 | 285,133,760 |
| messages per session | 129 | 207 | 388 | 473 | 24,197 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 65 | 34.6% |
| `reviewer` | 63 | 33.5% |
| `atomaton` | 54 | 28.7% |
| `designer` | 6 | 3.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,701 | 144 | 76 | 3.9% |
| `read` | 1,755 | 24 | 0 | 1.4% |
| `grep` | 559 | 4 | 2 | 0.7% |
| `edit` | 447 | 6 | 0 | 1.3% |
| `fetch` | 427 | 62 | 0 | 14.5% |
| `write` | 407 | 7 | 0 | 1.7% |
| `get_check_runs` | 145 | 3 | 0 | 2.1% |
| `get_pr` | 134 | 0 | 0 | 0% |
| `commit_and_push` | 126 | 9 | 0 | 7.1% |
| `load_skill` | 119 | 0 | 0 | 0% |
| `get_issue` | 111 | 0 | 0 | 0% |
| `check_merge_readiness` | 109 | 0 | 0 | 0% |
| `list` | 106 | 0 | 0 | 0% |
| `get_issue_comments` | 95 | 0 | 0 | 0% |
| `create_pr` | 89 | 3 | 0 | 3.4% |
| `glob` | 89 | 0 | 0 | 0% |
| `get_pr_reviews` | 81 | 0 | 0 | 0% |
| `get_pr_diff` | 78 | 0 | 0 | 0% |
| `get_branch` | 74 | 0 | 0 | 0% |
| `merge_pr` | 62 | 0 | 0 | 0% |
| `list_pr_review_comments` | 60 | 0 | 0 | 0% |
| `create_sub_issue` | 55 | 1 | 0 | 1.8% |
| `request_close_issue` | 40 | 1 | 0 | 2.5% |
| `launch_sub_agent` | 39 | 0 | 0 | 0% |
| `publish_draft` | 30 | 0 | 0 | 0% |
| `update_pr` | 26 | 3 | 0 | 11.5% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `search_issues` | 17 | 0 | 0 | 0% |
| `create_root_issue` | 11 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `delegate` | 8 | 0 | 0 | 0% |
| `list_issues` | 6 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `merge_base_into_branch` | 3 | 0 | 0 | 0% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `render` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,489 | 67.3% |
| `edit` | 797 | 21.5% |
| `search` | 198 | 5.3% |
| `open` | 131 | 3.5% |
| `verify` | 86 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 99 | 83.2% |
| `web-search` | 8 | 6.7% |
| `pipeline-setup` | 3 | 2.5% |
| `vector-design` | 3 | 2.5% |
| `invariant-shape` | 2 | 1.7% |
| `visual-design` | 2 | 1.7% |
| `environment` | 1 | 0.8% |
| `secrets-in-a-check` | 1 | 0.8% |

## Last year

188 sessions.

**Ran to an end without a report:** 41 of 178 sessions whose last run the core recorded as `completed` — 23%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**285,133,760 tokens** over 199 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.5% of that prompt was served from cache**, over the 198 of 199 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 819,778 | 3,558,343 | 9,504,367 | 11,126,683 | 285,133,760 |
| messages per session | 129 | 207 | 388 | 473 | 24,197 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 65 | 34.6% |
| `reviewer` | 63 | 33.5% |
| `atomaton` | 54 | 28.7% |
| `designer` | 6 | 3.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,701 | 144 | 76 | 3.9% |
| `read` | 1,755 | 24 | 0 | 1.4% |
| `grep` | 559 | 4 | 2 | 0.7% |
| `edit` | 447 | 6 | 0 | 1.3% |
| `fetch` | 427 | 62 | 0 | 14.5% |
| `write` | 407 | 7 | 0 | 1.7% |
| `get_check_runs` | 145 | 3 | 0 | 2.1% |
| `get_pr` | 134 | 0 | 0 | 0% |
| `commit_and_push` | 126 | 9 | 0 | 7.1% |
| `load_skill` | 119 | 0 | 0 | 0% |
| `get_issue` | 111 | 0 | 0 | 0% |
| `check_merge_readiness` | 109 | 0 | 0 | 0% |
| `list` | 106 | 0 | 0 | 0% |
| `get_issue_comments` | 95 | 0 | 0 | 0% |
| `create_pr` | 89 | 3 | 0 | 3.4% |
| `glob` | 89 | 0 | 0 | 0% |
| `get_pr_reviews` | 81 | 0 | 0 | 0% |
| `get_pr_diff` | 78 | 0 | 0 | 0% |
| `get_branch` | 74 | 0 | 0 | 0% |
| `merge_pr` | 62 | 0 | 0 | 0% |
| `list_pr_review_comments` | 60 | 0 | 0 | 0% |
| `create_sub_issue` | 55 | 1 | 0 | 1.8% |
| `request_close_issue` | 40 | 1 | 0 | 2.5% |
| `launch_sub_agent` | 39 | 0 | 0 | 0% |
| `publish_draft` | 30 | 0 | 0 | 0% |
| `update_pr` | 26 | 3 | 0 | 11.5% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `search_issues` | 17 | 0 | 0 | 0% |
| `create_root_issue` | 11 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `delegate` | 8 | 0 | 0 | 0% |
| `list_issues` | 6 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `merge_base_into_branch` | 3 | 0 | 0 | 0% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `render` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,489 | 67.3% |
| `edit` | 797 | 21.5% |
| `search` | 198 | 5.3% |
| `open` | 131 | 3.5% |
| `verify` | 86 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 99 | 83.2% |
| `web-search` | 8 | 6.7% |
| `pipeline-setup` | 3 | 2.5% |
| `vector-design` | 3 | 2.5% |
| `invariant-shape` | 2 | 1.7% |
| `visual-design` | 2 | 1.7% |
| `environment` | 1 | 0.8% |
| `secrets-in-a-check` | 1 | 0.8% |

## All time

196 sessions.

**Ran to an end without a report:** 41 of 178 sessions whose last run the core recorded as `completed` — 23%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 8 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**285,133,760 tokens** over 199 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.5% of that prompt was served from cache**, over the 198 of 199 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 819,778 | 3,558,343 | 9,504,367 | 11,126,683 | 285,133,760 |
| messages per session | 129 | 207 | 388 | 473 | 24,220 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 72 | 36.7% |
| `reviewer` | 63 | 32.1% |
| `atomaton` | 54 | 27.6% |
| `designer` | 7 | 3.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,701 | 144 | 76 | 3.9% |
| `read` | 1,755 | 24 | 0 | 1.4% |
| `grep` | 559 | 4 | 2 | 0.7% |
| `edit` | 447 | 6 | 0 | 1.3% |
| `fetch` | 427 | 62 | 0 | 14.5% |
| `write` | 407 | 7 | 0 | 1.7% |
| `get_check_runs` | 145 | 3 | 0 | 2.1% |
| `get_pr` | 134 | 0 | 0 | 0% |
| `commit_and_push` | 126 | 9 | 0 | 7.1% |
| `load_skill` | 119 | 0 | 0 | 0% |
| `get_issue` | 111 | 0 | 0 | 0% |
| `check_merge_readiness` | 109 | 0 | 0 | 0% |
| `list` | 106 | 0 | 0 | 0% |
| `get_issue_comments` | 95 | 0 | 0 | 0% |
| `create_pr` | 89 | 3 | 0 | 3.4% |
| `glob` | 89 | 0 | 0 | 0% |
| `get_pr_reviews` | 81 | 0 | 0 | 0% |
| `get_pr_diff` | 78 | 0 | 0 | 0% |
| `get_branch` | 74 | 0 | 0 | 0% |
| `merge_pr` | 62 | 0 | 0 | 0% |
| `list_pr_review_comments` | 60 | 0 | 0 | 0% |
| `create_sub_issue` | 55 | 1 | 0 | 1.8% |
| `request_close_issue` | 40 | 1 | 0 | 2.5% |
| `launch_sub_agent` | 39 | 0 | 0 | 0% |
| `publish_draft` | 30 | 0 | 0 | 0% |
| `update_pr` | 26 | 3 | 0 | 11.5% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `search_issues` | 17 | 0 | 0 | 0% |
| `create_root_issue` | 11 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `delegate` | 8 | 0 | 0 | 0% |
| `list_issues` | 6 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `merge_base_into_branch` | 3 | 0 | 0 | 0% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `render` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,489 | 67.3% |
| `edit` | 797 | 21.5% |
| `search` | 198 | 5.3% |
| `open` | 131 | 3.5% |
| `verify` | 86 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 99 | 83.2% |
| `web-search` | 8 | 6.7% |
| `pipeline-setup` | 3 | 2.5% |
| `vector-design` | 3 | 2.5% |
| `invariant-shape` | 2 | 1.7% |
| `visual-design` | 2 | 1.7% |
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
