# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-13.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,851 | 1.9% | 71 | 1,848 | 3 | 18.0 |
| Last 30 days | 2,163 | 2.9% | 72 | 2,070 | 4 | 18.0 |
| Last year | 2,163 | 2.9% | 72 | 2,070 | 4 | 18.0 |
| All time | 2,163 | 2.9% | 72 | 2,070 | 4 | 18.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,100 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

196 sessions.

**Ran to an end without a report:** 52 of 191 sessions whose last run the core recorded as `completed` — 27.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**356,180,759 tokens** over 233 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.5% of that prompt was served from cache**, over the 232 of 233 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 819,187 | 3,707,772 | 10,453,945 | 11,126,683 | 356,180,759 |
| messages per session | 132 | 219 | 388 | 473 | 25,962 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 71 | 36.2% |
| `engineer` | 59 | 30.1% |
| `atomaton` | 54 | 27.6% |
| `designer` | 11 | 5.6% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,677 | 132 | 88 | 3.6% |
| `read` | 2,171 | 32 | 0 | 1.5% |
| `grep` | 708 | 8 | 2 | 1.1% |
| `edit` | 504 | 9 | 0 | 1.8% |
| `fetch` | 437 | 65 | 0 | 14.9% |
| `write` | 285 | 7 | 0 | 2.5% |
| `get_check_runs` | 173 | 5 | 0 | 2.9% |
| `get_pr` | 151 | 0 | 0 | 0% |
| `check_merge_readiness` | 145 | 0 | 0 | 0% |
| `commit_and_push` | 144 | 9 | 0 | 6.3% |
| `load_skill` | 122 | 0 | 0 | 0% |
| `get_issue` | 121 | 0 | 0 | 0% |
| `list` | 112 | 2 | 0 | 1.8% |
| `glob` | 106 | 0 | 0 | 0% |
| `create_pr` | 99 | 4 | 0 | 4% |
| `get_pr_diff` | 94 | 0 | 0 | 0% |
| `get_issue_comments` | 93 | 0 | 0 | 0% |
| `get_pr_reviews` | 89 | 0 | 0 | 0% |
| `get_branch` | 81 | 0 | 0 | 0% |
| `merge_pr` | 72 | 0 | 0 | 0% |
| `create_sub_issue` | 65 | 2 | 0 | 3.1% |
| `list_pr_review_comments` | 62 | 0 | 0 | 0% |
| `publish_draft` | 49 | 0 | 0 | 0% |
| `request_close_issue` | 49 | 1 | 0 | 2% |
| `launch_sub_agent` | 47 | 0 | 0 | 0% |
| `update_pr` | 43 | 3 | 0 | 7% |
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
| `other` | 2,571 | 69.9% |
| `edit` | 669 | 18.2% |
| `search` | 215 | 5.8% |
| `open` | 135 | 3.7% |
| `verify` | 87 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 99 | 81.1% |
| `web-search` | 8 | 6.6% |
| `vector-design` | 6 | 4.9% |
| `environment` | 2 | 1.6% |
| `invariant-shape` | 2 | 1.6% |
| `pipeline-setup` | 2 | 1.6% |
| `visual-design` | 2 | 1.6% |
| `secrets-in-a-check` | 1 | 0.8% |

## Last 30 days

219 sessions.

**Ran to an end without a report:** 54 of 210 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**389,401,164 tokens** over 253 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 252 of 253 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 819,187 | 3,707,772 | 10,453,945 | 11,126,683 | 389,401,164 |
| messages per session | 129 | 219 | 352 | 473 | 28,791 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 75 | 34.2% |
| `engineer` | 74 | 33.8% |
| `atomaton` | 58 | 26.5% |
| `designer` | 11 | 5% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,506 | 183 | 99 | 4.1% |
| `read` | 2,330 | 35 | 0 | 1.5% |
| `grep` | 753 | 8 | 2 | 1.1% |
| `edit` | 563 | 9 | 0 | 1.6% |
| `fetch` | 486 | 65 | 0 | 13.4% |
| `write` | 456 | 7 | 0 | 1.5% |
| `get_check_runs` | 179 | 5 | 0 | 2.8% |
| `commit_and_push` | 162 | 11 | 0 | 6.8% |
| `get_pr` | 161 | 0 | 0 | 0% |
| `check_merge_readiness` | 149 | 0 | 0 | 0% |
| `load_skill` | 140 | 0 | 0 | 0% |
| `get_issue` | 139 | 0 | 0 | 0% |
| `list` | 128 | 2 | 0 | 1.6% |
| `glob` | 113 | 0 | 0 | 0% |
| `get_issue_comments` | 109 | 0 | 0 | 0% |
| `create_pr` | 104 | 4 | 0 | 3.8% |
| `get_pr_diff` | 100 | 0 | 0 | 0% |
| `get_pr_reviews` | 93 | 0 | 0 | 0% |
| `get_branch` | 91 | 0 | 0 | 0% |
| `merge_pr` | 76 | 0 | 0 | 0% |
| `create_sub_issue` | 65 | 2 | 0 | 3.1% |
| `list_pr_review_comments` | 64 | 0 | 0 | 0% |
| `request_close_issue` | 54 | 1 | 0 | 1.9% |
| `publish_draft` | 49 | 0 | 0 | 0% |
| `launch_sub_agent` | 47 | 0 | 0 | 0% |
| `update_pr` | 45 | 3 | 0 | 6.7% |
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
| `other` | 3,106 | 68.9% |
| `edit` | 938 | 20.8% |
| `search` | 222 | 4.9% |
| `open` | 142 | 3.2% |
| `verify` | 98 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 116 | 82.9% |
| `web-search` | 8 | 5.7% |
| `vector-design` | 6 | 4.3% |
| `pipeline-setup` | 3 | 2.1% |
| `environment` | 2 | 1.4% |
| `invariant-shape` | 2 | 1.4% |
| `visual-design` | 2 | 1.4% |
| `secrets-in-a-check` | 1 | 0.7% |

## Last year

219 sessions.

**Ran to an end without a report:** 54 of 210 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**389,401,164 tokens** over 253 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 252 of 253 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 819,187 | 3,707,772 | 10,453,945 | 11,126,683 | 389,401,164 |
| messages per session | 129 | 219 | 352 | 473 | 28,791 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 75 | 34.2% |
| `engineer` | 74 | 33.8% |
| `atomaton` | 58 | 26.5% |
| `designer` | 11 | 5% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,506 | 183 | 99 | 4.1% |
| `read` | 2,330 | 35 | 0 | 1.5% |
| `grep` | 753 | 8 | 2 | 1.1% |
| `edit` | 563 | 9 | 0 | 1.6% |
| `fetch` | 486 | 65 | 0 | 13.4% |
| `write` | 456 | 7 | 0 | 1.5% |
| `get_check_runs` | 179 | 5 | 0 | 2.8% |
| `commit_and_push` | 162 | 11 | 0 | 6.8% |
| `get_pr` | 161 | 0 | 0 | 0% |
| `check_merge_readiness` | 149 | 0 | 0 | 0% |
| `load_skill` | 140 | 0 | 0 | 0% |
| `get_issue` | 139 | 0 | 0 | 0% |
| `list` | 128 | 2 | 0 | 1.6% |
| `glob` | 113 | 0 | 0 | 0% |
| `get_issue_comments` | 109 | 0 | 0 | 0% |
| `create_pr` | 104 | 4 | 0 | 3.8% |
| `get_pr_diff` | 100 | 0 | 0 | 0% |
| `get_pr_reviews` | 93 | 0 | 0 | 0% |
| `get_branch` | 91 | 0 | 0 | 0% |
| `merge_pr` | 76 | 0 | 0 | 0% |
| `create_sub_issue` | 65 | 2 | 0 | 3.1% |
| `list_pr_review_comments` | 64 | 0 | 0 | 0% |
| `request_close_issue` | 54 | 1 | 0 | 1.9% |
| `publish_draft` | 49 | 0 | 0 | 0% |
| `launch_sub_agent` | 47 | 0 | 0 | 0% |
| `update_pr` | 45 | 3 | 0 | 6.7% |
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
| `other` | 3,106 | 68.9% |
| `edit` | 938 | 20.8% |
| `search` | 222 | 4.9% |
| `open` | 142 | 3.2% |
| `verify` | 98 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 116 | 82.9% |
| `web-search` | 8 | 5.7% |
| `vector-design` | 6 | 4.3% |
| `pipeline-setup` | 3 | 2.1% |
| `environment` | 2 | 1.4% |
| `invariant-shape` | 2 | 1.4% |
| `visual-design` | 2 | 1.4% |
| `secrets-in-a-check` | 1 | 0.7% |

## All time

230 sessions.

**Ran to an end without a report:** 54 of 210 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 11 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**389,401,164 tokens** over 253 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 252 of 253 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 819,187 | 3,707,772 | 10,453,945 | 11,126,683 | 389,401,164 |
| messages per session | 127 | 218 | 352 | 473 | 28,849 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 84 | 36.5% |
| `reviewer` | 75 | 32.6% |
| `atomaton` | 58 | 25.2% |
| `designer` | 12 | 5.2% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,506 | 183 | 99 | 4.1% |
| `read` | 2,330 | 35 | 0 | 1.5% |
| `grep` | 753 | 8 | 2 | 1.1% |
| `edit` | 563 | 9 | 0 | 1.6% |
| `fetch` | 486 | 65 | 0 | 13.4% |
| `write` | 456 | 7 | 0 | 1.5% |
| `get_check_runs` | 179 | 5 | 0 | 2.8% |
| `commit_and_push` | 162 | 11 | 0 | 6.8% |
| `get_pr` | 161 | 0 | 0 | 0% |
| `check_merge_readiness` | 149 | 0 | 0 | 0% |
| `load_skill` | 140 | 0 | 0 | 0% |
| `get_issue` | 139 | 0 | 0 | 0% |
| `list` | 128 | 2 | 0 | 1.6% |
| `glob` | 113 | 0 | 0 | 0% |
| `get_issue_comments` | 109 | 0 | 0 | 0% |
| `create_pr` | 104 | 4 | 0 | 3.8% |
| `get_pr_diff` | 100 | 0 | 0 | 0% |
| `get_pr_reviews` | 93 | 0 | 0 | 0% |
| `get_branch` | 91 | 0 | 0 | 0% |
| `merge_pr` | 76 | 0 | 0 | 0% |
| `create_sub_issue` | 65 | 2 | 0 | 3.1% |
| `list_pr_review_comments` | 64 | 0 | 0 | 0% |
| `request_close_issue` | 54 | 1 | 0 | 1.9% |
| `publish_draft` | 49 | 0 | 0 | 0% |
| `launch_sub_agent` | 47 | 0 | 0 | 0% |
| `update_pr` | 45 | 3 | 0 | 6.7% |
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
| `other` | 3,106 | 68.9% |
| `edit` | 938 | 20.8% |
| `search` | 222 | 4.9% |
| `open` | 142 | 3.2% |
| `verify` | 98 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 116 | 82.9% |
| `web-search` | 8 | 5.7% |
| `vector-design` | 6 | 4.3% |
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
