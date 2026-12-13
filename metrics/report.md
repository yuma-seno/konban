# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-13.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,831 | 1.9% | 71 | 1,848 | 3 | 18.0 |
| Last 30 days | 2,143 | 2.9% | 72 | 2,070 | 3 | 18.1 |
| Last year | 2,143 | 2.9% | 72 | 2,070 | 3 | 18.1 |
| All time | 2,143 | 2.9% | 72 | 2,070 | 3 | 18.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,080 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

190 sessions.

**Ran to an end without a report:** 48 of 185 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**351,345,474 tokens** over 223 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.5% of that prompt was served from cache**, over the 222 of 223 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 862,441 | 3,739,363 | 10,453,945 | 11,126,683 | 351,345,474 |
| messages per session | 132 | 220 | 388 | 473 | 25,324 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 69 | 36.3% |
| `engineer` | 58 | 30.5% |
| `atomaton` | 53 | 27.9% |
| `designer` | 9 | 4.7% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,567 | 129 | 84 | 3.6% |
| `read` | 2,106 | 27 | 0 | 1.3% |
| `grep` | 678 | 7 | 2 | 1% |
| `edit` | 487 | 9 | 0 | 1.8% |
| `fetch` | 426 | 65 | 0 | 15.3% |
| `write` | 283 | 7 | 0 | 2.5% |
| `get_check_runs` | 167 | 4 | 0 | 2.4% |
| `get_pr` | 145 | 0 | 0 | 0% |
| `check_merge_readiness` | 141 | 0 | 0 | 0% |
| `commit_and_push` | 140 | 9 | 0 | 6.4% |
| `get_issue` | 118 | 0 | 0 | 0% |
| `load_skill` | 117 | 0 | 0 | 0% |
| `list` | 106 | 2 | 0 | 1.9% |
| `glob` | 100 | 0 | 0 | 0% |
| `create_pr` | 95 | 4 | 0 | 4.2% |
| `get_pr_diff` | 92 | 0 | 0 | 0% |
| `get_issue_comments` | 90 | 0 | 0 | 0% |
| `get_pr_reviews` | 85 | 0 | 0 | 0% |
| `get_branch` | 78 | 0 | 0 | 0% |
| `merge_pr` | 69 | 0 | 0 | 0% |
| `create_sub_issue` | 63 | 2 | 0 | 3.2% |
| `list_pr_review_comments` | 61 | 0 | 0 | 0% |
| `launch_sub_agent` | 46 | 0 | 0 | 0% |
| `request_close_issue` | 46 | 1 | 0 | 2.2% |
| `publish_draft` | 44 | 0 | 0 | 0% |
| `update_pr` | 42 | 3 | 0 | 7.1% |
| `search_issues` | 29 | 0 | 0 | 0% |
| `list_prs` | 18 | 0 | 0 | 0% |
| `delegate_readonly` | 12 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `search_remote_code` | 11 | 5 | 0 | 45.5% |
| `create_root_issue` | 10 | 0 | 0 | 0% |
| `sync_branch` | 9 | 5 | 0 | 55.6% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `delegate` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 5 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `render` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,508 | 70.3% |
| `edit` | 639 | 17.9% |
| `search` | 208 | 5.8% |
| `open` | 132 | 3.7% |
| `verify` | 80 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 96 | 82.1% |
| `web-search` | 8 | 6.8% |
| `vector-design` | 5 | 4.3% |
| `invariant-shape` | 2 | 1.7% |
| `pipeline-setup` | 2 | 1.7% |
| `visual-design` | 2 | 1.7% |
| `environment` | 1 | 0.9% |
| `secrets-in-a-check` | 1 | 0.9% |

## Last 30 days

213 sessions.

**Ran to an end without a report:** 50 of 204 sessions whose last run the core recorded as `completed` — 24.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**384,565,879 tokens** over 243 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 242 of 243 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 848,740 | 3,739,363 | 10,453,945 | 11,126,683 | 384,565,879 |
| messages per session | 129 | 219 | 352 | 473 | 28,153 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 73 | 34.3% |
| `reviewer` | 73 | 34.3% |
| `atomaton` | 57 | 26.8% |
| `designer` | 9 | 4.2% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,396 | 180 | 95 | 4.1% |
| `read` | 2,265 | 30 | 0 | 1.3% |
| `grep` | 723 | 7 | 2 | 1% |
| `edit` | 546 | 9 | 0 | 1.6% |
| `fetch` | 475 | 65 | 0 | 13.7% |
| `write` | 454 | 7 | 0 | 1.5% |
| `get_check_runs` | 173 | 4 | 0 | 2.3% |
| `commit_and_push` | 158 | 11 | 0 | 7% |
| `get_pr` | 155 | 0 | 0 | 0% |
| `check_merge_readiness` | 145 | 0 | 0 | 0% |
| `get_issue` | 136 | 0 | 0 | 0% |
| `load_skill` | 135 | 0 | 0 | 0% |
| `list` | 122 | 2 | 0 | 1.6% |
| `glob` | 107 | 0 | 0 | 0% |
| `get_issue_comments` | 106 | 0 | 0 | 0% |
| `create_pr` | 100 | 4 | 0 | 4% |
| `get_pr_diff` | 98 | 0 | 0 | 0% |
| `get_pr_reviews` | 89 | 0 | 0 | 0% |
| `get_branch` | 88 | 0 | 0 | 0% |
| `merge_pr` | 73 | 0 | 0 | 0% |
| `create_sub_issue` | 63 | 2 | 0 | 3.2% |
| `list_pr_review_comments` | 63 | 0 | 0 | 0% |
| `request_close_issue` | 51 | 1 | 0 | 2% |
| `launch_sub_agent` | 46 | 0 | 0 | 0% |
| `publish_draft` | 44 | 0 | 0 | 0% |
| `update_pr` | 44 | 3 | 0 | 6.8% |
| `search_issues` | 29 | 0 | 0 | 0% |
| `list_prs` | 20 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_readonly` | 12 | 0 | 0 | 0% |
| `search_remote_code` | 12 | 5 | 0 | 41.7% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `sync_branch` | 11 | 6 | 0 | 54.5% |
| `delegate` | 8 | 0 | 0 | 0% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 5 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `render` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,043 | 69.2% |
| `edit` | 908 | 20.7% |
| `search` | 215 | 4.9% |
| `open` | 139 | 3.2% |
| `verify` | 91 | 2.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 113 | 83.7% |
| `web-search` | 8 | 5.9% |
| `vector-design` | 5 | 3.7% |
| `pipeline-setup` | 3 | 2.2% |
| `invariant-shape` | 2 | 1.5% |
| `visual-design` | 2 | 1.5% |
| `environment` | 1 | 0.7% |
| `secrets-in-a-check` | 1 | 0.7% |

## Last year

213 sessions.

**Ran to an end without a report:** 50 of 204 sessions whose last run the core recorded as `completed` — 24.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**384,565,879 tokens** over 243 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 242 of 243 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 848,740 | 3,739,363 | 10,453,945 | 11,126,683 | 384,565,879 |
| messages per session | 129 | 219 | 352 | 473 | 28,153 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 73 | 34.3% |
| `reviewer` | 73 | 34.3% |
| `atomaton` | 57 | 26.8% |
| `designer` | 9 | 4.2% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,396 | 180 | 95 | 4.1% |
| `read` | 2,265 | 30 | 0 | 1.3% |
| `grep` | 723 | 7 | 2 | 1% |
| `edit` | 546 | 9 | 0 | 1.6% |
| `fetch` | 475 | 65 | 0 | 13.7% |
| `write` | 454 | 7 | 0 | 1.5% |
| `get_check_runs` | 173 | 4 | 0 | 2.3% |
| `commit_and_push` | 158 | 11 | 0 | 7% |
| `get_pr` | 155 | 0 | 0 | 0% |
| `check_merge_readiness` | 145 | 0 | 0 | 0% |
| `get_issue` | 136 | 0 | 0 | 0% |
| `load_skill` | 135 | 0 | 0 | 0% |
| `list` | 122 | 2 | 0 | 1.6% |
| `glob` | 107 | 0 | 0 | 0% |
| `get_issue_comments` | 106 | 0 | 0 | 0% |
| `create_pr` | 100 | 4 | 0 | 4% |
| `get_pr_diff` | 98 | 0 | 0 | 0% |
| `get_pr_reviews` | 89 | 0 | 0 | 0% |
| `get_branch` | 88 | 0 | 0 | 0% |
| `merge_pr` | 73 | 0 | 0 | 0% |
| `create_sub_issue` | 63 | 2 | 0 | 3.2% |
| `list_pr_review_comments` | 63 | 0 | 0 | 0% |
| `request_close_issue` | 51 | 1 | 0 | 2% |
| `launch_sub_agent` | 46 | 0 | 0 | 0% |
| `publish_draft` | 44 | 0 | 0 | 0% |
| `update_pr` | 44 | 3 | 0 | 6.8% |
| `search_issues` | 29 | 0 | 0 | 0% |
| `list_prs` | 20 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_readonly` | 12 | 0 | 0 | 0% |
| `search_remote_code` | 12 | 5 | 0 | 41.7% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `sync_branch` | 11 | 6 | 0 | 54.5% |
| `delegate` | 8 | 0 | 0 | 0% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 5 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `render` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,043 | 69.2% |
| `edit` | 908 | 20.7% |
| `search` | 215 | 4.9% |
| `open` | 139 | 3.2% |
| `verify` | 91 | 2.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 113 | 83.7% |
| `web-search` | 8 | 5.9% |
| `vector-design` | 5 | 3.7% |
| `pipeline-setup` | 3 | 2.2% |
| `invariant-shape` | 2 | 1.5% |
| `visual-design` | 2 | 1.5% |
| `environment` | 1 | 0.7% |
| `secrets-in-a-check` | 1 | 0.7% |

## All time

224 sessions.

**Ran to an end without a report:** 50 of 204 sessions whose last run the core recorded as `completed` — 24.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 11 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**384,565,879 tokens** over 243 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 242 of 243 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 848,740 | 3,739,363 | 10,453,945 | 11,126,683 | 384,565,879 |
| messages per session | 129 | 218 | 352 | 473 | 28,211 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 83 | 37.1% |
| `reviewer` | 73 | 32.6% |
| `atomaton` | 57 | 25.4% |
| `designer` | 10 | 4.5% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,396 | 180 | 95 | 4.1% |
| `read` | 2,265 | 30 | 0 | 1.3% |
| `grep` | 723 | 7 | 2 | 1% |
| `edit` | 546 | 9 | 0 | 1.6% |
| `fetch` | 475 | 65 | 0 | 13.7% |
| `write` | 454 | 7 | 0 | 1.5% |
| `get_check_runs` | 173 | 4 | 0 | 2.3% |
| `commit_and_push` | 158 | 11 | 0 | 7% |
| `get_pr` | 155 | 0 | 0 | 0% |
| `check_merge_readiness` | 145 | 0 | 0 | 0% |
| `get_issue` | 136 | 0 | 0 | 0% |
| `load_skill` | 135 | 0 | 0 | 0% |
| `list` | 122 | 2 | 0 | 1.6% |
| `glob` | 107 | 0 | 0 | 0% |
| `get_issue_comments` | 106 | 0 | 0 | 0% |
| `create_pr` | 100 | 4 | 0 | 4% |
| `get_pr_diff` | 98 | 0 | 0 | 0% |
| `get_pr_reviews` | 89 | 0 | 0 | 0% |
| `get_branch` | 88 | 0 | 0 | 0% |
| `merge_pr` | 73 | 0 | 0 | 0% |
| `create_sub_issue` | 63 | 2 | 0 | 3.2% |
| `list_pr_review_comments` | 63 | 0 | 0 | 0% |
| `request_close_issue` | 51 | 1 | 0 | 2% |
| `launch_sub_agent` | 46 | 0 | 0 | 0% |
| `publish_draft` | 44 | 0 | 0 | 0% |
| `update_pr` | 44 | 3 | 0 | 6.8% |
| `search_issues` | 29 | 0 | 0 | 0% |
| `list_prs` | 20 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_readonly` | 12 | 0 | 0 | 0% |
| `search_remote_code` | 12 | 5 | 0 | 41.7% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `sync_branch` | 11 | 6 | 0 | 54.5% |
| `delegate` | 8 | 0 | 0 | 0% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 5 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `render` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,043 | 69.2% |
| `edit` | 908 | 20.7% |
| `search` | 215 | 4.9% |
| `open` | 139 | 3.2% |
| `verify` | 91 | 2.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 113 | 83.7% |
| `web-search` | 8 | 5.9% |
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
