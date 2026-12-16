# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-16.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 796 | 0.3% | 76 | 1,734 | 5 | 13.2 |
| Last 30 days | 2,279 | 2.8% | 72 | 2,070 | 4 | 18.0 |
| Last year | 2,279 | 2.8% | 72 | 2,070 | 4 | 18.0 |
| All time | 2,279 | 2.8% | 72 | 2,070 | 4 | 18.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,216 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

151 sessions.

**Ran to an end without a report:** 45 of 151 sessions whose last run the core recorded as `completed` — 29.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**297,700,316 tokens** over 179 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 178 of 179 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 862,441 | 4,151,616 | 10,526,878 | 11,126,683 | 297,700,316 |
| messages per session | 138 | 237 | 535 | 620 | 21,158 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 54 | 35.8% |
| `engineer` | 46 | 30.5% |
| `atomaton` | 41 | 27.2% |
| `designer` | 8 | 5.3% |
| `architect` | 2 | 1.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,302 | 118 | 74 | 3.6% |
| `read` | 1,724 | 24 | 0 | 1.4% |
| `grep` | 620 | 13 | 0 | 2.1% |
| `edit` | 491 | 10 | 0 | 2% |
| `fetch` | 244 | 31 | 0 | 12.7% |
| `write` | 158 | 1 | 0 | 0.6% |
| `get_check_runs` | 133 | 5 | 0 | 3.8% |
| `commit_and_push` | 117 | 7 | 0 | 6% |
| `check_merge_readiness` | 112 | 0 | 0 | 0% |
| `list` | 94 | 4 | 0 | 4.3% |
| `get_pr` | 92 | 0 | 0 | 0% |
| `glob` | 80 | 1 | 0 | 1.3% |
| `load_skill` | 73 | 0 | 0 | 0% |
| `create_pr` | 72 | 6 | 0 | 8.3% |
| `get_issue` | 68 | 0 | 0 | 0% |
| `get_issue_comments` | 62 | 0 | 0 | 0% |
| `get_pr_diff` | 59 | 0 | 0 | 0% |
| `get_branch` | 53 | 0 | 0 | 0% |
| `request_close_issue` | 46 | 1 | 0 | 2.2% |
| `update_pr` | 45 | 4 | 0 | 8.9% |
| `get_pr_reviews` | 44 | 0 | 0 | 0% |
| `merge_pr` | 42 | 0 | 0 | 0% |
| `publish_draft` | 38 | 0 | 0 | 0% |
| `create_sub_issue` | 30 | 1 | 0 | 3.3% |
| `search_issues` | 21 | 0 | 0 | 0% |
| `launch_sub_agent` | 20 | 0 | 0 | 0% |
| `list_pr_review_comments` | 19 | 0 | 0 | 0% |
| `list_prs` | 15 | 0 | 0 | 0% |
| `delegate_readonly` | 13 | 0 | 0 | 0% |
| `sync_branch` | 11 | 5 | 0 | 45.5% |
| `merge_base_into_branch` | 10 | 1 | 0 | 10% |
| `search_remote_code` | 6 | 3 | 0 | 50% |
| `list_issues` | 5 | 0 | 0 | 0% |
| `delegate` | 4 | 0 | 0 | 0% |
| `delegate_large` | 4 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `create_root_issue` | 3 | 0 | 0 | 0% |
| `search_code` | 3 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,037 | 61.7% |
| `search` | 559 | 16.9% |
| `edit` | 412 | 12.5% |
| `open` | 199 | 6% |
| `verify` | 95 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 61 | 83.6% |
| `vector-design` | 3 | 4.1% |
| `invariant-shape` | 2 | 2.7% |
| `visual-design` | 2 | 2.7% |
| `web-search` | 2 | 2.7% |
| `environment` | 1 | 1.4% |
| `gh-actions-surface` | 1 | 1.4% |
| `pipeline-setup` | 1 | 1.4% |

## Last 30 days

272 sessions.

**Ran to an end without a report:** 69 of 263 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**449,808,532 tokens** over 304 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 303 of 304 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 818,296 | 3,558,343 | 9,636,881 | 11,126,683 | 449,808,532 |
| messages per session | 127 | 221 | 473 | 620 | 35,103 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 96 | 35.3% |
| `engineer` | 93 | 34.2% |
| `atomaton` | 70 | 25.7% |
| `designer` | 11 | 4% |
| `architect` | 2 | 0.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,013 | 229 | 131 | 3.8% |
| `read` | 2,968 | 41 | 0 | 1.4% |
| `grep` | 1,006 | 15 | 2 | 1.5% |
| `edit` | 777 | 12 | 0 | 1.5% |
| `fetch` | 543 | 72 | 0 | 13.3% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 230 | 7 | 0 | 3% |
| `commit_and_push` | 198 | 14 | 0 | 7.1% |
| `get_pr` | 197 | 0 | 0 | 0% |
| `check_merge_readiness` | 186 | 0 | 0 | 0% |
| `list` | 176 | 4 | 0 | 2.3% |
| `get_issue` | 164 | 0 | 0 | 0% |
| `load_skill` | 160 | 0 | 0 | 0% |
| `glob` | 151 | 1 | 0 | 0.7% |
| `get_issue_comments` | 137 | 0 | 0 | 0% |
| `create_pr` | 134 | 7 | 0 | 5.2% |
| `get_pr_diff` | 121 | 0 | 0 | 0% |
| `get_branch` | 111 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 92 | 0 | 0 | 0% |
| `request_close_issue` | 79 | 1 | 0 | 1.3% |
| `create_sub_issue` | 78 | 2 | 0 | 2.6% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
| `launch_sub_agent` | 56 | 0 | 0 | 0% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 34 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 20 | 0 | 0 | 0% |
| `search_remote_code` | 14 | 6 | 0 | 42.9% |
| `sync_branch` | 14 | 7 | 0 | 50% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `delegate` | 11 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `delegate_readonly_large` | 8 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,895 | 64.8% |
| `edit` | 1,033 | 17.2% |
| `search` | 668 | 11.1% |
| `open` | 275 | 4.6% |
| `verify` | 142 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 135 | 84.4% |
| `web-search` | 8 | 5% |
| `vector-design` | 6 | 3.8% |
| `pipeline-setup` | 3 | 1.9% |
| `environment` | 2 | 1.3% |
| `invariant-shape` | 2 | 1.3% |
| `visual-design` | 2 | 1.3% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## Last year

272 sessions.

**Ran to an end without a report:** 69 of 263 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**449,808,532 tokens** over 304 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 303 of 304 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 818,296 | 3,558,343 | 9,636,881 | 11,126,683 | 449,808,532 |
| messages per session | 127 | 221 | 473 | 620 | 35,103 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 96 | 35.3% |
| `engineer` | 93 | 34.2% |
| `atomaton` | 70 | 25.7% |
| `designer` | 11 | 4% |
| `architect` | 2 | 0.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,013 | 229 | 131 | 3.8% |
| `read` | 2,968 | 41 | 0 | 1.4% |
| `grep` | 1,006 | 15 | 2 | 1.5% |
| `edit` | 777 | 12 | 0 | 1.5% |
| `fetch` | 543 | 72 | 0 | 13.3% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 230 | 7 | 0 | 3% |
| `commit_and_push` | 198 | 14 | 0 | 7.1% |
| `get_pr` | 197 | 0 | 0 | 0% |
| `check_merge_readiness` | 186 | 0 | 0 | 0% |
| `list` | 176 | 4 | 0 | 2.3% |
| `get_issue` | 164 | 0 | 0 | 0% |
| `load_skill` | 160 | 0 | 0 | 0% |
| `glob` | 151 | 1 | 0 | 0.7% |
| `get_issue_comments` | 137 | 0 | 0 | 0% |
| `create_pr` | 134 | 7 | 0 | 5.2% |
| `get_pr_diff` | 121 | 0 | 0 | 0% |
| `get_branch` | 111 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 92 | 0 | 0 | 0% |
| `request_close_issue` | 79 | 1 | 0 | 1.3% |
| `create_sub_issue` | 78 | 2 | 0 | 2.6% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
| `launch_sub_agent` | 56 | 0 | 0 | 0% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 34 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 20 | 0 | 0 | 0% |
| `search_remote_code` | 14 | 6 | 0 | 42.9% |
| `sync_branch` | 14 | 7 | 0 | 50% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `delegate` | 11 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `delegate_readonly_large` | 8 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,895 | 64.8% |
| `edit` | 1,033 | 17.2% |
| `search` | 668 | 11.1% |
| `open` | 275 | 4.6% |
| `verify` | 142 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 135 | 84.4% |
| `web-search` | 8 | 5% |
| `vector-design` | 6 | 3.8% |
| `pipeline-setup` | 3 | 1.9% |
| `environment` | 2 | 1.3% |
| `invariant-shape` | 2 | 1.3% |
| `visual-design` | 2 | 1.3% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## All time

284 sessions.

**Ran to an end without a report:** 69 of 263 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 12 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**449,808,532 tokens** over 304 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 303 of 304 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 818,296 | 3,558,343 | 9,636,881 | 11,126,683 | 449,808,532 |
| messages per session | 120 | 221 | 473 | 620 | 35,164 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 104 | 36.6% |
| `reviewer` | 96 | 33.8% |
| `atomaton` | 70 | 24.6% |
| `designer` | 12 | 4.2% |
| `architect` | 2 | 0.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,013 | 229 | 131 | 3.8% |
| `read` | 2,968 | 41 | 0 | 1.4% |
| `grep` | 1,006 | 15 | 2 | 1.5% |
| `edit` | 777 | 12 | 0 | 1.5% |
| `fetch` | 543 | 72 | 0 | 13.3% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 230 | 7 | 0 | 3% |
| `commit_and_push` | 198 | 14 | 0 | 7.1% |
| `get_pr` | 197 | 0 | 0 | 0% |
| `check_merge_readiness` | 186 | 0 | 0 | 0% |
| `list` | 176 | 4 | 0 | 2.3% |
| `get_issue` | 164 | 0 | 0 | 0% |
| `load_skill` | 160 | 0 | 0 | 0% |
| `glob` | 151 | 1 | 0 | 0.7% |
| `get_issue_comments` | 137 | 0 | 0 | 0% |
| `create_pr` | 134 | 7 | 0 | 5.2% |
| `get_pr_diff` | 121 | 0 | 0 | 0% |
| `get_branch` | 111 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 92 | 0 | 0 | 0% |
| `request_close_issue` | 79 | 1 | 0 | 1.3% |
| `create_sub_issue` | 78 | 2 | 0 | 2.6% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
| `launch_sub_agent` | 56 | 0 | 0 | 0% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 34 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 20 | 0 | 0 | 0% |
| `search_remote_code` | 14 | 6 | 0 | 42.9% |
| `sync_branch` | 14 | 7 | 0 | 50% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `delegate` | 11 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `delegate_readonly_large` | 8 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,895 | 64.8% |
| `edit` | 1,033 | 17.2% |
| `search` | 668 | 11.1% |
| `open` | 275 | 4.6% |
| `verify` | 142 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 135 | 84.4% |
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
