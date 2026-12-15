# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-15.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,427 | 1.5% | 71 | 1,848 | 4 | 16.8 |
| Last 30 days | 2,238 | 2.8% | 72 | 2,070 | 4 | 18.0 |
| Last year | 2,238 | 2.8% | 72 | 2,070 | 4 | 18.0 |
| All time | 2,238 | 2.8% | 72 | 2,070 | 4 | 18.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,175 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

165 sessions.

**Ran to an end without a report:** 51 of 165 sessions whose last run the core recorded as `completed` — 30.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**326,972,625 tokens** over 211 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.3% of that prompt was served from cache**, over the 210 of 211 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 820,232 | 3,739,363 | 10,453,945 | 11,126,683 | 326,972,625 |
| messages per session | 145 | 236 | 473 | 526 | 23,938 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 57 | 34.5% |
| `engineer` | 50 | 30.3% |
| `atomaton` | 49 | 29.7% |
| `designer` | 8 | 4.8% |
| `architect` | 1 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,464 | 126 | 88 | 3.6% |
| `read` | 1,877 | 27 | 0 | 1.4% |
| `grep` | 672 | 12 | 0 | 1.8% |
| `edit` | 577 | 12 | 0 | 2.1% |
| `fetch` | 412 | 59 | 0 | 14.3% |
| `write` | 194 | 4 | 0 | 2.1% |
| `get_check_runs` | 141 | 5 | 0 | 3.5% |
| `commit_and_push` | 138 | 10 | 0 | 7.2% |
| `check_merge_readiness` | 129 | 0 | 0 | 0% |
| `get_pr` | 121 | 0 | 0 | 0% |
| `list` | 105 | 3 | 0 | 2.9% |
| `get_issue` | 93 | 0 | 0 | 0% |
| `glob` | 93 | 1 | 0 | 1.1% |
| `create_pr` | 91 | 4 | 0 | 4.4% |
| `load_skill` | 91 | 0 | 0 | 0% |
| `get_issue_comments` | 81 | 0 | 0 | 0% |
| `get_pr_diff` | 66 | 0 | 0 | 0% |
| `get_branch` | 65 | 0 | 0 | 0% |
| `get_pr_reviews` | 65 | 0 | 0 | 0% |
| `merge_pr` | 53 | 0 | 0 | 0% |
| `create_sub_issue` | 51 | 1 | 0 | 2% |
| `update_pr` | 50 | 4 | 0 | 8% |
| `request_close_issue` | 42 | 1 | 0 | 2.4% |
| `publish_draft` | 41 | 0 | 0 | 0% |
| `launch_sub_agent` | 39 | 0 | 0 | 0% |
| `list_pr_review_comments` | 36 | 0 | 0 | 0% |
| `search_issues` | 26 | 0 | 0 | 0% |
| `list_prs` | 16 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `search_remote_code` | 11 | 5 | 0 | 45.5% |
| `sync_branch` | 9 | 5 | 0 | 55.6% |
| `delegate` | 8 | 0 | 0 | 0% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `create_root_issue` | 6 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `delegate_readonly_large` | 3 | 0 | 0 | 0% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,401 | 69.3% |
| `edit` | 429 | 12.4% |
| `search` | 353 | 10.2% |
| `open` | 180 | 5.2% |
| `verify` | 101 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 72 | 79.1% |
| `web-search` | 7 | 7.7% |
| `vector-design` | 3 | 3.3% |
| `environment` | 2 | 2.2% |
| `invariant-shape` | 2 | 2.2% |
| `visual-design` | 2 | 2.2% |
| `gh-actions-surface` | 1 | 1.1% |
| `pipeline-setup` | 1 | 1.1% |
| `secrets-in-a-check` | 1 | 1.1% |

## Last 30 days

254 sessions.

**Ran to an end without a report:** 67 of 245 sessions whose last run the core recorded as `completed` — 27.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**442,590,860 tokens** over 289 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.9% of that prompt was served from cache**, over the 288 of 289 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 848,740 | 3,707,772 | 10,453,945 | 11,126,683 | 442,590,860 |
| messages per session | 129 | 221 | 388 | 526 | 33,376 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 88 | 34.6% |
| `reviewer` | 88 | 34.6% |
| `atomaton` | 66 | 26% |
| `designer` | 11 | 4.3% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,498 | 211 | 119 | 3.8% |
| `read` | 2,874 | 41 | 0 | 1.4% |
| `grep` | 958 | 13 | 2 | 1.4% |
| `edit` | 765 | 12 | 0 | 1.6% |
| `fetch` | 536 | 72 | 0 | 13.4% |
| `write` | 488 | 7 | 0 | 1.4% |
| `get_check_runs` | 214 | 7 | 0 | 3.3% |
| `commit_and_push` | 190 | 14 | 0 | 7.4% |
| `get_pr` | 188 | 0 | 0 | 0% |
| `check_merge_readiness` | 176 | 0 | 0 | 0% |
| `list` | 171 | 3 | 0 | 1.8% |
| `get_issue` | 159 | 0 | 0 | 0% |
| `load_skill` | 155 | 0 | 0 | 0% |
| `glob` | 144 | 1 | 0 | 0.7% |
| `get_issue_comments` | 131 | 0 | 0 | 0% |
| `create_pr` | 123 | 5 | 0 | 4.1% |
| `get_pr_diff` | 119 | 0 | 0 | 0% |
| `get_branch` | 108 | 0 | 0 | 0% |
| `get_pr_reviews` | 106 | 0 | 0 | 0% |
| `merge_pr` | 86 | 0 | 0 | 0% |
| `create_sub_issue` | 71 | 2 | 0 | 2.8% |
| `list_pr_review_comments` | 69 | 0 | 0 | 0% |
| `request_close_issue` | 68 | 1 | 0 | 1.5% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
| `launch_sub_agent` | 52 | 0 | 0 | 0% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 33 | 0 | 0 | 0% |
| `list_prs` | 30 | 0 | 0 | 0% |
| `delegate_readonly` | 15 | 0 | 0 | 0% |
| `search_remote_code` | 14 | 6 | 0 | 42.9% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `delegate` | 10 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,765 | 68.5% |
| `edit` | 999 | 18.2% |
| `search` | 386 | 7% |
| `open` | 213 | 3.9% |
| `verify` | 135 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 130 | 83.9% |
| `web-search` | 8 | 5.2% |
| `vector-design` | 6 | 3.9% |
| `pipeline-setup` | 3 | 1.9% |
| `environment` | 2 | 1.3% |
| `invariant-shape` | 2 | 1.3% |
| `visual-design` | 2 | 1.3% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## Last year

254 sessions.

**Ran to an end without a report:** 67 of 245 sessions whose last run the core recorded as `completed` — 27.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**442,590,860 tokens** over 289 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.9% of that prompt was served from cache**, over the 288 of 289 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 848,740 | 3,707,772 | 10,453,945 | 11,126,683 | 442,590,860 |
| messages per session | 129 | 221 | 388 | 526 | 33,376 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 88 | 34.6% |
| `reviewer` | 88 | 34.6% |
| `atomaton` | 66 | 26% |
| `designer` | 11 | 4.3% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,498 | 211 | 119 | 3.8% |
| `read` | 2,874 | 41 | 0 | 1.4% |
| `grep` | 958 | 13 | 2 | 1.4% |
| `edit` | 765 | 12 | 0 | 1.6% |
| `fetch` | 536 | 72 | 0 | 13.4% |
| `write` | 488 | 7 | 0 | 1.4% |
| `get_check_runs` | 214 | 7 | 0 | 3.3% |
| `commit_and_push` | 190 | 14 | 0 | 7.4% |
| `get_pr` | 188 | 0 | 0 | 0% |
| `check_merge_readiness` | 176 | 0 | 0 | 0% |
| `list` | 171 | 3 | 0 | 1.8% |
| `get_issue` | 159 | 0 | 0 | 0% |
| `load_skill` | 155 | 0 | 0 | 0% |
| `glob` | 144 | 1 | 0 | 0.7% |
| `get_issue_comments` | 131 | 0 | 0 | 0% |
| `create_pr` | 123 | 5 | 0 | 4.1% |
| `get_pr_diff` | 119 | 0 | 0 | 0% |
| `get_branch` | 108 | 0 | 0 | 0% |
| `get_pr_reviews` | 106 | 0 | 0 | 0% |
| `merge_pr` | 86 | 0 | 0 | 0% |
| `create_sub_issue` | 71 | 2 | 0 | 2.8% |
| `list_pr_review_comments` | 69 | 0 | 0 | 0% |
| `request_close_issue` | 68 | 1 | 0 | 1.5% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
| `launch_sub_agent` | 52 | 0 | 0 | 0% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 33 | 0 | 0 | 0% |
| `list_prs` | 30 | 0 | 0 | 0% |
| `delegate_readonly` | 15 | 0 | 0 | 0% |
| `search_remote_code` | 14 | 6 | 0 | 42.9% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `delegate` | 10 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,765 | 68.5% |
| `edit` | 999 | 18.2% |
| `search` | 386 | 7% |
| `open` | 213 | 3.9% |
| `verify` | 135 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 130 | 83.9% |
| `web-search` | 8 | 5.2% |
| `vector-design` | 6 | 3.9% |
| `pipeline-setup` | 3 | 1.9% |
| `environment` | 2 | 1.3% |
| `invariant-shape` | 2 | 1.3% |
| `visual-design` | 2 | 1.3% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## All time

266 sessions.

**Ran to an end without a report:** 67 of 245 sessions whose last run the core recorded as `completed` — 27.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 12 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**442,590,860 tokens** over 289 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.9% of that prompt was served from cache**, over the 288 of 289 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 848,740 | 3,707,772 | 10,453,945 | 11,126,683 | 442,590,860 |
| messages per session | 124 | 221 | 388 | 526 | 33,437 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 99 | 37.2% |
| `reviewer` | 88 | 33.1% |
| `atomaton` | 66 | 24.8% |
| `designer` | 12 | 4.5% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,498 | 211 | 119 | 3.8% |
| `read` | 2,874 | 41 | 0 | 1.4% |
| `grep` | 958 | 13 | 2 | 1.4% |
| `edit` | 765 | 12 | 0 | 1.6% |
| `fetch` | 536 | 72 | 0 | 13.4% |
| `write` | 488 | 7 | 0 | 1.4% |
| `get_check_runs` | 214 | 7 | 0 | 3.3% |
| `commit_and_push` | 190 | 14 | 0 | 7.4% |
| `get_pr` | 188 | 0 | 0 | 0% |
| `check_merge_readiness` | 176 | 0 | 0 | 0% |
| `list` | 171 | 3 | 0 | 1.8% |
| `get_issue` | 159 | 0 | 0 | 0% |
| `load_skill` | 155 | 0 | 0 | 0% |
| `glob` | 144 | 1 | 0 | 0.7% |
| `get_issue_comments` | 131 | 0 | 0 | 0% |
| `create_pr` | 123 | 5 | 0 | 4.1% |
| `get_pr_diff` | 119 | 0 | 0 | 0% |
| `get_branch` | 108 | 0 | 0 | 0% |
| `get_pr_reviews` | 106 | 0 | 0 | 0% |
| `merge_pr` | 86 | 0 | 0 | 0% |
| `create_sub_issue` | 71 | 2 | 0 | 2.8% |
| `list_pr_review_comments` | 69 | 0 | 0 | 0% |
| `request_close_issue` | 68 | 1 | 0 | 1.5% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
| `launch_sub_agent` | 52 | 0 | 0 | 0% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 33 | 0 | 0 | 0% |
| `list_prs` | 30 | 0 | 0 | 0% |
| `delegate_readonly` | 15 | 0 | 0 | 0% |
| `search_remote_code` | 14 | 6 | 0 | 42.9% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `delegate` | 10 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,765 | 68.5% |
| `edit` | 999 | 18.2% |
| `search` | 386 | 7% |
| `open` | 213 | 3.9% |
| `verify` | 135 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 130 | 83.9% |
| `web-search` | 8 | 5.2% |
| `vector-design` | 6 | 3.9% |
| `pipeline-setup` | 3 | 1.9% |
| `environment` | 2 | 1.3% |
| `invariant-shape` | 2 | 1.3% |
| `visual-design` | 2 | 1.3% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

Nothing reported a problem alongside an answer.

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `on-demand-audit`
- `reference-repos`
