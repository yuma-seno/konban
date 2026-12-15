# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-15.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,435 | 1.5% | 72 | 1,848 | 4 | 16.8 |
| Last 30 days | 2,246 | 2.8% | 72 | 2,070 | 4 | 18.0 |
| Last year | 2,246 | 2.8% | 72 | 2,070 | 4 | 18.0 |
| All time | 2,246 | 2.8% | 72 | 2,070 | 4 | 18.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,183 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

169 sessions.

**Ran to an end without a report:** 53 of 169 sessions whose last run the core recorded as `completed` — 31.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**330,141,996 tokens** over 213 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.4% of that prompt was served from cache**, over the 212 of 213 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 848,740 | 3,739,363 | 10,453,945 | 11,126,683 | 330,141,996 |
| messages per session | 142 | 237 | 535 | 604 | 24,839 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 59 | 34.9% |
| `engineer` | 51 | 30.2% |
| `atomaton` | 50 | 29.6% |
| `designer` | 8 | 4.7% |
| `architect` | 1 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,762 | 135 | 93 | 3.6% |
| `read` | 1,950 | 27 | 0 | 1.4% |
| `grep` | 710 | 13 | 0 | 1.8% |
| `edit` | 586 | 12 | 0 | 2% |
| `fetch` | 413 | 59 | 0 | 14.3% |
| `write` | 197 | 4 | 0 | 2% |
| `get_check_runs` | 148 | 5 | 0 | 3.4% |
| `commit_and_push` | 139 | 10 | 0 | 7.2% |
| `check_merge_readiness` | 131 | 0 | 0 | 0% |
| `get_pr` | 123 | 0 | 0 | 0% |
| `list` | 108 | 4 | 0 | 3.7% |
| `glob` | 98 | 1 | 0 | 1% |
| `get_issue` | 95 | 0 | 0 | 0% |
| `create_pr` | 93 | 4 | 0 | 4.3% |
| `load_skill` | 93 | 0 | 0 | 0% |
| `get_issue_comments` | 84 | 0 | 0 | 0% |
| `get_branch` | 67 | 0 | 0 | 0% |
| `get_pr_diff` | 67 | 0 | 0 | 0% |
| `get_pr_reviews` | 67 | 0 | 0 | 0% |
| `merge_pr` | 55 | 0 | 0 | 0% |
| `create_sub_issue` | 54 | 1 | 0 | 1.9% |
| `update_pr` | 50 | 4 | 0 | 8% |
| `request_close_issue` | 44 | 1 | 0 | 2.3% |
| `launch_sub_agent` | 41 | 0 | 0 | 0% |
| `publish_draft` | 41 | 0 | 0 | 0% |
| `list_pr_review_comments` | 37 | 0 | 0 | 0% |
| `search_issues` | 26 | 0 | 0 | 0% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `delegate_large` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `search_remote_code` | 11 | 5 | 0 | 45.5% |
| `delegate` | 9 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `sync_branch` | 9 | 5 | 0 | 55.6% |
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
| `other` | 2,469 | 65.6% |
| `search` | 529 | 14.1% |
| `edit` | 442 | 11.7% |
| `open` | 218 | 5.8% |
| `verify` | 104 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 74 | 79.6% |
| `web-search` | 7 | 7.5% |
| `vector-design` | 3 | 3.2% |
| `environment` | 2 | 2.2% |
| `invariant-shape` | 2 | 2.2% |
| `visual-design` | 2 | 2.2% |
| `gh-actions-surface` | 1 | 1.1% |
| `pipeline-setup` | 1 | 1.1% |
| `secrets-in-a-check` | 1 | 1.1% |

## Last 30 days

258 sessions.

**Ran to an end without a report:** 69 of 249 sessions whose last run the core recorded as `completed` — 27.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**445,760,231 tokens** over 291 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91% of that prompt was served from cache**, over the 290 of 291 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 862,441 | 3,588,949 | 10,453,945 | 11,126,683 | 445,760,231 |
| messages per session | 128 | 221 | 473 | 604 | 34,277 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 90 | 34.9% |
| `engineer` | 89 | 34.5% |
| `atomaton` | 67 | 26% |
| `designer` | 11 | 4.3% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,796 | 220 | 124 | 3.8% |
| `read` | 2,947 | 41 | 0 | 1.4% |
| `grep` | 996 | 14 | 2 | 1.4% |
| `edit` | 774 | 12 | 0 | 1.6% |
| `fetch` | 537 | 72 | 0 | 13.4% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 221 | 7 | 0 | 3.2% |
| `commit_and_push` | 191 | 14 | 0 | 7.3% |
| `get_pr` | 190 | 0 | 0 | 0% |
| `check_merge_readiness` | 178 | 0 | 0 | 0% |
| `list` | 174 | 4 | 0 | 2.3% |
| `get_issue` | 161 | 0 | 0 | 0% |
| `load_skill` | 157 | 0 | 0 | 0% |
| `glob` | 149 | 1 | 0 | 0.7% |
| `get_issue_comments` | 134 | 0 | 0 | 0% |
| `create_pr` | 125 | 5 | 0 | 4% |
| `get_pr_diff` | 120 | 0 | 0 | 0% |
| `get_branch` | 110 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 88 | 0 | 0 | 0% |
| `create_sub_issue` | 74 | 2 | 0 | 2.7% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `request_close_issue` | 70 | 1 | 0 | 1.4% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
| `launch_sub_agent` | 54 | 0 | 0 | 0% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 33 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 16 | 0 | 0 | 0% |
| `search_remote_code` | 14 | 6 | 0 | 42.9% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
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
| `other` | 3,833 | 66.1% |
| `edit` | 1,012 | 17.5% |
| `search` | 562 | 9.7% |
| `open` | 251 | 4.3% |
| `verify` | 138 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 132 | 84.1% |
| `web-search` | 8 | 5.1% |
| `vector-design` | 6 | 3.8% |
| `pipeline-setup` | 3 | 1.9% |
| `environment` | 2 | 1.3% |
| `invariant-shape` | 2 | 1.3% |
| `visual-design` | 2 | 1.3% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## Last year

258 sessions.

**Ran to an end without a report:** 69 of 249 sessions whose last run the core recorded as `completed` — 27.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**445,760,231 tokens** over 291 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91% of that prompt was served from cache**, over the 290 of 291 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 862,441 | 3,588,949 | 10,453,945 | 11,126,683 | 445,760,231 |
| messages per session | 128 | 221 | 473 | 604 | 34,277 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 90 | 34.9% |
| `engineer` | 89 | 34.5% |
| `atomaton` | 67 | 26% |
| `designer` | 11 | 4.3% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,796 | 220 | 124 | 3.8% |
| `read` | 2,947 | 41 | 0 | 1.4% |
| `grep` | 996 | 14 | 2 | 1.4% |
| `edit` | 774 | 12 | 0 | 1.6% |
| `fetch` | 537 | 72 | 0 | 13.4% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 221 | 7 | 0 | 3.2% |
| `commit_and_push` | 191 | 14 | 0 | 7.3% |
| `get_pr` | 190 | 0 | 0 | 0% |
| `check_merge_readiness` | 178 | 0 | 0 | 0% |
| `list` | 174 | 4 | 0 | 2.3% |
| `get_issue` | 161 | 0 | 0 | 0% |
| `load_skill` | 157 | 0 | 0 | 0% |
| `glob` | 149 | 1 | 0 | 0.7% |
| `get_issue_comments` | 134 | 0 | 0 | 0% |
| `create_pr` | 125 | 5 | 0 | 4% |
| `get_pr_diff` | 120 | 0 | 0 | 0% |
| `get_branch` | 110 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 88 | 0 | 0 | 0% |
| `create_sub_issue` | 74 | 2 | 0 | 2.7% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `request_close_issue` | 70 | 1 | 0 | 1.4% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
| `launch_sub_agent` | 54 | 0 | 0 | 0% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 33 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 16 | 0 | 0 | 0% |
| `search_remote_code` | 14 | 6 | 0 | 42.9% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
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
| `other` | 3,833 | 66.1% |
| `edit` | 1,012 | 17.5% |
| `search` | 562 | 9.7% |
| `open` | 251 | 4.3% |
| `verify` | 138 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 132 | 84.1% |
| `web-search` | 8 | 5.1% |
| `vector-design` | 6 | 3.8% |
| `pipeline-setup` | 3 | 1.9% |
| `environment` | 2 | 1.3% |
| `invariant-shape` | 2 | 1.3% |
| `visual-design` | 2 | 1.3% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## All time

270 sessions.

**Ran to an end without a report:** 69 of 249 sessions whose last run the core recorded as `completed` — 27.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 12 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**445,760,231 tokens** over 291 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91% of that prompt was served from cache**, over the 290 of 291 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 862,441 | 3,588,949 | 10,453,945 | 11,126,683 | 445,760,231 |
| messages per session | 124 | 221 | 473 | 604 | 34,338 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 100 | 37% |
| `reviewer` | 90 | 33.3% |
| `atomaton` | 67 | 24.8% |
| `designer` | 12 | 4.4% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,796 | 220 | 124 | 3.8% |
| `read` | 2,947 | 41 | 0 | 1.4% |
| `grep` | 996 | 14 | 2 | 1.4% |
| `edit` | 774 | 12 | 0 | 1.6% |
| `fetch` | 537 | 72 | 0 | 13.4% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 221 | 7 | 0 | 3.2% |
| `commit_and_push` | 191 | 14 | 0 | 7.3% |
| `get_pr` | 190 | 0 | 0 | 0% |
| `check_merge_readiness` | 178 | 0 | 0 | 0% |
| `list` | 174 | 4 | 0 | 2.3% |
| `get_issue` | 161 | 0 | 0 | 0% |
| `load_skill` | 157 | 0 | 0 | 0% |
| `glob` | 149 | 1 | 0 | 0.7% |
| `get_issue_comments` | 134 | 0 | 0 | 0% |
| `create_pr` | 125 | 5 | 0 | 4% |
| `get_pr_diff` | 120 | 0 | 0 | 0% |
| `get_branch` | 110 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 88 | 0 | 0 | 0% |
| `create_sub_issue` | 74 | 2 | 0 | 2.7% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `request_close_issue` | 70 | 1 | 0 | 1.4% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
| `launch_sub_agent` | 54 | 0 | 0 | 0% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 33 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 16 | 0 | 0 | 0% |
| `search_remote_code` | 14 | 6 | 0 | 42.9% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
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
| `other` | 3,833 | 66.1% |
| `edit` | 1,012 | 17.5% |
| `search` | 562 | 9.7% |
| `open` | 251 | 4.3% |
| `verify` | 138 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 132 | 84.1% |
| `web-search` | 8 | 5.1% |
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
