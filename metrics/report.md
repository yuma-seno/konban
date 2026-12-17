# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-17.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 820 | 0.2% | 75 | 1,734 | 5 | 13.0 |
| Last 30 days | 2,313 | 2.7% | 71 | 2,070 | 4 | 17.5 |
| Last year | 2,313 | 2.7% | 71 | 2,070 | 4 | 17.5 |
| All time | 2,313 | 2.7% | 71 | 2,070 | 4 | 17.5 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,250 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

169 sessions.

**Ran to an end without a report:** 47 of 169 sessions whose last run the core recorded as `completed` — 27.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**301,690,921 tokens** over 193 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.7% of that prompt was served from cache**, over the 192 of 193 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 776,645 | 4,081,485 | 10,526,878 | 11,126,683 | 301,690,921 |
| messages per session | 121 | 236 | 535 | 620 | 21,859 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 63 | 37.3% |
| `engineer` | 53 | 31.4% |
| `atomaton` | 42 | 24.9% |
| `designer` | 9 | 5.3% |
| `architect` | 2 | 1.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,438 | 124 | 78 | 3.6% |
| `read` | 1,739 | 24 | 0 | 1.4% |
| `grep` | 637 | 13 | 0 | 2% |
| `edit` | 491 | 10 | 0 | 2% |
| `fetch` | 250 | 31 | 0 | 12.4% |
| `write` | 158 | 1 | 0 | 0.6% |
| `get_check_runs` | 135 | 5 | 0 | 3.7% |
| `commit_and_push` | 127 | 7 | 0 | 5.5% |
| `check_merge_readiness` | 123 | 0 | 0 | 0% |
| `get_pr` | 95 | 0 | 0 | 0% |
| `list` | 95 | 5 | 0 | 5.3% |
| `create_pr` | 88 | 12 | 0 | 13.6% |
| `glob` | 84 | 1 | 0 | 1.2% |
| `load_skill` | 74 | 0 | 0 | 0% |
| `get_issue` | 73 | 0 | 0 | 0% |
| `get_issue_comments` | 63 | 0 | 0 | 0% |
| `get_pr_diff` | 61 | 0 | 0 | 0% |
| `get_branch` | 55 | 0 | 0 | 0% |
| `request_close_issue` | 54 | 1 | 0 | 1.9% |
| `merge_pr` | 50 | 0 | 0 | 0% |
| `update_pr` | 45 | 4 | 0 | 8.9% |
| `get_pr_reviews` | 44 | 0 | 0 | 0% |
| `publish_draft` | 38 | 0 | 0 | 0% |
| `create_sub_issue` | 35 | 1 | 0 | 2.9% |
| `launch_sub_agent` | 23 | 0 | 0 | 0% |
| `search_issues` | 21 | 0 | 0 | 0% |
| `list_pr_review_comments` | 19 | 0 | 0 | 0% |
| `list_prs` | 15 | 0 | 0 | 0% |
| `delegate_readonly` | 13 | 0 | 0 | 0% |
| `sync_branch` | 12 | 5 | 0 | 41.7% |
| `merge_base_into_branch` | 10 | 1 | 0 | 10% |
| `search_remote_code` | 6 | 3 | 0 | 50% |
| `list_issues` | 5 | 0 | 0 | 0% |
| `delegate` | 4 | 0 | 0 | 0% |
| `delegate_large` | 4 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `create_root_issue` | 3 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,096 | 61% |
| `search` | 569 | 16.6% |
| `edit` | 459 | 13.4% |
| `open` | 214 | 6.2% |
| `verify` | 100 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 62 | 83.8% |
| `vector-design` | 3 | 4.1% |
| `invariant-shape` | 2 | 2.7% |
| `visual-design` | 2 | 2.7% |
| `web-search` | 2 | 2.7% |
| `environment` | 1 | 1.4% |
| `gh-actions-surface` | 1 | 1.4% |
| `pipeline-setup` | 1 | 1.4% |

## Last 30 days

290 sessions.

**Ran to an end without a report:** 71 of 281 sessions whose last run the core recorded as `completed` — 25.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**454,647,877 tokens** over 319 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 318 of 319 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 772,654 | 3,537,072 | 9,636,881 | 11,126,683 | 454,647,877 |
| messages per session | 116 | 221 | 473 | 620 | 35,804 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 105 | 36.2% |
| `engineer` | 100 | 34.5% |
| `atomaton` | 71 | 24.5% |
| `designer` | 12 | 4.1% |
| `architect` | 2 | 0.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,149 | 235 | 135 | 3.8% |
| `read` | 2,983 | 41 | 0 | 1.4% |
| `grep` | 1,023 | 15 | 2 | 1.5% |
| `edit` | 777 | 12 | 0 | 1.5% |
| `fetch` | 549 | 72 | 0 | 13.1% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 232 | 7 | 0 | 3% |
| `commit_and_push` | 208 | 14 | 0 | 6.7% |
| `get_pr` | 200 | 0 | 0 | 0% |
| `check_merge_readiness` | 197 | 0 | 0 | 0% |
| `list` | 177 | 5 | 0 | 2.8% |
| `get_issue` | 169 | 0 | 0 | 0% |
| `load_skill` | 161 | 0 | 0 | 0% |
| `glob` | 155 | 1 | 0 | 0.6% |
| `create_pr` | 150 | 13 | 0 | 8.7% |
| `get_issue_comments` | 138 | 0 | 0 | 0% |
| `get_pr_diff` | 123 | 0 | 0 | 0% |
| `get_branch` | 113 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 100 | 0 | 0 | 0% |
| `request_close_issue` | 87 | 1 | 0 | 1.1% |
| `create_sub_issue` | 83 | 2 | 0 | 2.4% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `launch_sub_agent` | 59 | 0 | 0 | 0% |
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
| `list_issues` | 9 | 0 | 0 | 0% |
| `delegate_readonly_large` | 8 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,954 | 64.3% |
| `edit` | 1,080 | 17.6% |
| `search` | 678 | 11% |
| `open` | 290 | 4.7% |
| `verify` | 147 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 136 | 84.5% |
| `web-search` | 8 | 5% |
| `vector-design` | 6 | 3.7% |
| `pipeline-setup` | 3 | 1.9% |
| `environment` | 2 | 1.2% |
| `invariant-shape` | 2 | 1.2% |
| `visual-design` | 2 | 1.2% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## Last year

290 sessions.

**Ran to an end without a report:** 71 of 281 sessions whose last run the core recorded as `completed` — 25.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**454,647,877 tokens** over 319 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 318 of 319 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 772,654 | 3,537,072 | 9,636,881 | 11,126,683 | 454,647,877 |
| messages per session | 116 | 221 | 473 | 620 | 35,804 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 105 | 36.2% |
| `engineer` | 100 | 34.5% |
| `atomaton` | 71 | 24.5% |
| `designer` | 12 | 4.1% |
| `architect` | 2 | 0.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,149 | 235 | 135 | 3.8% |
| `read` | 2,983 | 41 | 0 | 1.4% |
| `grep` | 1,023 | 15 | 2 | 1.5% |
| `edit` | 777 | 12 | 0 | 1.5% |
| `fetch` | 549 | 72 | 0 | 13.1% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 232 | 7 | 0 | 3% |
| `commit_and_push` | 208 | 14 | 0 | 6.7% |
| `get_pr` | 200 | 0 | 0 | 0% |
| `check_merge_readiness` | 197 | 0 | 0 | 0% |
| `list` | 177 | 5 | 0 | 2.8% |
| `get_issue` | 169 | 0 | 0 | 0% |
| `load_skill` | 161 | 0 | 0 | 0% |
| `glob` | 155 | 1 | 0 | 0.6% |
| `create_pr` | 150 | 13 | 0 | 8.7% |
| `get_issue_comments` | 138 | 0 | 0 | 0% |
| `get_pr_diff` | 123 | 0 | 0 | 0% |
| `get_branch` | 113 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 100 | 0 | 0 | 0% |
| `request_close_issue` | 87 | 1 | 0 | 1.1% |
| `create_sub_issue` | 83 | 2 | 0 | 2.4% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `launch_sub_agent` | 59 | 0 | 0 | 0% |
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
| `list_issues` | 9 | 0 | 0 | 0% |
| `delegate_readonly_large` | 8 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,954 | 64.3% |
| `edit` | 1,080 | 17.6% |
| `search` | 678 | 11% |
| `open` | 290 | 4.7% |
| `verify` | 147 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 136 | 84.5% |
| `web-search` | 8 | 5% |
| `vector-design` | 6 | 3.7% |
| `pipeline-setup` | 3 | 1.9% |
| `environment` | 2 | 1.2% |
| `invariant-shape` | 2 | 1.2% |
| `visual-design` | 2 | 1.2% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## All time

302 sessions.

**Ran to an end without a report:** 71 of 281 sessions whose last run the core recorded as `completed` — 25.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 12 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**454,647,877 tokens** over 319 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 318 of 319 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 772,654 | 3,537,072 | 9,636,881 | 11,126,683 | 454,647,877 |
| messages per session | 113 | 219 | 388 | 620 | 35,865 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 111 | 36.8% |
| `reviewer` | 105 | 34.8% |
| `atomaton` | 71 | 23.5% |
| `designer` | 13 | 4.3% |
| `architect` | 2 | 0.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,149 | 235 | 135 | 3.8% |
| `read` | 2,983 | 41 | 0 | 1.4% |
| `grep` | 1,023 | 15 | 2 | 1.5% |
| `edit` | 777 | 12 | 0 | 1.5% |
| `fetch` | 549 | 72 | 0 | 13.1% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 232 | 7 | 0 | 3% |
| `commit_and_push` | 208 | 14 | 0 | 6.7% |
| `get_pr` | 200 | 0 | 0 | 0% |
| `check_merge_readiness` | 197 | 0 | 0 | 0% |
| `list` | 177 | 5 | 0 | 2.8% |
| `get_issue` | 169 | 0 | 0 | 0% |
| `load_skill` | 161 | 0 | 0 | 0% |
| `glob` | 155 | 1 | 0 | 0.6% |
| `create_pr` | 150 | 13 | 0 | 8.7% |
| `get_issue_comments` | 138 | 0 | 0 | 0% |
| `get_pr_diff` | 123 | 0 | 0 | 0% |
| `get_branch` | 113 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 100 | 0 | 0 | 0% |
| `request_close_issue` | 87 | 1 | 0 | 1.1% |
| `create_sub_issue` | 83 | 2 | 0 | 2.4% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `launch_sub_agent` | 59 | 0 | 0 | 0% |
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
| `list_issues` | 9 | 0 | 0 | 0% |
| `delegate_readonly_large` | 8 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,954 | 64.3% |
| `edit` | 1,080 | 17.6% |
| `search` | 678 | 11% |
| `open` | 290 | 4.7% |
| `verify` | 147 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 136 | 84.5% |
| `web-search` | 8 | 5% |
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
