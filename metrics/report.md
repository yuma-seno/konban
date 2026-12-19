# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-19.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 336 | 0.6% | 96 | 1,734 | 10 | 7.7 |
| Last 30 days | 2,329 | 2.7% | 71 | 2,070 | 4 | 17.4 |
| Last year | 2,329 | 2.7% | 71 | 2,070 | 4 | 17.4 |
| All time | 2,329 | 2.7% | 71 | 2,070 | 4 | 17.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,266 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

134 sessions.

**Ran to an end without a report:** 40 of 134 sessions whose last run the core recorded as `completed` — 29.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**248,737,401 tokens** over 151 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 771,411 | 4,334,746 | 10,526,878 | 11,126,683 | 248,737,401 |
| messages per session | 78 | 228 | 535 | 620 | 14,516 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 53 | 39.6% |
| `engineer` | 46 | 34.3% |
| `atomaton` | 23 | 17.2% |
| `designer` | 9 | 6.7% |
| `architect` | 3 | 2.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,011 | 112 | 66 | 3.7% |
| `read` | 1,592 | 22 | 0 | 1.4% |
| `grep` | 549 | 12 | 0 | 2.2% |
| `edit` | 373 | 6 | 0 | 1.6% |
| `fetch` | 159 | 13 | 0 | 8.2% |
| `write` | 150 | 1 | 0 | 0.7% |
| `get_check_runs` | 108 | 4 | 0 | 3.7% |
| `check_merge_readiness` | 106 | 0 | 0 | 0% |
| `commit_and_push` | 106 | 7 | 0 | 6.6% |
| `list` | 101 | 5 | 0 | 5% |
| `get_pr` | 79 | 0 | 0 | 0% |
| `create_pr` | 76 | 12 | 0 | 15.8% |
| `glob` | 76 | 1 | 0 | 1.3% |
| `get_issue` | 68 | 0 | 0 | 0% |
| `load_skill` | 58 | 0 | 0 | 0% |
| `get_issue_comments` | 57 | 0 | 0 | 0% |
| `get_pr_diff` | 55 | 0 | 0 | 0% |
| `request_close_issue` | 53 | 0 | 0 | 0% |
| `merge_pr` | 45 | 0 | 0 | 0% |
| `get_branch` | 42 | 0 | 0 | 0% |
| `publish_draft` | 38 | 0 | 0 | 0% |
| `update_pr` | 37 | 2 | 0 | 5.4% |
| `create_sub_issue` | 35 | 1 | 0 | 2.9% |
| `get_pr_reviews` | 34 | 0 | 0 | 0% |
| `launch_sub_agent` | 23 | 0 | 0 | 0% |
| `search_issues` | 21 | 0 | 0 | 0% |
| `list_prs` | 15 | 0 | 0 | 0% |
| `list_pr_review_comments` | 13 | 0 | 0 | 0% |
| `delegate_readonly` | 12 | 0 | 0 | 0% |
| `sync_branch` | 12 | 5 | 0 | 41.7% |
| `merge_base_into_branch` | 10 | 1 | 0 | 10% |
| `search_remote_code` | 6 | 3 | 0 | 50% |
| `delegate_readonly_large` | 5 | 0 | 0 | 0% |
| `delegate` | 4 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `create_root_issue` | 3 | 0 | 0 | 0% |
| `list_issues` | 3 | 0 | 0 | 0% |
| `search_code` | 3 | 0 | 0 | 0% |
| `delegate_large` | 1 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,859 | 61.7% |
| `search` | 498 | 16.5% |
| `edit` | 418 | 13.9% |
| `open` | 171 | 5.7% |
| `verify` | 65 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 50 | 86.2% |
| `vector-design` | 3 | 5.2% |
| `visual-design` | 2 | 3.4% |
| `environment` | 1 | 1.7% |
| `gh-actions-surface` | 1 | 1.7% |
| `invariant-shape` | 1 | 1.7% |

## Last 30 days

300 sessions.

**Ran to an end without a report:** 75 of 291 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**455,493,560 tokens** over 324 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 323 of 324 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 771,411 | 3,484,670 | 9,636,881 | 11,126,683 | 455,493,560 |
| messages per session | 114 | 220 | 473 | 620 | 36,049 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 109 | 36.3% |
| `engineer` | 103 | 34.3% |
| `atomaton` | 73 | 24.3% |
| `designer` | 12 | 4% |
| `architect` | 3 | 1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,167 | 237 | 138 | 3.8% |
| `read` | 2,995 | 41 | 0 | 1.4% |
| `grep` | 1,029 | 15 | 2 | 1.5% |
| `edit` | 779 | 12 | 0 | 1.5% |
| `fetch` | 549 | 72 | 0 | 13.1% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 232 | 7 | 0 | 3% |
| `commit_and_push` | 212 | 14 | 0 | 6.6% |
| `check_merge_readiness` | 201 | 0 | 0 | 0% |
| `get_pr` | 201 | 0 | 0 | 0% |
| `list` | 191 | 5 | 0 | 2.6% |
| `get_issue` | 169 | 0 | 0 | 0% |
| `load_skill` | 162 | 0 | 0 | 0% |
| `create_pr` | 157 | 15 | 0 | 9.6% |
| `glob` | 157 | 1 | 0 | 0.6% |
| `get_issue_comments` | 138 | 0 | 0 | 0% |
| `get_pr_diff` | 123 | 0 | 0 | 0% |
| `get_branch` | 113 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 103 | 0 | 0 | 0% |
| `request_close_issue` | 91 | 1 | 0 | 1.1% |
| `create_sub_issue` | 85 | 2 | 0 | 2.4% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `launch_sub_agent` | 61 | 0 | 0 | 0% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 34 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 20 | 0 | 0 | 0% |
| `search_remote_code` | 15 | 6 | 0 | 40% |
| `sync_branch` | 15 | 7 | 0 | 46.7% |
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
| `other` | 3,960 | 64.2% |
| `edit` | 1,085 | 17.6% |
| `search` | 680 | 11% |
| `open` | 293 | 4.8% |
| `verify` | 149 | 2.4% |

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

300 sessions.

**Ran to an end without a report:** 75 of 291 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**455,493,560 tokens** over 324 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 323 of 324 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 771,411 | 3,484,670 | 9,636,881 | 11,126,683 | 455,493,560 |
| messages per session | 114 | 220 | 473 | 620 | 36,049 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 109 | 36.3% |
| `engineer` | 103 | 34.3% |
| `atomaton` | 73 | 24.3% |
| `designer` | 12 | 4% |
| `architect` | 3 | 1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,167 | 237 | 138 | 3.8% |
| `read` | 2,995 | 41 | 0 | 1.4% |
| `grep` | 1,029 | 15 | 2 | 1.5% |
| `edit` | 779 | 12 | 0 | 1.5% |
| `fetch` | 549 | 72 | 0 | 13.1% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 232 | 7 | 0 | 3% |
| `commit_and_push` | 212 | 14 | 0 | 6.6% |
| `check_merge_readiness` | 201 | 0 | 0 | 0% |
| `get_pr` | 201 | 0 | 0 | 0% |
| `list` | 191 | 5 | 0 | 2.6% |
| `get_issue` | 169 | 0 | 0 | 0% |
| `load_skill` | 162 | 0 | 0 | 0% |
| `create_pr` | 157 | 15 | 0 | 9.6% |
| `glob` | 157 | 1 | 0 | 0.6% |
| `get_issue_comments` | 138 | 0 | 0 | 0% |
| `get_pr_diff` | 123 | 0 | 0 | 0% |
| `get_branch` | 113 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 103 | 0 | 0 | 0% |
| `request_close_issue` | 91 | 1 | 0 | 1.1% |
| `create_sub_issue` | 85 | 2 | 0 | 2.4% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `launch_sub_agent` | 61 | 0 | 0 | 0% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 34 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 20 | 0 | 0 | 0% |
| `search_remote_code` | 15 | 6 | 0 | 40% |
| `sync_branch` | 15 | 7 | 0 | 46.7% |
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
| `other` | 3,960 | 64.2% |
| `edit` | 1,085 | 17.6% |
| `search` | 680 | 11% |
| `open` | 293 | 4.8% |
| `verify` | 149 | 2.4% |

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

312 sessions.

**Ran to an end without a report:** 75 of 291 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 12 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**455,493,560 tokens** over 324 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 323 of 324 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 771,411 | 3,484,670 | 9,636,881 | 11,126,683 | 455,493,560 |
| messages per session | 110 | 218 | 388 | 620 | 36,110 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 114 | 36.5% |
| `reviewer` | 109 | 34.9% |
| `atomaton` | 73 | 23.4% |
| `designer` | 13 | 4.2% |
| `architect` | 3 | 1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,167 | 237 | 138 | 3.8% |
| `read` | 2,995 | 41 | 0 | 1.4% |
| `grep` | 1,029 | 15 | 2 | 1.5% |
| `edit` | 779 | 12 | 0 | 1.5% |
| `fetch` | 549 | 72 | 0 | 13.1% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 232 | 7 | 0 | 3% |
| `commit_and_push` | 212 | 14 | 0 | 6.6% |
| `check_merge_readiness` | 201 | 0 | 0 | 0% |
| `get_pr` | 201 | 0 | 0 | 0% |
| `list` | 191 | 5 | 0 | 2.6% |
| `get_issue` | 169 | 0 | 0 | 0% |
| `load_skill` | 162 | 0 | 0 | 0% |
| `create_pr` | 157 | 15 | 0 | 9.6% |
| `glob` | 157 | 1 | 0 | 0.6% |
| `get_issue_comments` | 138 | 0 | 0 | 0% |
| `get_pr_diff` | 123 | 0 | 0 | 0% |
| `get_branch` | 113 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 103 | 0 | 0 | 0% |
| `request_close_issue` | 91 | 1 | 0 | 1.1% |
| `create_sub_issue` | 85 | 2 | 0 | 2.4% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `launch_sub_agent` | 61 | 0 | 0 | 0% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 34 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 20 | 0 | 0 | 0% |
| `search_remote_code` | 15 | 6 | 0 | 40% |
| `sync_branch` | 15 | 7 | 0 | 46.7% |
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
| `other` | 3,960 | 64.2% |
| `edit` | 1,085 | 17.6% |
| `search` | 680 | 11% |
| `open` | 293 | 4.8% |
| `verify` | 149 | 2.4% |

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
- `object-design`
- `on-demand-audit`
- `project-bootstrap`
- `reference-repos`
- `screenshot`
- `testing`
