# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-13.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,819 | 1.9% | 71 | 1,848 | 3 | 18.0 |
| Last 30 days | 2,131 | 3% | 72 | 2,070 | 3 | 18.1 |
| Last year | 2,131 | 3% | 72 | 2,070 | 3 | 18.1 |
| All time | 2,131 | 3% | 72 | 2,070 | 3 | 18.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,068 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

188 sessions.

**Ran to an end without a report:** 46 of 183 sessions whose last run the core recorded as `completed` — 25.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**348,876,451 tokens** over 220 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 219 of 220 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 875,878 | 3,864,250 | 10,453,945 | 11,126,683 | 348,876,451 |
| messages per session | 132 | 220 | 388 | 473 | 25,021 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 68 | 36.2% |
| `engineer` | 57 | 30.3% |
| `atomaton` | 53 | 28.2% |
| `designer` | 9 | 4.8% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,526 | 127 | 83 | 3.6% |
| `read` | 2,097 | 27 | 0 | 1.3% |
| `grep` | 667 | 7 | 2 | 1% |
| `edit` | 485 | 8 | 0 | 1.6% |
| `fetch` | 415 | 64 | 0 | 15.4% |
| `write` | 282 | 7 | 0 | 2.5% |
| `get_check_runs` | 167 | 4 | 0 | 2.4% |
| `get_pr` | 141 | 0 | 0 | 0% |
| `check_merge_readiness` | 139 | 0 | 0 | 0% |
| `commit_and_push` | 138 | 9 | 0 | 6.5% |
| `load_skill` | 116 | 0 | 0 | 0% |
| `get_issue` | 112 | 0 | 0 | 0% |
| `list` | 104 | 2 | 0 | 1.9% |
| `glob` | 99 | 0 | 0 | 0% |
| `create_pr` | 93 | 4 | 0 | 4.3% |
| `get_issue_comments` | 90 | 0 | 0 | 0% |
| `get_pr_diff` | 90 | 0 | 0 | 0% |
| `get_pr_reviews` | 84 | 0 | 0 | 0% |
| `get_branch` | 78 | 0 | 0 | 0% |
| `merge_pr` | 67 | 0 | 0 | 0% |
| `create_sub_issue` | 62 | 2 | 0 | 3.2% |
| `list_pr_review_comments` | 61 | 0 | 0 | 0% |
| `launch_sub_agent` | 45 | 0 | 0 | 0% |
| `publish_draft` | 44 | 0 | 0 | 0% |
| `request_close_issue` | 43 | 1 | 0 | 2.3% |
| `update_pr` | 42 | 3 | 0 | 7.1% |
| `search_issues` | 28 | 0 | 0 | 0% |
| `list_prs` | 18 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `delegate_readonly` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `create_root_issue` | 10 | 0 | 0 | 0% |
| `search_remote_code` | 10 | 4 | 0 | 40% |
| `sync_branch` | 8 | 4 | 0 | 50% |
| `delegate` | 7 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 5 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `render` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,470 | 70.1% |
| `edit` | 638 | 18.1% |
| `search` | 206 | 5.8% |
| `open` | 132 | 3.7% |
| `verify` | 80 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 95 | 81.9% |
| `web-search` | 8 | 6.9% |
| `vector-design` | 5 | 4.3% |
| `invariant-shape` | 2 | 1.7% |
| `pipeline-setup` | 2 | 1.7% |
| `visual-design` | 2 | 1.7% |
| `environment` | 1 | 0.9% |
| `secrets-in-a-check` | 1 | 0.9% |

## Last 30 days

211 sessions.

**Ran to an end without a report:** 48 of 202 sessions whose last run the core recorded as `completed` — 23.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**382,096,856 tokens** over 240 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.7% of that prompt was served from cache**, over the 239 of 240 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 862,441 | 3,864,250 | 10,453,945 | 11,126,683 | 382,096,856 |
| messages per session | 129 | 219 | 352 | 473 | 27,850 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 72 | 34.1% |
| `reviewer` | 72 | 34.1% |
| `atomaton` | 57 | 27% |
| `designer` | 9 | 4.3% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,355 | 178 | 94 | 4.1% |
| `read` | 2,256 | 30 | 0 | 1.3% |
| `grep` | 712 | 7 | 2 | 1% |
| `edit` | 544 | 8 | 0 | 1.5% |
| `fetch` | 464 | 64 | 0 | 13.8% |
| `write` | 453 | 7 | 0 | 1.5% |
| `get_check_runs` | 173 | 4 | 0 | 2.3% |
| `commit_and_push` | 156 | 11 | 0 | 7.1% |
| `get_pr` | 151 | 0 | 0 | 0% |
| `check_merge_readiness` | 143 | 0 | 0 | 0% |
| `load_skill` | 134 | 0 | 0 | 0% |
| `get_issue` | 130 | 0 | 0 | 0% |
| `list` | 120 | 2 | 0 | 1.7% |
| `get_issue_comments` | 106 | 0 | 0 | 0% |
| `glob` | 106 | 0 | 0 | 0% |
| `create_pr` | 98 | 4 | 0 | 4.1% |
| `get_pr_diff` | 96 | 0 | 0 | 0% |
| `get_branch` | 88 | 0 | 0 | 0% |
| `get_pr_reviews` | 88 | 0 | 0 | 0% |
| `merge_pr` | 71 | 0 | 0 | 0% |
| `list_pr_review_comments` | 63 | 0 | 0 | 0% |
| `create_sub_issue` | 62 | 2 | 0 | 3.2% |
| `request_close_issue` | 48 | 1 | 0 | 2.1% |
| `launch_sub_agent` | 45 | 0 | 0 | 0% |
| `publish_draft` | 44 | 0 | 0 | 0% |
| `update_pr` | 44 | 3 | 0 | 6.8% |
| `search_issues` | 28 | 0 | 0 | 0% |
| `list_prs` | 20 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `delegate_readonly` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `sync_branch` | 10 | 5 | 0 | 50% |
| `delegate` | 8 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 5 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `render` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,005 | 69% |
| `edit` | 907 | 20.8% |
| `search` | 213 | 4.9% |
| `open` | 139 | 3.2% |
| `verify` | 91 | 2.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 112 | 83.6% |
| `web-search` | 8 | 6% |
| `vector-design` | 5 | 3.7% |
| `pipeline-setup` | 3 | 2.2% |
| `invariant-shape` | 2 | 1.5% |
| `visual-design` | 2 | 1.5% |
| `environment` | 1 | 0.7% |
| `secrets-in-a-check` | 1 | 0.7% |

## Last year

211 sessions.

**Ran to an end without a report:** 48 of 202 sessions whose last run the core recorded as `completed` — 23.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**382,096,856 tokens** over 240 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.7% of that prompt was served from cache**, over the 239 of 240 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 862,441 | 3,864,250 | 10,453,945 | 11,126,683 | 382,096,856 |
| messages per session | 129 | 219 | 352 | 473 | 27,850 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 72 | 34.1% |
| `reviewer` | 72 | 34.1% |
| `atomaton` | 57 | 27% |
| `designer` | 9 | 4.3% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,355 | 178 | 94 | 4.1% |
| `read` | 2,256 | 30 | 0 | 1.3% |
| `grep` | 712 | 7 | 2 | 1% |
| `edit` | 544 | 8 | 0 | 1.5% |
| `fetch` | 464 | 64 | 0 | 13.8% |
| `write` | 453 | 7 | 0 | 1.5% |
| `get_check_runs` | 173 | 4 | 0 | 2.3% |
| `commit_and_push` | 156 | 11 | 0 | 7.1% |
| `get_pr` | 151 | 0 | 0 | 0% |
| `check_merge_readiness` | 143 | 0 | 0 | 0% |
| `load_skill` | 134 | 0 | 0 | 0% |
| `get_issue` | 130 | 0 | 0 | 0% |
| `list` | 120 | 2 | 0 | 1.7% |
| `get_issue_comments` | 106 | 0 | 0 | 0% |
| `glob` | 106 | 0 | 0 | 0% |
| `create_pr` | 98 | 4 | 0 | 4.1% |
| `get_pr_diff` | 96 | 0 | 0 | 0% |
| `get_branch` | 88 | 0 | 0 | 0% |
| `get_pr_reviews` | 88 | 0 | 0 | 0% |
| `merge_pr` | 71 | 0 | 0 | 0% |
| `list_pr_review_comments` | 63 | 0 | 0 | 0% |
| `create_sub_issue` | 62 | 2 | 0 | 3.2% |
| `request_close_issue` | 48 | 1 | 0 | 2.1% |
| `launch_sub_agent` | 45 | 0 | 0 | 0% |
| `publish_draft` | 44 | 0 | 0 | 0% |
| `update_pr` | 44 | 3 | 0 | 6.8% |
| `search_issues` | 28 | 0 | 0 | 0% |
| `list_prs` | 20 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `delegate_readonly` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `sync_branch` | 10 | 5 | 0 | 50% |
| `delegate` | 8 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 5 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `render` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,005 | 69% |
| `edit` | 907 | 20.8% |
| `search` | 213 | 4.9% |
| `open` | 139 | 3.2% |
| `verify` | 91 | 2.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 112 | 83.6% |
| `web-search` | 8 | 6% |
| `vector-design` | 5 | 3.7% |
| `pipeline-setup` | 3 | 2.2% |
| `invariant-shape` | 2 | 1.5% |
| `visual-design` | 2 | 1.5% |
| `environment` | 1 | 0.7% |
| `secrets-in-a-check` | 1 | 0.7% |

## All time

222 sessions.

**Ran to an end without a report:** 48 of 202 sessions whose last run the core recorded as `completed` — 23.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 11 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**382,096,856 tokens** over 240 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.7% of that prompt was served from cache**, over the 239 of 240 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 862,441 | 3,864,250 | 10,453,945 | 11,126,683 | 382,096,856 |
| messages per session | 129 | 218 | 352 | 473 | 27,908 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 82 | 36.9% |
| `reviewer` | 72 | 32.4% |
| `atomaton` | 57 | 25.7% |
| `designer` | 10 | 4.5% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,355 | 178 | 94 | 4.1% |
| `read` | 2,256 | 30 | 0 | 1.3% |
| `grep` | 712 | 7 | 2 | 1% |
| `edit` | 544 | 8 | 0 | 1.5% |
| `fetch` | 464 | 64 | 0 | 13.8% |
| `write` | 453 | 7 | 0 | 1.5% |
| `get_check_runs` | 173 | 4 | 0 | 2.3% |
| `commit_and_push` | 156 | 11 | 0 | 7.1% |
| `get_pr` | 151 | 0 | 0 | 0% |
| `check_merge_readiness` | 143 | 0 | 0 | 0% |
| `load_skill` | 134 | 0 | 0 | 0% |
| `get_issue` | 130 | 0 | 0 | 0% |
| `list` | 120 | 2 | 0 | 1.7% |
| `get_issue_comments` | 106 | 0 | 0 | 0% |
| `glob` | 106 | 0 | 0 | 0% |
| `create_pr` | 98 | 4 | 0 | 4.1% |
| `get_pr_diff` | 96 | 0 | 0 | 0% |
| `get_branch` | 88 | 0 | 0 | 0% |
| `get_pr_reviews` | 88 | 0 | 0 | 0% |
| `merge_pr` | 71 | 0 | 0 | 0% |
| `list_pr_review_comments` | 63 | 0 | 0 | 0% |
| `create_sub_issue` | 62 | 2 | 0 | 3.2% |
| `request_close_issue` | 48 | 1 | 0 | 2.1% |
| `launch_sub_agent` | 45 | 0 | 0 | 0% |
| `publish_draft` | 44 | 0 | 0 | 0% |
| `update_pr` | 44 | 3 | 0 | 6.8% |
| `search_issues` | 28 | 0 | 0 | 0% |
| `list_prs` | 20 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `delegate_readonly` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `sync_branch` | 10 | 5 | 0 | 50% |
| `delegate` | 8 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 5 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `render` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,005 | 69% |
| `edit` | 907 | 20.8% |
| `search` | 213 | 4.9% |
| `open` | 139 | 3.2% |
| `verify` | 91 | 2.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 112 | 83.6% |
| `web-search` | 8 | 6% |
| `vector-design` | 5 | 3.7% |
| `pipeline-setup` | 3 | 2.2% |
| `invariant-shape` | 2 | 1.5% |
| `visual-design` | 2 | 1.5% |
| `environment` | 1 | 0.7% |
| `secrets-in-a-check` | 1 | 0.7% |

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
