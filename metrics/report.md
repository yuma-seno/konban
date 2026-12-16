# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-16.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,293 | 1.7% | 71 | 1,848 | 4 | 15.5 |
| Last 30 days | 2,267 | 2.8% | 72 | 2,070 | 4 | 18.0 |
| Last year | 2,267 | 2.8% | 72 | 2,070 | 4 | 18.0 |
| All time | 2,267 | 2.8% | 72 | 2,070 | 4 | 18.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,204 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

166 sessions.

**Ran to an end without a report:** 54 of 166 sessions whose last run the core recorded as `completed` — 32.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**313,236,471 tokens** over 197 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.3% of that prompt was served from cache**, over the 196 of 197 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 848,740 | 4,081,485 | 10,526,878 | 11,126,683 | 313,236,471 |
| messages per session | 144 | 240 | 535 | 620 | 24,135 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 58 | 34.9% |
| `engineer` | 52 | 31.3% |
| `atomaton` | 47 | 28.3% |
| `designer` | 8 | 4.8% |
| `architect` | 1 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,746 | 131 | 90 | 3.5% |
| `read` | 1,883 | 25 | 0 | 1.3% |
| `grep` | 670 | 13 | 0 | 1.9% |
| `edit` | 570 | 12 | 0 | 2.1% |
| `fetch` | 317 | 37 | 0 | 11.7% |
| `write` | 178 | 4 | 0 | 2.2% |
| `get_check_runs` | 142 | 5 | 0 | 3.5% |
| `commit_and_push` | 133 | 8 | 0 | 6% |
| `check_merge_readiness` | 123 | 0 | 0 | 0% |
| `get_pr` | 113 | 0 | 0 | 0% |
| `list` | 98 | 4 | 0 | 4.1% |
| `create_pr` | 95 | 6 | 0 | 6.3% |
| `glob` | 93 | 1 | 0 | 1.1% |
| `get_issue` | 89 | 0 | 0 | 0% |
| `load_skill` | 83 | 0 | 0 | 0% |
| `get_issue_comments` | 80 | 0 | 0 | 0% |
| `get_branch` | 64 | 0 | 0 | 0% |
| `get_pr_diff` | 62 | 0 | 0 | 0% |
| `get_pr_reviews` | 60 | 0 | 0 | 0% |
| `create_sub_issue` | 56 | 1 | 0 | 1.8% |
| `merge_pr` | 52 | 0 | 0 | 0% |
| `update_pr` | 47 | 4 | 0 | 8.5% |
| `request_close_issue` | 46 | 1 | 0 | 2.2% |
| `launch_sub_agent` | 42 | 0 | 0 | 0% |
| `publish_draft` | 38 | 0 | 0 | 0% |
| `list_pr_review_comments` | 31 | 0 | 0 | 0% |
| `search_issues` | 23 | 0 | 0 | 0% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `search_remote_code` | 11 | 5 | 0 | 45.5% |
| `sync_branch` | 11 | 5 | 0 | 45.5% |
| `merge_base_into_branch` | 10 | 1 | 0 | 10% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `delegate` | 4 | 0 | 0 | 0% |
| `delegate_large` | 4 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `create_root_issue` | 3 | 0 | 0 | 0% |
| `delegate_readonly_large` | 3 | 0 | 0 | 0% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,370 | 63.3% |
| `search` | 610 | 16.3% |
| `edit` | 438 | 11.7% |
| `open` | 226 | 6% |
| `verify` | 102 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 66 | 79.5% |
| `web-search` | 5 | 6% |
| `vector-design` | 3 | 3.6% |
| `environment` | 2 | 2.4% |
| `invariant-shape` | 2 | 2.4% |
| `visual-design` | 2 | 2.4% |
| `gh-actions-surface` | 1 | 1.2% |
| `pipeline-setup` | 1 | 1.2% |
| `secrets-in-a-check` | 1 | 1.2% |

## Last 30 days

268 sessions.

**Ran to an end without a report:** 72 of 259 sessions whose last run the core recorded as `completed` — 27.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**448,069,257 tokens** over 298 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 297 of 298 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 820,232 | 3,588,949 | 10,453,945 | 11,126,683 | 448,069,257 |
| messages per session | 128 | 221 | 473 | 620 | 34,952 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 93 | 34.7% |
| `reviewer` | 93 | 34.7% |
| `atomaton` | 70 | 26.1% |
| `designer` | 11 | 4.1% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,008 | 228 | 131 | 3.8% |
| `read` | 2,964 | 41 | 0 | 1.4% |
| `grep` | 1,001 | 15 | 2 | 1.5% |
| `edit` | 777 | 12 | 0 | 1.5% |
| `fetch` | 542 | 72 | 0 | 13.3% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 227 | 7 | 0 | 3.1% |
| `commit_and_push` | 197 | 14 | 0 | 7.1% |
| `get_pr` | 193 | 0 | 0 | 0% |
| `check_merge_readiness` | 182 | 0 | 0 | 0% |
| `list` | 175 | 4 | 0 | 2.3% |
| `get_issue` | 164 | 0 | 0 | 0% |
| `load_skill` | 159 | 0 | 0 | 0% |
| `glob` | 150 | 1 | 0 | 0.7% |
| `get_issue_comments` | 137 | 0 | 0 | 0% |
| `create_pr` | 132 | 7 | 0 | 5.3% |
| `get_pr_diff` | 120 | 0 | 0 | 0% |
| `get_branch` | 111 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 90 | 0 | 0 | 0% |
| `create_sub_issue` | 78 | 2 | 0 | 2.6% |
| `request_close_issue` | 75 | 1 | 0 | 1.3% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
| `launch_sub_agent` | 56 | 0 | 0 | 0% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 33 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 16 | 0 | 0 | 0% |
| `search_remote_code` | 14 | 6 | 0 | 42.9% |
| `sync_branch` | 14 | 7 | 0 | 50% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `delegate` | 11 | 0 | 0 | 0% |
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
| `other` | 3,891 | 64.8% |
| `edit` | 1,032 | 17.2% |
| `search` | 668 | 11.1% |
| `open` | 275 | 4.6% |
| `verify` | 142 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 134 | 84.3% |
| `web-search` | 8 | 5% |
| `vector-design` | 6 | 3.8% |
| `pipeline-setup` | 3 | 1.9% |
| `environment` | 2 | 1.3% |
| `invariant-shape` | 2 | 1.3% |
| `visual-design` | 2 | 1.3% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## Last year

268 sessions.

**Ran to an end without a report:** 72 of 259 sessions whose last run the core recorded as `completed` — 27.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**448,069,257 tokens** over 298 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 297 of 298 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 820,232 | 3,588,949 | 10,453,945 | 11,126,683 | 448,069,257 |
| messages per session | 128 | 221 | 473 | 620 | 34,952 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 93 | 34.7% |
| `reviewer` | 93 | 34.7% |
| `atomaton` | 70 | 26.1% |
| `designer` | 11 | 4.1% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,008 | 228 | 131 | 3.8% |
| `read` | 2,964 | 41 | 0 | 1.4% |
| `grep` | 1,001 | 15 | 2 | 1.5% |
| `edit` | 777 | 12 | 0 | 1.5% |
| `fetch` | 542 | 72 | 0 | 13.3% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 227 | 7 | 0 | 3.1% |
| `commit_and_push` | 197 | 14 | 0 | 7.1% |
| `get_pr` | 193 | 0 | 0 | 0% |
| `check_merge_readiness` | 182 | 0 | 0 | 0% |
| `list` | 175 | 4 | 0 | 2.3% |
| `get_issue` | 164 | 0 | 0 | 0% |
| `load_skill` | 159 | 0 | 0 | 0% |
| `glob` | 150 | 1 | 0 | 0.7% |
| `get_issue_comments` | 137 | 0 | 0 | 0% |
| `create_pr` | 132 | 7 | 0 | 5.3% |
| `get_pr_diff` | 120 | 0 | 0 | 0% |
| `get_branch` | 111 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 90 | 0 | 0 | 0% |
| `create_sub_issue` | 78 | 2 | 0 | 2.6% |
| `request_close_issue` | 75 | 1 | 0 | 1.3% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
| `launch_sub_agent` | 56 | 0 | 0 | 0% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 33 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 16 | 0 | 0 | 0% |
| `search_remote_code` | 14 | 6 | 0 | 42.9% |
| `sync_branch` | 14 | 7 | 0 | 50% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `delegate` | 11 | 0 | 0 | 0% |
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
| `other` | 3,891 | 64.8% |
| `edit` | 1,032 | 17.2% |
| `search` | 668 | 11.1% |
| `open` | 275 | 4.6% |
| `verify` | 142 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 134 | 84.3% |
| `web-search` | 8 | 5% |
| `vector-design` | 6 | 3.8% |
| `pipeline-setup` | 3 | 1.9% |
| `environment` | 2 | 1.3% |
| `invariant-shape` | 2 | 1.3% |
| `visual-design` | 2 | 1.3% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## All time

280 sessions.

**Ran to an end without a report:** 72 of 259 sessions whose last run the core recorded as `completed` — 27.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 12 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**448,069,257 tokens** over 298 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 297 of 298 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 820,232 | 3,588,949 | 10,453,945 | 11,126,683 | 448,069,257 |
| messages per session | 122 | 221 | 473 | 620 | 35,013 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 104 | 37.1% |
| `reviewer` | 93 | 33.2% |
| `atomaton` | 70 | 25% |
| `designer` | 12 | 4.3% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,008 | 228 | 131 | 3.8% |
| `read` | 2,964 | 41 | 0 | 1.4% |
| `grep` | 1,001 | 15 | 2 | 1.5% |
| `edit` | 777 | 12 | 0 | 1.5% |
| `fetch` | 542 | 72 | 0 | 13.3% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 227 | 7 | 0 | 3.1% |
| `commit_and_push` | 197 | 14 | 0 | 7.1% |
| `get_pr` | 193 | 0 | 0 | 0% |
| `check_merge_readiness` | 182 | 0 | 0 | 0% |
| `list` | 175 | 4 | 0 | 2.3% |
| `get_issue` | 164 | 0 | 0 | 0% |
| `load_skill` | 159 | 0 | 0 | 0% |
| `glob` | 150 | 1 | 0 | 0.7% |
| `get_issue_comments` | 137 | 0 | 0 | 0% |
| `create_pr` | 132 | 7 | 0 | 5.3% |
| `get_pr_diff` | 120 | 0 | 0 | 0% |
| `get_branch` | 111 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 90 | 0 | 0 | 0% |
| `create_sub_issue` | 78 | 2 | 0 | 2.6% |
| `request_close_issue` | 75 | 1 | 0 | 1.3% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
| `launch_sub_agent` | 56 | 0 | 0 | 0% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 33 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 16 | 0 | 0 | 0% |
| `search_remote_code` | 14 | 6 | 0 | 42.9% |
| `sync_branch` | 14 | 7 | 0 | 50% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `delegate` | 11 | 0 | 0 | 0% |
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
| `other` | 3,891 | 64.8% |
| `edit` | 1,032 | 17.2% |
| `search` | 668 | 11.1% |
| `open` | 275 | 4.6% |
| `verify` | 142 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 134 | 84.3% |
| `web-search` | 8 | 5% |
| `vector-design` | 6 | 3.8% |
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
