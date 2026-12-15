# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-15.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,422 | 1.5% | 71 | 1,848 | 3 | 16.9 |
| Last 30 days | 2,233 | 2.8% | 72 | 2,070 | 4 | 18.0 |
| Last year | 2,233 | 2.8% | 72 | 2,070 | 4 | 18.0 |
| All time | 2,233 | 2.8% | 72 | 2,070 | 4 | 18.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,170 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

164 sessions.

**Ran to an end without a report:** 51 of 164 sessions whose last run the core recorded as `completed` — 31.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**323,910,039 tokens** over 209 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.3% of that prompt was served from cache**, over the 208 of 209 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 820,232 | 4,071,560 | 10,453,945 | 11,126,683 | 323,910,039 |
| messages per session | 147 | 228 | 473 | 509 | 23,822 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 57 | 34.8% |
| `engineer` | 50 | 30.5% |
| `atomaton` | 48 | 29.3% |
| `designer` | 8 | 4.9% |
| `architect` | 1 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,439 | 124 | 86 | 3.6% |
| `read` | 1,877 | 27 | 0 | 1.4% |
| `grep` | 672 | 12 | 0 | 1.8% |
| `edit` | 577 | 12 | 0 | 2.1% |
| `fetch` | 408 | 59 | 0 | 14.5% |
| `write` | 193 | 4 | 0 | 2.1% |
| `commit_and_push` | 137 | 10 | 0 | 7.3% |
| `get_check_runs` | 136 | 4 | 0 | 2.9% |
| `check_merge_readiness` | 127 | 0 | 0 | 0% |
| `get_pr` | 119 | 0 | 0 | 0% |
| `list` | 105 | 3 | 0 | 2.9% |
| `glob` | 93 | 1 | 0 | 1.1% |
| `get_issue` | 92 | 0 | 0 | 0% |
| `load_skill` | 91 | 0 | 0 | 0% |
| `create_pr` | 90 | 4 | 0 | 4.4% |
| `get_issue_comments` | 81 | 0 | 0 | 0% |
| `get_pr_diff` | 65 | 0 | 0 | 0% |
| `get_pr_reviews` | 65 | 0 | 0 | 0% |
| `get_branch` | 62 | 0 | 0 | 0% |
| `merge_pr` | 52 | 0 | 0 | 0% |
| `create_sub_issue` | 51 | 1 | 0 | 2% |
| `update_pr` | 49 | 4 | 0 | 8.2% |
| `publish_draft` | 41 | 0 | 0 | 0% |
| `request_close_issue` | 40 | 1 | 0 | 2.5% |
| `launch_sub_agent` | 39 | 0 | 0 | 0% |
| `list_pr_review_comments` | 36 | 0 | 0 | 0% |
| `search_issues` | 26 | 0 | 0 | 0% |
| `list_prs` | 15 | 0 | 0 | 0% |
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
| `other` | 2,382 | 69.3% |
| `edit` | 425 | 12.4% |
| `search` | 353 | 10.3% |
| `open` | 180 | 5.2% |
| `verify` | 99 | 2.9% |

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

253 sessions.

**Ran to an end without a report:** 67 of 244 sessions whose last run the core recorded as `completed` — 27.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**439,528,274 tokens** over 287 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.9% of that prompt was served from cache**, over the 286 of 287 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 848,740 | 3,707,772 | 10,453,945 | 11,126,683 | 439,528,274 |
| messages per session | 129 | 221 | 388 | 509 | 33,260 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 88 | 34.8% |
| `reviewer` | 88 | 34.8% |
| `atomaton` | 65 | 25.7% |
| `designer` | 11 | 4.3% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,473 | 209 | 117 | 3.8% |
| `read` | 2,874 | 41 | 0 | 1.4% |
| `grep` | 958 | 13 | 2 | 1.4% |
| `edit` | 765 | 12 | 0 | 1.6% |
| `fetch` | 532 | 72 | 0 | 13.5% |
| `write` | 487 | 7 | 0 | 1.4% |
| `get_check_runs` | 209 | 6 | 0 | 2.9% |
| `commit_and_push` | 189 | 14 | 0 | 7.4% |
| `get_pr` | 186 | 0 | 0 | 0% |
| `check_merge_readiness` | 174 | 0 | 0 | 0% |
| `list` | 171 | 3 | 0 | 1.8% |
| `get_issue` | 158 | 0 | 0 | 0% |
| `load_skill` | 155 | 0 | 0 | 0% |
| `glob` | 144 | 1 | 0 | 0.7% |
| `get_issue_comments` | 131 | 0 | 0 | 0% |
| `create_pr` | 122 | 5 | 0 | 4.1% |
| `get_pr_diff` | 118 | 0 | 0 | 0% |
| `get_pr_reviews` | 106 | 0 | 0 | 0% |
| `get_branch` | 105 | 0 | 0 | 0% |
| `merge_pr` | 85 | 0 | 0 | 0% |
| `create_sub_issue` | 71 | 2 | 0 | 2.8% |
| `list_pr_review_comments` | 69 | 0 | 0 | 0% |
| `request_close_issue` | 66 | 1 | 0 | 1.5% |
| `update_pr` | 56 | 5 | 0 | 8.9% |
| `launch_sub_agent` | 52 | 0 | 0 | 0% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 33 | 0 | 0 | 0% |
| `list_prs` | 29 | 0 | 0 | 0% |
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
| `other` | 3,746 | 68.4% |
| `edit` | 995 | 18.2% |
| `search` | 386 | 7.1% |
| `open` | 213 | 3.9% |
| `verify` | 133 | 2.4% |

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

253 sessions.

**Ran to an end without a report:** 67 of 244 sessions whose last run the core recorded as `completed` — 27.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**439,528,274 tokens** over 287 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.9% of that prompt was served from cache**, over the 286 of 287 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 848,740 | 3,707,772 | 10,453,945 | 11,126,683 | 439,528,274 |
| messages per session | 129 | 221 | 388 | 509 | 33,260 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 88 | 34.8% |
| `reviewer` | 88 | 34.8% |
| `atomaton` | 65 | 25.7% |
| `designer` | 11 | 4.3% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,473 | 209 | 117 | 3.8% |
| `read` | 2,874 | 41 | 0 | 1.4% |
| `grep` | 958 | 13 | 2 | 1.4% |
| `edit` | 765 | 12 | 0 | 1.6% |
| `fetch` | 532 | 72 | 0 | 13.5% |
| `write` | 487 | 7 | 0 | 1.4% |
| `get_check_runs` | 209 | 6 | 0 | 2.9% |
| `commit_and_push` | 189 | 14 | 0 | 7.4% |
| `get_pr` | 186 | 0 | 0 | 0% |
| `check_merge_readiness` | 174 | 0 | 0 | 0% |
| `list` | 171 | 3 | 0 | 1.8% |
| `get_issue` | 158 | 0 | 0 | 0% |
| `load_skill` | 155 | 0 | 0 | 0% |
| `glob` | 144 | 1 | 0 | 0.7% |
| `get_issue_comments` | 131 | 0 | 0 | 0% |
| `create_pr` | 122 | 5 | 0 | 4.1% |
| `get_pr_diff` | 118 | 0 | 0 | 0% |
| `get_pr_reviews` | 106 | 0 | 0 | 0% |
| `get_branch` | 105 | 0 | 0 | 0% |
| `merge_pr` | 85 | 0 | 0 | 0% |
| `create_sub_issue` | 71 | 2 | 0 | 2.8% |
| `list_pr_review_comments` | 69 | 0 | 0 | 0% |
| `request_close_issue` | 66 | 1 | 0 | 1.5% |
| `update_pr` | 56 | 5 | 0 | 8.9% |
| `launch_sub_agent` | 52 | 0 | 0 | 0% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 33 | 0 | 0 | 0% |
| `list_prs` | 29 | 0 | 0 | 0% |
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
| `other` | 3,746 | 68.4% |
| `edit` | 995 | 18.2% |
| `search` | 386 | 7.1% |
| `open` | 213 | 3.9% |
| `verify` | 133 | 2.4% |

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

265 sessions.

**Ran to an end without a report:** 67 of 244 sessions whose last run the core recorded as `completed` — 27.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 12 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**439,528,274 tokens** over 287 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.9% of that prompt was served from cache**, over the 286 of 287 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 848,740 | 3,707,772 | 10,453,945 | 11,126,683 | 439,528,274 |
| messages per session | 124 | 220 | 388 | 509 | 33,321 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 99 | 37.4% |
| `reviewer` | 88 | 33.2% |
| `atomaton` | 65 | 24.5% |
| `designer` | 12 | 4.5% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,473 | 209 | 117 | 3.8% |
| `read` | 2,874 | 41 | 0 | 1.4% |
| `grep` | 958 | 13 | 2 | 1.4% |
| `edit` | 765 | 12 | 0 | 1.6% |
| `fetch` | 532 | 72 | 0 | 13.5% |
| `write` | 487 | 7 | 0 | 1.4% |
| `get_check_runs` | 209 | 6 | 0 | 2.9% |
| `commit_and_push` | 189 | 14 | 0 | 7.4% |
| `get_pr` | 186 | 0 | 0 | 0% |
| `check_merge_readiness` | 174 | 0 | 0 | 0% |
| `list` | 171 | 3 | 0 | 1.8% |
| `get_issue` | 158 | 0 | 0 | 0% |
| `load_skill` | 155 | 0 | 0 | 0% |
| `glob` | 144 | 1 | 0 | 0.7% |
| `get_issue_comments` | 131 | 0 | 0 | 0% |
| `create_pr` | 122 | 5 | 0 | 4.1% |
| `get_pr_diff` | 118 | 0 | 0 | 0% |
| `get_pr_reviews` | 106 | 0 | 0 | 0% |
| `get_branch` | 105 | 0 | 0 | 0% |
| `merge_pr` | 85 | 0 | 0 | 0% |
| `create_sub_issue` | 71 | 2 | 0 | 2.8% |
| `list_pr_review_comments` | 69 | 0 | 0 | 0% |
| `request_close_issue` | 66 | 1 | 0 | 1.5% |
| `update_pr` | 56 | 5 | 0 | 8.9% |
| `launch_sub_agent` | 52 | 0 | 0 | 0% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 33 | 0 | 0 | 0% |
| `list_prs` | 29 | 0 | 0 | 0% |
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
| `other` | 3,746 | 68.4% |
| `edit` | 995 | 18.2% |
| `search` | 386 | 7.1% |
| `open` | 213 | 3.9% |
| `verify` | 133 | 2.4% |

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
