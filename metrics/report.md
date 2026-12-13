# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-13.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,881 | 1.9% | 71 | 1,848 | 3 | 18.0 |
| Last 30 days | 2,193 | 2.9% | 72 | 2,070 | 4 | 18.0 |
| Last year | 2,193 | 2.9% | 72 | 2,070 | 4 | 18.0 |
| All time | 2,193 | 2.9% | 72 | 2,070 | 4 | 18.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,130 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

211 sessions.

**Ran to an end without a report:** 59 of 206 sessions whose last run the core recorded as `completed` — 28.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**367,716,605 tokens** over 245 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 244 of 245 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 819,187 | 3,588,949 | 10,453,945 | 11,126,683 | 367,716,605 |
| messages per session | 128 | 220 | 352 | 473 | 27,903 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 76 | 36% |
| `engineer` | 65 | 30.8% |
| `atomaton` | 58 | 27.5% |
| `designer` | 11 | 5.2% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,072 | 141 | 101 | 3.5% |
| `read` | 2,449 | 37 | 0 | 1.5% |
| `grep` | 789 | 11 | 2 | 1.4% |
| `edit` | 670 | 11 | 0 | 1.6% |
| `fetch` | 449 | 66 | 0 | 14.7% |
| `write` | 290 | 7 | 0 | 2.4% |
| `get_check_runs` | 182 | 6 | 0 | 3.3% |
| `get_pr` | 161 | 0 | 0 | 0% |
| `commit_and_push` | 156 | 10 | 0 | 6.4% |
| `check_merge_readiness` | 150 | 0 | 0 | 0% |
| `get_issue` | 133 | 0 | 0 | 0% |
| `load_skill` | 127 | 0 | 0 | 0% |
| `list` | 126 | 2 | 0 | 1.6% |
| `glob` | 118 | 0 | 0 | 0% |
| `create_pr` | 108 | 5 | 0 | 4.6% |
| `get_issue_comments` | 106 | 0 | 0 | 0% |
| `get_pr_diff` | 98 | 0 | 0 | 0% |
| `get_pr_reviews` | 94 | 0 | 0 | 0% |
| `get_branch` | 93 | 0 | 0 | 0% |
| `merge_pr` | 76 | 0 | 0 | 0% |
| `create_sub_issue` | 69 | 2 | 0 | 2.9% |
| `list_pr_review_comments` | 64 | 0 | 0 | 0% |
| `request_close_issue` | 54 | 1 | 0 | 1.9% |
| `launch_sub_agent` | 51 | 0 | 0 | 0% |
| `publish_draft` | 50 | 0 | 0 | 0% |
| `update_pr` | 48 | 5 | 0 | 10.4% |
| `search_issues` | 30 | 0 | 0 | 0% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `delegate_readonly` | 15 | 0 | 0 | 0% |
| `search_remote_code` | 12 | 5 | 0 | 41.7% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `create_root_issue` | 10 | 0 | 0 | 0% |
| `sync_branch` | 10 | 6 | 0 | 60% |
| `delegate` | 8 | 0 | 0 | 0% |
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
| `other` | 2,831 | 69.5% |
| `edit` | 690 | 16.9% |
| `search` | 278 | 6.8% |
| `open` | 164 | 4% |
| `verify` | 109 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 104 | 81.9% |
| `web-search` | 8 | 6.3% |
| `vector-design` | 6 | 4.7% |
| `environment` | 2 | 1.6% |
| `invariant-shape` | 2 | 1.6% |
| `pipeline-setup` | 2 | 1.6% |
| `visual-design` | 2 | 1.6% |
| `secrets-in-a-check` | 1 | 0.8% |

## Last 30 days

234 sessions.

**Ran to an end without a report:** 61 of 225 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**400,937,010 tokens** over 265 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.7% of that prompt was served from cache**, over the 264 of 265 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 819,187 | 3,588,949 | 10,453,945 | 11,126,683 | 400,937,010 |
| messages per session | 129 | 220 | 352 | 473 | 30,732 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 80 | 34.2% |
| `reviewer` | 80 | 34.2% |
| `atomaton` | 62 | 26.5% |
| `designer` | 11 | 4.7% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,901 | 192 | 112 | 3.9% |
| `read` | 2,608 | 40 | 0 | 1.5% |
| `grep` | 834 | 11 | 2 | 1.3% |
| `edit` | 729 | 11 | 0 | 1.5% |
| `fetch` | 498 | 66 | 0 | 13.3% |
| `write` | 461 | 7 | 0 | 1.5% |
| `get_check_runs` | 188 | 6 | 0 | 3.2% |
| `commit_and_push` | 174 | 12 | 0 | 6.9% |
| `get_pr` | 171 | 0 | 0 | 0% |
| `check_merge_readiness` | 154 | 0 | 0 | 0% |
| `get_issue` | 151 | 0 | 0 | 0% |
| `load_skill` | 145 | 0 | 0 | 0% |
| `list` | 142 | 2 | 0 | 1.4% |
| `glob` | 125 | 0 | 0 | 0% |
| `get_issue_comments` | 122 | 0 | 0 | 0% |
| `create_pr` | 113 | 5 | 0 | 4.4% |
| `get_pr_diff` | 104 | 0 | 0 | 0% |
| `get_branch` | 103 | 0 | 0 | 0% |
| `get_pr_reviews` | 98 | 0 | 0 | 0% |
| `merge_pr` | 80 | 0 | 0 | 0% |
| `create_sub_issue` | 69 | 2 | 0 | 2.9% |
| `list_pr_review_comments` | 66 | 0 | 0 | 0% |
| `request_close_issue` | 59 | 1 | 0 | 1.7% |
| `launch_sub_agent` | 51 | 0 | 0 | 0% |
| `publish_draft` | 50 | 0 | 0 | 0% |
| `update_pr` | 50 | 5 | 0 | 10% |
| `search_issues` | 30 | 0 | 0 | 0% |
| `list_prs` | 23 | 0 | 0 | 0% |
| `delegate_readonly` | 15 | 0 | 0 | 0% |
| `search_remote_code` | 13 | 5 | 0 | 38.5% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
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
| `other` | 3,366 | 68.7% |
| `edit` | 959 | 19.6% |
| `search` | 285 | 5.8% |
| `open` | 171 | 3.5% |
| `verify` | 120 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 121 | 83.4% |
| `web-search` | 8 | 5.5% |
| `vector-design` | 6 | 4.1% |
| `pipeline-setup` | 3 | 2.1% |
| `environment` | 2 | 1.4% |
| `invariant-shape` | 2 | 1.4% |
| `visual-design` | 2 | 1.4% |
| `secrets-in-a-check` | 1 | 0.7% |

## Last year

234 sessions.

**Ran to an end without a report:** 61 of 225 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**400,937,010 tokens** over 265 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.7% of that prompt was served from cache**, over the 264 of 265 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 819,187 | 3,588,949 | 10,453,945 | 11,126,683 | 400,937,010 |
| messages per session | 129 | 220 | 352 | 473 | 30,732 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 80 | 34.2% |
| `reviewer` | 80 | 34.2% |
| `atomaton` | 62 | 26.5% |
| `designer` | 11 | 4.7% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,901 | 192 | 112 | 3.9% |
| `read` | 2,608 | 40 | 0 | 1.5% |
| `grep` | 834 | 11 | 2 | 1.3% |
| `edit` | 729 | 11 | 0 | 1.5% |
| `fetch` | 498 | 66 | 0 | 13.3% |
| `write` | 461 | 7 | 0 | 1.5% |
| `get_check_runs` | 188 | 6 | 0 | 3.2% |
| `commit_and_push` | 174 | 12 | 0 | 6.9% |
| `get_pr` | 171 | 0 | 0 | 0% |
| `check_merge_readiness` | 154 | 0 | 0 | 0% |
| `get_issue` | 151 | 0 | 0 | 0% |
| `load_skill` | 145 | 0 | 0 | 0% |
| `list` | 142 | 2 | 0 | 1.4% |
| `glob` | 125 | 0 | 0 | 0% |
| `get_issue_comments` | 122 | 0 | 0 | 0% |
| `create_pr` | 113 | 5 | 0 | 4.4% |
| `get_pr_diff` | 104 | 0 | 0 | 0% |
| `get_branch` | 103 | 0 | 0 | 0% |
| `get_pr_reviews` | 98 | 0 | 0 | 0% |
| `merge_pr` | 80 | 0 | 0 | 0% |
| `create_sub_issue` | 69 | 2 | 0 | 2.9% |
| `list_pr_review_comments` | 66 | 0 | 0 | 0% |
| `request_close_issue` | 59 | 1 | 0 | 1.7% |
| `launch_sub_agent` | 51 | 0 | 0 | 0% |
| `publish_draft` | 50 | 0 | 0 | 0% |
| `update_pr` | 50 | 5 | 0 | 10% |
| `search_issues` | 30 | 0 | 0 | 0% |
| `list_prs` | 23 | 0 | 0 | 0% |
| `delegate_readonly` | 15 | 0 | 0 | 0% |
| `search_remote_code` | 13 | 5 | 0 | 38.5% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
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
| `other` | 3,366 | 68.7% |
| `edit` | 959 | 19.6% |
| `search` | 285 | 5.8% |
| `open` | 171 | 3.5% |
| `verify` | 120 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 121 | 83.4% |
| `web-search` | 8 | 5.5% |
| `vector-design` | 6 | 4.1% |
| `pipeline-setup` | 3 | 2.1% |
| `environment` | 2 | 1.4% |
| `invariant-shape` | 2 | 1.4% |
| `visual-design` | 2 | 1.4% |
| `secrets-in-a-check` | 1 | 0.7% |

## All time

245 sessions.

**Ran to an end without a report:** 61 of 225 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 11 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**400,937,010 tokens** over 265 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.7% of that prompt was served from cache**, over the 264 of 265 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 819,187 | 3,588,949 | 10,453,945 | 11,126,683 | 400,937,010 |
| messages per session | 124 | 219 | 352 | 473 | 30,790 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 90 | 36.7% |
| `reviewer` | 80 | 32.7% |
| `atomaton` | 62 | 25.3% |
| `designer` | 12 | 4.9% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,901 | 192 | 112 | 3.9% |
| `read` | 2,608 | 40 | 0 | 1.5% |
| `grep` | 834 | 11 | 2 | 1.3% |
| `edit` | 729 | 11 | 0 | 1.5% |
| `fetch` | 498 | 66 | 0 | 13.3% |
| `write` | 461 | 7 | 0 | 1.5% |
| `get_check_runs` | 188 | 6 | 0 | 3.2% |
| `commit_and_push` | 174 | 12 | 0 | 6.9% |
| `get_pr` | 171 | 0 | 0 | 0% |
| `check_merge_readiness` | 154 | 0 | 0 | 0% |
| `get_issue` | 151 | 0 | 0 | 0% |
| `load_skill` | 145 | 0 | 0 | 0% |
| `list` | 142 | 2 | 0 | 1.4% |
| `glob` | 125 | 0 | 0 | 0% |
| `get_issue_comments` | 122 | 0 | 0 | 0% |
| `create_pr` | 113 | 5 | 0 | 4.4% |
| `get_pr_diff` | 104 | 0 | 0 | 0% |
| `get_branch` | 103 | 0 | 0 | 0% |
| `get_pr_reviews` | 98 | 0 | 0 | 0% |
| `merge_pr` | 80 | 0 | 0 | 0% |
| `create_sub_issue` | 69 | 2 | 0 | 2.9% |
| `list_pr_review_comments` | 66 | 0 | 0 | 0% |
| `request_close_issue` | 59 | 1 | 0 | 1.7% |
| `launch_sub_agent` | 51 | 0 | 0 | 0% |
| `publish_draft` | 50 | 0 | 0 | 0% |
| `update_pr` | 50 | 5 | 0 | 10% |
| `search_issues` | 30 | 0 | 0 | 0% |
| `list_prs` | 23 | 0 | 0 | 0% |
| `delegate_readonly` | 15 | 0 | 0 | 0% |
| `search_remote_code` | 13 | 5 | 0 | 38.5% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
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
| `other` | 3,366 | 68.7% |
| `edit` | 959 | 19.6% |
| `search` | 285 | 5.8% |
| `open` | 171 | 3.5% |
| `verify` | 120 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 121 | 83.4% |
| `web-search` | 8 | 5.5% |
| `vector-design` | 6 | 4.1% |
| `pipeline-setup` | 3 | 2.1% |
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
