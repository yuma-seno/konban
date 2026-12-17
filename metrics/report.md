# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-17.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 791 | 0.3% | 77 | 1,734 | 6 | 13.0 |
| Last 30 days | 2,320 | 2.7% | 71 | 2,070 | 4 | 17.4 |
| Last year | 2,320 | 2.7% | 71 | 2,070 | 4 | 17.4 |
| All time | 2,320 | 2.7% | 71 | 2,070 | 4 | 17.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,257 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

174 sessions.

**Ran to an end without a report:** 50 of 174 sessions whose last run the core recorded as `completed` — 28.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**301,952,145 tokens** over 194 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.7% of that prompt was served from cache**, over the 193 of 194 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 776,645 | 4,081,485 | 10,526,878 | 11,126,683 | 301,952,145 |
| messages per session | 116 | 228 | 535 | 620 | 21,993 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 64 | 36.8% |
| `engineer` | 55 | 31.6% |
| `atomaton` | 43 | 24.7% |
| `designer` | 9 | 5.2% |
| `architect` | 3 | 1.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,449 | 126 | 79 | 3.7% |
| `read` | 1,748 | 24 | 0 | 1.4% |
| `grep` | 640 | 13 | 0 | 2% |
| `edit` | 491 | 10 | 0 | 2% |
| `fetch` | 250 | 31 | 0 | 12.4% |
| `write` | 158 | 1 | 0 | 0.6% |
| `get_check_runs` | 135 | 5 | 0 | 3.7% |
| `commit_and_push` | 129 | 7 | 0 | 5.4% |
| `check_merge_readiness` | 124 | 0 | 0 | 0% |
| `list` | 109 | 5 | 0 | 4.6% |
| `get_pr` | 95 | 0 | 0 | 0% |
| `create_pr` | 91 | 13 | 0 | 14.3% |
| `glob` | 85 | 1 | 0 | 1.2% |
| `load_skill` | 75 | 0 | 0 | 0% |
| `get_issue` | 73 | 0 | 0 | 0% |
| `get_issue_comments` | 63 | 0 | 0 | 0% |
| `get_pr_diff` | 61 | 0 | 0 | 0% |
| `get_branch` | 55 | 0 | 0 | 0% |
| `request_close_issue` | 55 | 1 | 0 | 1.8% |
| `merge_pr` | 51 | 0 | 0 | 0% |
| `update_pr` | 45 | 4 | 0 | 8.9% |
| `get_pr_reviews` | 44 | 0 | 0 | 0% |
| `publish_draft` | 38 | 0 | 0 | 0% |
| `create_sub_issue` | 37 | 1 | 0 | 2.7% |
| `launch_sub_agent` | 25 | 0 | 0 | 0% |
| `search_issues` | 21 | 0 | 0 | 0% |
| `list_pr_review_comments` | 19 | 0 | 0 | 0% |
| `list_prs` | 15 | 0 | 0 | 0% |
| `delegate_readonly` | 13 | 0 | 0 | 0% |
| `sync_branch` | 12 | 5 | 0 | 41.7% |
| `merge_base_into_branch` | 10 | 1 | 0 | 10% |
| `search_remote_code` | 6 | 3 | 0 | 50% |
| `delegate_readonly_large` | 5 | 0 | 0 | 0% |
| `list_issues` | 5 | 0 | 0 | 0% |
| `delegate` | 4 | 0 | 0 | 0% |
| `delegate_large` | 4 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `create_root_issue` | 3 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,100 | 60.9% |
| `search` | 570 | 16.5% |
| `edit` | 463 | 13.4% |
| `open` | 215 | 6.2% |
| `verify` | 101 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 63 | 84% |
| `vector-design` | 3 | 4% |
| `invariant-shape` | 2 | 2.7% |
| `visual-design` | 2 | 2.7% |
| `web-search` | 2 | 2.7% |
| `environment` | 1 | 1.3% |
| `gh-actions-surface` | 1 | 1.3% |
| `pipeline-setup` | 1 | 1.3% |

## Last 30 days

295 sessions.

**Ran to an end without a report:** 74 of 286 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**455,100,871 tokens** over 321 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 320 of 321 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 772,080 | 3,484,670 | 9,636,881 | 11,126,683 | 455,100,871 |
| messages per session | 114 | 220 | 473 | 620 | 35,938 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 106 | 35.9% |
| `engineer` | 102 | 34.6% |
| `atomaton` | 72 | 24.4% |
| `designer` | 12 | 4.1% |
| `architect` | 3 | 1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,160 | 237 | 136 | 3.8% |
| `read` | 2,992 | 41 | 0 | 1.4% |
| `grep` | 1,026 | 15 | 2 | 1.5% |
| `edit` | 777 | 12 | 0 | 1.5% |
| `fetch` | 549 | 72 | 0 | 13.1% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 232 | 7 | 0 | 3% |
| `commit_and_push` | 210 | 14 | 0 | 6.7% |
| `get_pr` | 200 | 0 | 0 | 0% |
| `check_merge_readiness` | 198 | 0 | 0 | 0% |
| `list` | 191 | 5 | 0 | 2.6% |
| `get_issue` | 169 | 0 | 0 | 0% |
| `load_skill` | 162 | 0 | 0 | 0% |
| `glob` | 156 | 1 | 0 | 0.6% |
| `create_pr` | 153 | 14 | 0 | 9.2% |
| `get_issue_comments` | 138 | 0 | 0 | 0% |
| `get_pr_diff` | 123 | 0 | 0 | 0% |
| `get_branch` | 113 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 101 | 0 | 0 | 0% |
| `request_close_issue` | 88 | 1 | 0 | 1.1% |
| `create_sub_issue` | 85 | 2 | 0 | 2.4% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `launch_sub_agent` | 61 | 0 | 0 | 0% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 34 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 20 | 0 | 0 | 0% |
| `sync_branch` | 15 | 7 | 0 | 46.7% |
| `search_remote_code` | 14 | 6 | 0 | 42.9% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `delegate` | 11 | 0 | 0 | 0% |
| `delegate_readonly_large` | 9 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,958 | 64.3% |
| `edit` | 1,084 | 17.6% |
| `search` | 679 | 11% |
| `open` | 291 | 4.7% |
| `verify` | 148 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 137 | 84.6% |
| `web-search` | 8 | 4.9% |
| `vector-design` | 6 | 3.7% |
| `pipeline-setup` | 3 | 1.9% |
| `environment` | 2 | 1.2% |
| `invariant-shape` | 2 | 1.2% |
| `visual-design` | 2 | 1.2% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## Last year

295 sessions.

**Ran to an end without a report:** 74 of 286 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**455,100,871 tokens** over 321 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 320 of 321 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 772,080 | 3,484,670 | 9,636,881 | 11,126,683 | 455,100,871 |
| messages per session | 114 | 220 | 473 | 620 | 35,938 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 106 | 35.9% |
| `engineer` | 102 | 34.6% |
| `atomaton` | 72 | 24.4% |
| `designer` | 12 | 4.1% |
| `architect` | 3 | 1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,160 | 237 | 136 | 3.8% |
| `read` | 2,992 | 41 | 0 | 1.4% |
| `grep` | 1,026 | 15 | 2 | 1.5% |
| `edit` | 777 | 12 | 0 | 1.5% |
| `fetch` | 549 | 72 | 0 | 13.1% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 232 | 7 | 0 | 3% |
| `commit_and_push` | 210 | 14 | 0 | 6.7% |
| `get_pr` | 200 | 0 | 0 | 0% |
| `check_merge_readiness` | 198 | 0 | 0 | 0% |
| `list` | 191 | 5 | 0 | 2.6% |
| `get_issue` | 169 | 0 | 0 | 0% |
| `load_skill` | 162 | 0 | 0 | 0% |
| `glob` | 156 | 1 | 0 | 0.6% |
| `create_pr` | 153 | 14 | 0 | 9.2% |
| `get_issue_comments` | 138 | 0 | 0 | 0% |
| `get_pr_diff` | 123 | 0 | 0 | 0% |
| `get_branch` | 113 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 101 | 0 | 0 | 0% |
| `request_close_issue` | 88 | 1 | 0 | 1.1% |
| `create_sub_issue` | 85 | 2 | 0 | 2.4% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `launch_sub_agent` | 61 | 0 | 0 | 0% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 34 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 20 | 0 | 0 | 0% |
| `sync_branch` | 15 | 7 | 0 | 46.7% |
| `search_remote_code` | 14 | 6 | 0 | 42.9% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `delegate` | 11 | 0 | 0 | 0% |
| `delegate_readonly_large` | 9 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,958 | 64.3% |
| `edit` | 1,084 | 17.6% |
| `search` | 679 | 11% |
| `open` | 291 | 4.7% |
| `verify` | 148 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 137 | 84.6% |
| `web-search` | 8 | 4.9% |
| `vector-design` | 6 | 3.7% |
| `pipeline-setup` | 3 | 1.9% |
| `environment` | 2 | 1.2% |
| `invariant-shape` | 2 | 1.2% |
| `visual-design` | 2 | 1.2% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## All time

307 sessions.

**Ran to an end without a report:** 74 of 286 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 12 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**455,100,871 tokens** over 321 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 320 of 321 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 772,080 | 3,484,670 | 9,636,881 | 11,126,683 | 455,100,871 |
| messages per session | 112 | 219 | 388 | 620 | 35,999 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 113 | 36.8% |
| `reviewer` | 106 | 34.5% |
| `atomaton` | 72 | 23.5% |
| `designer` | 13 | 4.2% |
| `architect` | 3 | 1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,160 | 237 | 136 | 3.8% |
| `read` | 2,992 | 41 | 0 | 1.4% |
| `grep` | 1,026 | 15 | 2 | 1.5% |
| `edit` | 777 | 12 | 0 | 1.5% |
| `fetch` | 549 | 72 | 0 | 13.1% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 232 | 7 | 0 | 3% |
| `commit_and_push` | 210 | 14 | 0 | 6.7% |
| `get_pr` | 200 | 0 | 0 | 0% |
| `check_merge_readiness` | 198 | 0 | 0 | 0% |
| `list` | 191 | 5 | 0 | 2.6% |
| `get_issue` | 169 | 0 | 0 | 0% |
| `load_skill` | 162 | 0 | 0 | 0% |
| `glob` | 156 | 1 | 0 | 0.6% |
| `create_pr` | 153 | 14 | 0 | 9.2% |
| `get_issue_comments` | 138 | 0 | 0 | 0% |
| `get_pr_diff` | 123 | 0 | 0 | 0% |
| `get_branch` | 113 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 101 | 0 | 0 | 0% |
| `request_close_issue` | 88 | 1 | 0 | 1.1% |
| `create_sub_issue` | 85 | 2 | 0 | 2.4% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `launch_sub_agent` | 61 | 0 | 0 | 0% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 34 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 20 | 0 | 0 | 0% |
| `sync_branch` | 15 | 7 | 0 | 46.7% |
| `search_remote_code` | 14 | 6 | 0 | 42.9% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `delegate` | 11 | 0 | 0 | 0% |
| `delegate_readonly_large` | 9 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,958 | 64.3% |
| `edit` | 1,084 | 17.6% |
| `search` | 679 | 11% |
| `open` | 291 | 4.7% |
| `verify` | 148 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 137 | 84.6% |
| `web-search` | 8 | 4.9% |
| `vector-design` | 6 | 3.7% |
| `pipeline-setup` | 3 | 1.9% |
| `environment` | 2 | 1.2% |
| `invariant-shape` | 2 | 1.2% |
| `visual-design` | 2 | 1.2% |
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
- `diagram`
- `explainer-video`
- `on-demand-audit`
- `reference-repos`
- `screenshot`
