# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-13.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,842 | 1.9% | 71 | 1,848 | 3 | 18.0 |
| Last 30 days | 2,154 | 2.9% | 72 | 2,070 | 3 | 18.1 |
| Last year | 2,154 | 2.9% | 72 | 2,070 | 3 | 18.1 |
| All time | 2,154 | 2.9% | 72 | 2,070 | 3 | 18.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,091 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

194 sessions.

**Ran to an end without a report:** 50 of 189 sessions whose last run the core recorded as `completed` — 26.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**353,825,781 tokens** over 228 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.5% of that prompt was served from cache**, over the 227 of 228 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 848,740 | 3,739,363 | 10,453,945 | 11,126,683 | 353,825,781 |
| messages per session | 132 | 219 | 388 | 473 | 25,665 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 70 | 36.1% |
| `engineer` | 58 | 29.9% |
| `atomaton` | 54 | 27.8% |
| `designer` | 11 | 5.7% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,639 | 132 | 86 | 3.6% |
| `read` | 2,139 | 28 | 0 | 1.3% |
| `grep` | 696 | 8 | 2 | 1.1% |
| `edit` | 487 | 9 | 0 | 1.8% |
| `fetch` | 434 | 65 | 0 | 15% |
| `write` | 285 | 7 | 0 | 2.5% |
| `get_check_runs` | 168 | 4 | 0 | 2.4% |
| `get_pr` | 148 | 0 | 0 | 0% |
| `check_merge_readiness` | 143 | 0 | 0 | 0% |
| `commit_and_push` | 141 | 9 | 0 | 6.4% |
| `load_skill` | 121 | 0 | 0 | 0% |
| `get_issue` | 120 | 0 | 0 | 0% |
| `list` | 112 | 2 | 0 | 1.8% |
| `glob` | 102 | 0 | 0 | 0% |
| `create_pr` | 97 | 4 | 0 | 4.1% |
| `get_pr_diff` | 93 | 0 | 0 | 0% |
| `get_issue_comments` | 92 | 0 | 0 | 0% |
| `get_pr_reviews` | 86 | 0 | 0 | 0% |
| `get_branch` | 80 | 0 | 0 | 0% |
| `merge_pr` | 70 | 0 | 0 | 0% |
| `create_sub_issue` | 63 | 2 | 0 | 3.2% |
| `list_pr_review_comments` | 62 | 0 | 0 | 0% |
| `request_close_issue` | 48 | 1 | 0 | 2.1% |
| `launch_sub_agent` | 46 | 0 | 0 | 0% |
| `publish_draft` | 45 | 0 | 0 | 0% |
| `update_pr` | 42 | 3 | 0 | 7.1% |
| `search_issues` | 29 | 0 | 0 | 0% |
| `list_prs` | 18 | 0 | 0 | 0% |
| `delegate_readonly` | 13 | 0 | 0 | 0% |
| `search_remote_code` | 12 | 5 | 0 | 41.7% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `create_root_issue` | 10 | 0 | 0 | 0% |
| `sync_branch` | 9 | 5 | 0 | 55.6% |
| `delegate` | 8 | 0 | 0 | 0% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 6 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,552 | 70.1% |
| `edit` | 667 | 18.3% |
| `search` | 208 | 5.7% |
| `open` | 132 | 3.6% |
| `verify` | 80 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 98 | 81% |
| `web-search` | 8 | 6.6% |
| `vector-design` | 6 | 5% |
| `environment` | 2 | 1.7% |
| `invariant-shape` | 2 | 1.7% |
| `pipeline-setup` | 2 | 1.7% |
| `visual-design` | 2 | 1.7% |
| `secrets-in-a-check` | 1 | 0.8% |

## Last 30 days

217 sessions.

**Ran to an end without a report:** 52 of 208 sessions whose last run the core recorded as `completed` — 25%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**387,046,186 tokens** over 248 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 247 of 248 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 827,038 | 3,739,363 | 10,453,945 | 11,126,683 | 387,046,186 |
| messages per session | 129 | 219 | 352 | 473 | 28,494 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 74 | 34.1% |
| `engineer` | 73 | 33.6% |
| `atomaton` | 58 | 26.7% |
| `designer` | 11 | 5.1% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,468 | 183 | 97 | 4.1% |
| `read` | 2,298 | 31 | 0 | 1.3% |
| `grep` | 741 | 8 | 2 | 1.1% |
| `edit` | 546 | 9 | 0 | 1.6% |
| `fetch` | 483 | 65 | 0 | 13.5% |
| `write` | 456 | 7 | 0 | 1.5% |
| `get_check_runs` | 174 | 4 | 0 | 2.3% |
| `commit_and_push` | 159 | 11 | 0 | 6.9% |
| `get_pr` | 158 | 0 | 0 | 0% |
| `check_merge_readiness` | 147 | 0 | 0 | 0% |
| `load_skill` | 139 | 0 | 0 | 0% |
| `get_issue` | 138 | 0 | 0 | 0% |
| `list` | 128 | 2 | 0 | 1.6% |
| `glob` | 109 | 0 | 0 | 0% |
| `get_issue_comments` | 108 | 0 | 0 | 0% |
| `create_pr` | 102 | 4 | 0 | 3.9% |
| `get_pr_diff` | 99 | 0 | 0 | 0% |
| `get_branch` | 90 | 0 | 0 | 0% |
| `get_pr_reviews` | 90 | 0 | 0 | 0% |
| `merge_pr` | 74 | 0 | 0 | 0% |
| `list_pr_review_comments` | 64 | 0 | 0 | 0% |
| `create_sub_issue` | 63 | 2 | 0 | 3.2% |
| `request_close_issue` | 53 | 1 | 0 | 1.9% |
| `launch_sub_agent` | 46 | 0 | 0 | 0% |
| `publish_draft` | 45 | 0 | 0 | 0% |
| `update_pr` | 44 | 3 | 0 | 6.8% |
| `search_issues` | 29 | 0 | 0 | 0% |
| `list_prs` | 20 | 0 | 0 | 0% |
| `delegate_readonly` | 13 | 0 | 0 | 0% |
| `search_remote_code` | 13 | 5 | 0 | 38.5% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `sync_branch` | 11 | 6 | 0 | 54.5% |
| `delegate` | 9 | 0 | 0 | 0% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 6 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,087 | 69.1% |
| `edit` | 936 | 20.9% |
| `search` | 215 | 4.8% |
| `open` | 139 | 3.1% |
| `verify` | 91 | 2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 115 | 82.7% |
| `web-search` | 8 | 5.8% |
| `vector-design` | 6 | 4.3% |
| `pipeline-setup` | 3 | 2.2% |
| `environment` | 2 | 1.4% |
| `invariant-shape` | 2 | 1.4% |
| `visual-design` | 2 | 1.4% |
| `secrets-in-a-check` | 1 | 0.7% |

## Last year

217 sessions.

**Ran to an end without a report:** 52 of 208 sessions whose last run the core recorded as `completed` — 25%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**387,046,186 tokens** over 248 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 247 of 248 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 827,038 | 3,739,363 | 10,453,945 | 11,126,683 | 387,046,186 |
| messages per session | 129 | 219 | 352 | 473 | 28,494 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 74 | 34.1% |
| `engineer` | 73 | 33.6% |
| `atomaton` | 58 | 26.7% |
| `designer` | 11 | 5.1% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,468 | 183 | 97 | 4.1% |
| `read` | 2,298 | 31 | 0 | 1.3% |
| `grep` | 741 | 8 | 2 | 1.1% |
| `edit` | 546 | 9 | 0 | 1.6% |
| `fetch` | 483 | 65 | 0 | 13.5% |
| `write` | 456 | 7 | 0 | 1.5% |
| `get_check_runs` | 174 | 4 | 0 | 2.3% |
| `commit_and_push` | 159 | 11 | 0 | 6.9% |
| `get_pr` | 158 | 0 | 0 | 0% |
| `check_merge_readiness` | 147 | 0 | 0 | 0% |
| `load_skill` | 139 | 0 | 0 | 0% |
| `get_issue` | 138 | 0 | 0 | 0% |
| `list` | 128 | 2 | 0 | 1.6% |
| `glob` | 109 | 0 | 0 | 0% |
| `get_issue_comments` | 108 | 0 | 0 | 0% |
| `create_pr` | 102 | 4 | 0 | 3.9% |
| `get_pr_diff` | 99 | 0 | 0 | 0% |
| `get_branch` | 90 | 0 | 0 | 0% |
| `get_pr_reviews` | 90 | 0 | 0 | 0% |
| `merge_pr` | 74 | 0 | 0 | 0% |
| `list_pr_review_comments` | 64 | 0 | 0 | 0% |
| `create_sub_issue` | 63 | 2 | 0 | 3.2% |
| `request_close_issue` | 53 | 1 | 0 | 1.9% |
| `launch_sub_agent` | 46 | 0 | 0 | 0% |
| `publish_draft` | 45 | 0 | 0 | 0% |
| `update_pr` | 44 | 3 | 0 | 6.8% |
| `search_issues` | 29 | 0 | 0 | 0% |
| `list_prs` | 20 | 0 | 0 | 0% |
| `delegate_readonly` | 13 | 0 | 0 | 0% |
| `search_remote_code` | 13 | 5 | 0 | 38.5% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `sync_branch` | 11 | 6 | 0 | 54.5% |
| `delegate` | 9 | 0 | 0 | 0% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 6 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,087 | 69.1% |
| `edit` | 936 | 20.9% |
| `search` | 215 | 4.8% |
| `open` | 139 | 3.1% |
| `verify` | 91 | 2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 115 | 82.7% |
| `web-search` | 8 | 5.8% |
| `vector-design` | 6 | 4.3% |
| `pipeline-setup` | 3 | 2.2% |
| `environment` | 2 | 1.4% |
| `invariant-shape` | 2 | 1.4% |
| `visual-design` | 2 | 1.4% |
| `secrets-in-a-check` | 1 | 0.7% |

## All time

228 sessions.

**Ran to an end without a report:** 52 of 208 sessions whose last run the core recorded as `completed` — 25%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 11 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**387,046,186 tokens** over 248 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 247 of 248 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 827,038 | 3,739,363 | 10,453,945 | 11,126,683 | 387,046,186 |
| messages per session | 127 | 218 | 352 | 473 | 28,552 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 83 | 36.4% |
| `reviewer` | 74 | 32.5% |
| `atomaton` | 58 | 25.4% |
| `designer` | 12 | 5.3% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,468 | 183 | 97 | 4.1% |
| `read` | 2,298 | 31 | 0 | 1.3% |
| `grep` | 741 | 8 | 2 | 1.1% |
| `edit` | 546 | 9 | 0 | 1.6% |
| `fetch` | 483 | 65 | 0 | 13.5% |
| `write` | 456 | 7 | 0 | 1.5% |
| `get_check_runs` | 174 | 4 | 0 | 2.3% |
| `commit_and_push` | 159 | 11 | 0 | 6.9% |
| `get_pr` | 158 | 0 | 0 | 0% |
| `check_merge_readiness` | 147 | 0 | 0 | 0% |
| `load_skill` | 139 | 0 | 0 | 0% |
| `get_issue` | 138 | 0 | 0 | 0% |
| `list` | 128 | 2 | 0 | 1.6% |
| `glob` | 109 | 0 | 0 | 0% |
| `get_issue_comments` | 108 | 0 | 0 | 0% |
| `create_pr` | 102 | 4 | 0 | 3.9% |
| `get_pr_diff` | 99 | 0 | 0 | 0% |
| `get_branch` | 90 | 0 | 0 | 0% |
| `get_pr_reviews` | 90 | 0 | 0 | 0% |
| `merge_pr` | 74 | 0 | 0 | 0% |
| `list_pr_review_comments` | 64 | 0 | 0 | 0% |
| `create_sub_issue` | 63 | 2 | 0 | 3.2% |
| `request_close_issue` | 53 | 1 | 0 | 1.9% |
| `launch_sub_agent` | 46 | 0 | 0 | 0% |
| `publish_draft` | 45 | 0 | 0 | 0% |
| `update_pr` | 44 | 3 | 0 | 6.8% |
| `search_issues` | 29 | 0 | 0 | 0% |
| `list_prs` | 20 | 0 | 0 | 0% |
| `delegate_readonly` | 13 | 0 | 0 | 0% |
| `search_remote_code` | 13 | 5 | 0 | 38.5% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `sync_branch` | 11 | 6 | 0 | 54.5% |
| `delegate` | 9 | 0 | 0 | 0% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 6 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,087 | 69.1% |
| `edit` | 936 | 20.9% |
| `search` | 215 | 4.8% |
| `open` | 139 | 3.1% |
| `verify` | 91 | 2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 115 | 82.7% |
| `web-search` | 8 | 5.8% |
| `vector-design` | 6 | 4.3% |
| `pipeline-setup` | 3 | 2.2% |
| `environment` | 2 | 1.4% |
| `invariant-shape` | 2 | 1.4% |
| `visual-design` | 2 | 1.4% |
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
