# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-14.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,428 | 1.6% | 71 | 1,848 | 3 | 16.8 |
| Last 30 days | 2,221 | 2.8% | 72 | 2,070 | 4 | 18.0 |
| Last year | 2,221 | 2.8% | 72 | 2,070 | 4 | 18.0 |
| All time | 2,221 | 2.8% | 72 | 2,070 | 4 | 18.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,158 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

162 sessions.

**Ran to an end without a report:** 51 of 162 sessions whose last run the core recorded as `completed` — 31.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**336,018,938 tokens** over 213 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 212 of 213 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 819,187 | 4,071,560 | 10,453,945 | 11,126,683 | 336,018,938 |
| messages per session | 147 | 228 | 388 | 473 | 23,273 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 56 | 34.6% |
| `atomaton` | 48 | 29.6% |
| `engineer` | 47 | 29% |
| `designer` | 10 | 6.2% |
| `architect` | 1 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,200 | 117 | 83 | 3.7% |
| `read` | 1,838 | 27 | 0 | 1.5% |
| `grep` | 659 | 12 | 0 | 1.8% |
| `edit` | 570 | 12 | 0 | 2.1% |
| `fetch` | 409 | 66 | 0 | 16.1% |
| `write` | 178 | 4 | 0 | 2.2% |
| `commit_and_push` | 136 | 10 | 0 | 7.4% |
| `get_check_runs` | 129 | 4 | 0 | 3.1% |
| `check_merge_readiness` | 126 | 0 | 0 | 0% |
| `get_pr` | 117 | 0 | 0 | 0% |
| `list` | 102 | 3 | 0 | 2.9% |
| `load_skill` | 93 | 0 | 0 | 0% |
| `create_pr` | 89 | 4 | 0 | 4.5% |
| `get_issue` | 88 | 0 | 0 | 0% |
| `glob` | 82 | 1 | 0 | 1.2% |
| `get_issue_comments` | 79 | 0 | 0 | 0% |
| `get_pr_reviews` | 65 | 0 | 0 | 0% |
| `get_pr_diff` | 64 | 0 | 0 | 0% |
| `get_branch` | 62 | 0 | 0 | 0% |
| `merge_pr` | 52 | 0 | 0 | 0% |
| `create_sub_issue` | 49 | 1 | 0 | 2% |
| `publish_draft` | 49 | 0 | 0 | 0% |
| `update_pr` | 49 | 4 | 0 | 8.2% |
| `request_close_issue` | 41 | 1 | 0 | 2.4% |
| `launch_sub_agent` | 38 | 0 | 0 | 0% |
| `list_pr_review_comments` | 37 | 0 | 0 | 0% |
| `search_issues` | 27 | 0 | 0 | 0% |
| `list_prs` | 13 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `search_remote_code` | 11 | 5 | 0 | 45.5% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `sync_branch` | 9 | 5 | 0 | 55.6% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `delegate` | 7 | 0 | 0 | 0% |
| `list_issues` | 6 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `delegate_readonly_large` | 3 | 0 | 0 | 0% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `attach_file` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,234 | 69.8% |
| `edit` | 486 | 15.2% |
| `search` | 246 | 7.7% |
| `open` | 142 | 4.4% |
| `verify` | 92 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 72 | 77.4% |
| `web-search` | 7 | 7.5% |
| `vector-design` | 5 | 5.4% |
| `environment` | 2 | 2.2% |
| `invariant-shape` | 2 | 2.2% |
| `visual-design` | 2 | 2.2% |
| `gh-actions-surface` | 1 | 1.1% |
| `pipeline-setup` | 1 | 1.1% |
| `secrets-in-a-check` | 1 | 1.1% |

## Last 30 days

243 sessions.

**Ran to an end without a report:** 65 of 234 sessions whose last run the core recorded as `completed` — 27.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**427,524,112 tokens** over 280 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 279 of 280 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 827,038 | 3,707,772 | 10,453,945 | 11,126,683 | 427,524,112 |
| messages per session | 129 | 221 | 352 | 473 | 31,819 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 84 | 34.6% |
| `reviewer` | 84 | 34.6% |
| `atomaton` | 63 | 25.9% |
| `designer` | 11 | 4.5% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,060 | 196 | 113 | 3.9% |
| `read` | 2,703 | 39 | 0 | 1.4% |
| `grep` | 909 | 12 | 2 | 1.3% |
| `edit` | 750 | 12 | 0 | 1.6% |
| `fetch` | 522 | 71 | 0 | 13.6% |
| `write` | 465 | 7 | 0 | 1.5% |
| `get_check_runs` | 201 | 6 | 0 | 3% |
| `commit_and_push` | 185 | 14 | 0 | 7.6% |
| `get_pr` | 181 | 0 | 0 | 0% |
| `check_merge_readiness` | 170 | 0 | 0 | 0% |
| `list` | 162 | 3 | 0 | 1.9% |
| `load_skill` | 151 | 0 | 0 | 0% |
| `get_issue` | 149 | 0 | 0 | 0% |
| `glob` | 132 | 1 | 0 | 0.8% |
| `get_issue_comments` | 125 | 0 | 0 | 0% |
| `create_pr` | 119 | 5 | 0 | 4.2% |
| `get_pr_diff` | 115 | 0 | 0 | 0% |
| `get_branch` | 103 | 0 | 0 | 0% |
| `get_pr_reviews` | 103 | 0 | 0 | 0% |
| `merge_pr` | 84 | 0 | 0 | 0% |
| `create_sub_issue` | 69 | 2 | 0 | 2.9% |
| `list_pr_review_comments` | 68 | 0 | 0 | 0% |
| `request_close_issue` | 65 | 1 | 0 | 1.5% |
| `update_pr` | 56 | 5 | 0 | 8.9% |
| `launch_sub_agent` | 51 | 0 | 0 | 0% |
| `publish_draft` | 50 | 0 | 0 | 0% |
| `search_issues` | 33 | 0 | 0 | 0% |
| `list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly` | 15 | 0 | 0 | 0% |
| `search_remote_code` | 14 | 6 | 0 | 42.9% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `delegate` | 9 | 0 | 0 | 0% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,515 | 69.5% |
| `edit` | 974 | 19.2% |
| `search` | 274 | 5.4% |
| `open` | 171 | 3.4% |
| `verify` | 126 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 126 | 83.4% |
| `web-search` | 8 | 5.3% |
| `vector-design` | 6 | 4% |
| `pipeline-setup` | 3 | 2% |
| `environment` | 2 | 1.3% |
| `invariant-shape` | 2 | 1.3% |
| `visual-design` | 2 | 1.3% |
| `gh-actions-surface` | 1 | 0.7% |
| `secrets-in-a-check` | 1 | 0.7% |

## Last year

243 sessions.

**Ran to an end without a report:** 65 of 234 sessions whose last run the core recorded as `completed` — 27.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**427,524,112 tokens** over 280 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 279 of 280 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 827,038 | 3,707,772 | 10,453,945 | 11,126,683 | 427,524,112 |
| messages per session | 129 | 221 | 352 | 473 | 31,819 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 84 | 34.6% |
| `reviewer` | 84 | 34.6% |
| `atomaton` | 63 | 25.9% |
| `designer` | 11 | 4.5% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,060 | 196 | 113 | 3.9% |
| `read` | 2,703 | 39 | 0 | 1.4% |
| `grep` | 909 | 12 | 2 | 1.3% |
| `edit` | 750 | 12 | 0 | 1.6% |
| `fetch` | 522 | 71 | 0 | 13.6% |
| `write` | 465 | 7 | 0 | 1.5% |
| `get_check_runs` | 201 | 6 | 0 | 3% |
| `commit_and_push` | 185 | 14 | 0 | 7.6% |
| `get_pr` | 181 | 0 | 0 | 0% |
| `check_merge_readiness` | 170 | 0 | 0 | 0% |
| `list` | 162 | 3 | 0 | 1.9% |
| `load_skill` | 151 | 0 | 0 | 0% |
| `get_issue` | 149 | 0 | 0 | 0% |
| `glob` | 132 | 1 | 0 | 0.8% |
| `get_issue_comments` | 125 | 0 | 0 | 0% |
| `create_pr` | 119 | 5 | 0 | 4.2% |
| `get_pr_diff` | 115 | 0 | 0 | 0% |
| `get_branch` | 103 | 0 | 0 | 0% |
| `get_pr_reviews` | 103 | 0 | 0 | 0% |
| `merge_pr` | 84 | 0 | 0 | 0% |
| `create_sub_issue` | 69 | 2 | 0 | 2.9% |
| `list_pr_review_comments` | 68 | 0 | 0 | 0% |
| `request_close_issue` | 65 | 1 | 0 | 1.5% |
| `update_pr` | 56 | 5 | 0 | 8.9% |
| `launch_sub_agent` | 51 | 0 | 0 | 0% |
| `publish_draft` | 50 | 0 | 0 | 0% |
| `search_issues` | 33 | 0 | 0 | 0% |
| `list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly` | 15 | 0 | 0 | 0% |
| `search_remote_code` | 14 | 6 | 0 | 42.9% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `delegate` | 9 | 0 | 0 | 0% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,515 | 69.5% |
| `edit` | 974 | 19.2% |
| `search` | 274 | 5.4% |
| `open` | 171 | 3.4% |
| `verify` | 126 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 126 | 83.4% |
| `web-search` | 8 | 5.3% |
| `vector-design` | 6 | 4% |
| `pipeline-setup` | 3 | 2% |
| `environment` | 2 | 1.3% |
| `invariant-shape` | 2 | 1.3% |
| `visual-design` | 2 | 1.3% |
| `gh-actions-surface` | 1 | 0.7% |
| `secrets-in-a-check` | 1 | 0.7% |

## All time

255 sessions.

**Ran to an end without a report:** 65 of 234 sessions whose last run the core recorded as `completed` — 27.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 12 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**427,524,112 tokens** over 280 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 279 of 280 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 827,038 | 3,707,772 | 10,453,945 | 11,126,683 | 427,524,112 |
| messages per session | 127 | 220 | 352 | 473 | 31,880 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 95 | 37.3% |
| `reviewer` | 84 | 32.9% |
| `atomaton` | 63 | 24.7% |
| `designer` | 12 | 4.7% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,060 | 196 | 113 | 3.9% |
| `read` | 2,703 | 39 | 0 | 1.4% |
| `grep` | 909 | 12 | 2 | 1.3% |
| `edit` | 750 | 12 | 0 | 1.6% |
| `fetch` | 522 | 71 | 0 | 13.6% |
| `write` | 465 | 7 | 0 | 1.5% |
| `get_check_runs` | 201 | 6 | 0 | 3% |
| `commit_and_push` | 185 | 14 | 0 | 7.6% |
| `get_pr` | 181 | 0 | 0 | 0% |
| `check_merge_readiness` | 170 | 0 | 0 | 0% |
| `list` | 162 | 3 | 0 | 1.9% |
| `load_skill` | 151 | 0 | 0 | 0% |
| `get_issue` | 149 | 0 | 0 | 0% |
| `glob` | 132 | 1 | 0 | 0.8% |
| `get_issue_comments` | 125 | 0 | 0 | 0% |
| `create_pr` | 119 | 5 | 0 | 4.2% |
| `get_pr_diff` | 115 | 0 | 0 | 0% |
| `get_branch` | 103 | 0 | 0 | 0% |
| `get_pr_reviews` | 103 | 0 | 0 | 0% |
| `merge_pr` | 84 | 0 | 0 | 0% |
| `create_sub_issue` | 69 | 2 | 0 | 2.9% |
| `list_pr_review_comments` | 68 | 0 | 0 | 0% |
| `request_close_issue` | 65 | 1 | 0 | 1.5% |
| `update_pr` | 56 | 5 | 0 | 8.9% |
| `launch_sub_agent` | 51 | 0 | 0 | 0% |
| `publish_draft` | 50 | 0 | 0 | 0% |
| `search_issues` | 33 | 0 | 0 | 0% |
| `list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly` | 15 | 0 | 0 | 0% |
| `search_remote_code` | 14 | 6 | 0 | 42.9% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `delegate` | 9 | 0 | 0 | 0% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,515 | 69.5% |
| `edit` | 974 | 19.2% |
| `search` | 274 | 5.4% |
| `open` | 171 | 3.4% |
| `verify` | 126 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 126 | 83.4% |
| `web-search` | 8 | 5.3% |
| `vector-design` | 6 | 4% |
| `pipeline-setup` | 3 | 2% |
| `environment` | 2 | 1.3% |
| `invariant-shape` | 2 | 1.3% |
| `visual-design` | 2 | 1.3% |
| `gh-actions-surface` | 1 | 0.7% |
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
- `on-demand-audit`
- `reference-repos`
