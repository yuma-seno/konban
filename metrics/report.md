# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-13.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,811 | 1.4% | 71 | 1,848 | 3 | 18.0 |
| Last 30 days | 2,208 | 2.9% | 72 | 2,070 | 4 | 18.0 |
| Last year | 2,208 | 2.9% | 72 | 2,070 | 4 | 18.0 |
| All time | 2,208 | 2.9% | 72 | 2,070 | 4 | 18.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,145 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

202 sessions.

**Ran to an end without a report:** 59 of 202 sessions whose last run the core recorded as `completed` — 29.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**377,295,444 tokens** over 250 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 249 of 250 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 819,778 | 3,707,772 | 10,453,945 | 11,126,683 | 377,295,444 |
| messages per session | 128 | 221 | 352 | 473 | 26,954 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 74 | 36.6% |
| `engineer` | 60 | 29.7% |
| `atomaton` | 56 | 27.7% |
| `designer` | 11 | 5.4% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,784 | 135 | 100 | 3.6% |
| `read` | 2,387 | 36 | 0 | 1.5% |
| `grep` | 805 | 12 | 2 | 1.5% |
| `edit` | 616 | 12 | 0 | 1.9% |
| `fetch` | 452 | 67 | 0 | 14.8% |
| `write` | 245 | 7 | 0 | 2.9% |
| `get_check_runs` | 178 | 6 | 0 | 3.4% |
| `commit_and_push` | 155 | 10 | 0 | 6.5% |
| `check_merge_readiness` | 154 | 0 | 0 | 0% |
| `get_pr` | 154 | 0 | 0 | 0% |
| `list` | 129 | 2 | 0 | 1.6% |
| `get_issue` | 127 | 0 | 0 | 0% |
| `load_skill` | 117 | 0 | 0 | 0% |
| `glob` | 116 | 0 | 0 | 0% |
| `create_pr` | 107 | 5 | 0 | 4.7% |
| `get_issue_comments` | 106 | 0 | 0 | 0% |
| `get_pr_diff` | 97 | 0 | 0 | 0% |
| `get_pr_reviews` | 90 | 0 | 0 | 0% |
| `get_branch` | 86 | 0 | 0 | 0% |
| `merge_pr` | 74 | 0 | 0 | 0% |
| `create_sub_issue` | 67 | 2 | 0 | 3% |
| `list_pr_review_comments` | 59 | 0 | 0 | 0% |
| `request_close_issue` | 54 | 1 | 0 | 1.9% |
| `publish_draft` | 50 | 0 | 0 | 0% |
| `update_pr` | 50 | 5 | 0 | 10% |
| `launch_sub_agent` | 49 | 0 | 0 | 0% |
| `search_issues` | 31 | 0 | 0 | 0% |
| `list_prs` | 20 | 0 | 0 | 0% |
| `search_remote_code` | 13 | 6 | 0 | 46.2% |
| `delegate_readonly` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 10 | 0 | 0 | 0% |
| `sync_branch` | 10 | 6 | 0 | 60% |
| `delegate` | 8 | 0 | 0 | 0% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 5 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,669 | 70.5% |
| `edit` | 571 | 15.1% |
| `search` | 266 | 7% |
| `open` | 164 | 4.3% |
| `verify` | 114 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 93 | 79.5% |
| `web-search` | 8 | 6.8% |
| `vector-design` | 6 | 5.1% |
| `environment` | 2 | 1.7% |
| `invariant-shape` | 2 | 1.7% |
| `pipeline-setup` | 2 | 1.7% |
| `visual-design` | 2 | 1.7% |
| `gh-actions-surface` | 1 | 0.9% |
| `secrets-in-a-check` | 1 | 0.9% |

## Last 30 days

238 sessions.

**Ran to an end without a report:** 62 of 229 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**414,321,475 tokens** over 275 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.7% of that prompt was served from cache**, over the 274 of 275 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 819,778 | 3,588,949 | 10,453,945 | 11,126,683 | 414,321,475 |
| messages per session | 129 | 220 | 352 | 473 | 30,993 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 82 | 34.5% |
| `engineer` | 81 | 34% |
| `atomaton` | 63 | 26.5% |
| `designer` | 11 | 4.6% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,909 | 195 | 113 | 4% |
| `read` | 2,640 | 39 | 0 | 1.5% |
| `grep` | 879 | 12 | 2 | 1.4% |
| `edit` | 679 | 12 | 0 | 1.8% |
| `fetch` | 502 | 67 | 0 | 13.3% |
| `write` | 462 | 7 | 0 | 1.5% |
| `get_check_runs` | 195 | 6 | 0 | 3.1% |
| `commit_and_push` | 177 | 12 | 0 | 6.8% |
| `get_pr` | 175 | 0 | 0 | 0% |
| `check_merge_readiness` | 165 | 0 | 0 | 0% |
| `list` | 151 | 2 | 0 | 1.3% |
| `get_issue` | 149 | 0 | 0 | 0% |
| `load_skill` | 147 | 0 | 0 | 0% |
| `glob` | 127 | 0 | 0 | 0% |
| `get_issue_comments` | 124 | 0 | 0 | 0% |
| `create_pr` | 115 | 5 | 0 | 4.3% |
| `get_pr_diff` | 110 | 0 | 0 | 0% |
| `get_branch` | 102 | 0 | 0 | 0% |
| `get_pr_reviews` | 100 | 0 | 0 | 0% |
| `merge_pr` | 83 | 0 | 0 | 0% |
| `create_sub_issue` | 69 | 2 | 0 | 2.9% |
| `list_pr_review_comments` | 67 | 0 | 0 | 0% |
| `request_close_issue` | 62 | 1 | 0 | 1.6% |
| `update_pr` | 52 | 5 | 0 | 9.6% |
| `launch_sub_agent` | 51 | 0 | 0 | 0% |
| `publish_draft` | 50 | 0 | 0 | 0% |
| `search_issues` | 31 | 0 | 0 | 0% |
| `list_prs` | 24 | 0 | 0 | 0% |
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
| `other` | 3,369 | 68.6% |
| `edit` | 970 | 19.8% |
| `search` | 273 | 5.6% |
| `open` | 171 | 3.5% |
| `verify` | 126 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 122 | 83% |
| `web-search` | 8 | 5.4% |
| `vector-design` | 6 | 4.1% |
| `pipeline-setup` | 3 | 2% |
| `environment` | 2 | 1.4% |
| `invariant-shape` | 2 | 1.4% |
| `visual-design` | 2 | 1.4% |
| `gh-actions-surface` | 1 | 0.7% |
| `secrets-in-a-check` | 1 | 0.7% |

## Last year

238 sessions.

**Ran to an end without a report:** 62 of 229 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**414,321,475 tokens** over 275 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.7% of that prompt was served from cache**, over the 274 of 275 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 819,778 | 3,588,949 | 10,453,945 | 11,126,683 | 414,321,475 |
| messages per session | 129 | 220 | 352 | 473 | 30,993 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 82 | 34.5% |
| `engineer` | 81 | 34% |
| `atomaton` | 63 | 26.5% |
| `designer` | 11 | 4.6% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,909 | 195 | 113 | 4% |
| `read` | 2,640 | 39 | 0 | 1.5% |
| `grep` | 879 | 12 | 2 | 1.4% |
| `edit` | 679 | 12 | 0 | 1.8% |
| `fetch` | 502 | 67 | 0 | 13.3% |
| `write` | 462 | 7 | 0 | 1.5% |
| `get_check_runs` | 195 | 6 | 0 | 3.1% |
| `commit_and_push` | 177 | 12 | 0 | 6.8% |
| `get_pr` | 175 | 0 | 0 | 0% |
| `check_merge_readiness` | 165 | 0 | 0 | 0% |
| `list` | 151 | 2 | 0 | 1.3% |
| `get_issue` | 149 | 0 | 0 | 0% |
| `load_skill` | 147 | 0 | 0 | 0% |
| `glob` | 127 | 0 | 0 | 0% |
| `get_issue_comments` | 124 | 0 | 0 | 0% |
| `create_pr` | 115 | 5 | 0 | 4.3% |
| `get_pr_diff` | 110 | 0 | 0 | 0% |
| `get_branch` | 102 | 0 | 0 | 0% |
| `get_pr_reviews` | 100 | 0 | 0 | 0% |
| `merge_pr` | 83 | 0 | 0 | 0% |
| `create_sub_issue` | 69 | 2 | 0 | 2.9% |
| `list_pr_review_comments` | 67 | 0 | 0 | 0% |
| `request_close_issue` | 62 | 1 | 0 | 1.6% |
| `update_pr` | 52 | 5 | 0 | 9.6% |
| `launch_sub_agent` | 51 | 0 | 0 | 0% |
| `publish_draft` | 50 | 0 | 0 | 0% |
| `search_issues` | 31 | 0 | 0 | 0% |
| `list_prs` | 24 | 0 | 0 | 0% |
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
| `other` | 3,369 | 68.6% |
| `edit` | 970 | 19.8% |
| `search` | 273 | 5.6% |
| `open` | 171 | 3.5% |
| `verify` | 126 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 122 | 83% |
| `web-search` | 8 | 5.4% |
| `vector-design` | 6 | 4.1% |
| `pipeline-setup` | 3 | 2% |
| `environment` | 2 | 1.4% |
| `invariant-shape` | 2 | 1.4% |
| `visual-design` | 2 | 1.4% |
| `gh-actions-surface` | 1 | 0.7% |
| `secrets-in-a-check` | 1 | 0.7% |

## All time

249 sessions.

**Ran to an end without a report:** 62 of 229 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 11 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**414,321,475 tokens** over 275 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.7% of that prompt was served from cache**, over the 274 of 275 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 819,778 | 3,588,949 | 10,453,945 | 11,126,683 | 414,321,475 |
| messages per session | 124 | 219 | 352 | 473 | 31,051 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 91 | 36.5% |
| `reviewer` | 82 | 32.9% |
| `atomaton` | 63 | 25.3% |
| `designer` | 12 | 4.8% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,909 | 195 | 113 | 4% |
| `read` | 2,640 | 39 | 0 | 1.5% |
| `grep` | 879 | 12 | 2 | 1.4% |
| `edit` | 679 | 12 | 0 | 1.8% |
| `fetch` | 502 | 67 | 0 | 13.3% |
| `write` | 462 | 7 | 0 | 1.5% |
| `get_check_runs` | 195 | 6 | 0 | 3.1% |
| `commit_and_push` | 177 | 12 | 0 | 6.8% |
| `get_pr` | 175 | 0 | 0 | 0% |
| `check_merge_readiness` | 165 | 0 | 0 | 0% |
| `list` | 151 | 2 | 0 | 1.3% |
| `get_issue` | 149 | 0 | 0 | 0% |
| `load_skill` | 147 | 0 | 0 | 0% |
| `glob` | 127 | 0 | 0 | 0% |
| `get_issue_comments` | 124 | 0 | 0 | 0% |
| `create_pr` | 115 | 5 | 0 | 4.3% |
| `get_pr_diff` | 110 | 0 | 0 | 0% |
| `get_branch` | 102 | 0 | 0 | 0% |
| `get_pr_reviews` | 100 | 0 | 0 | 0% |
| `merge_pr` | 83 | 0 | 0 | 0% |
| `create_sub_issue` | 69 | 2 | 0 | 2.9% |
| `list_pr_review_comments` | 67 | 0 | 0 | 0% |
| `request_close_issue` | 62 | 1 | 0 | 1.6% |
| `update_pr` | 52 | 5 | 0 | 9.6% |
| `launch_sub_agent` | 51 | 0 | 0 | 0% |
| `publish_draft` | 50 | 0 | 0 | 0% |
| `search_issues` | 31 | 0 | 0 | 0% |
| `list_prs` | 24 | 0 | 0 | 0% |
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
| `other` | 3,369 | 68.6% |
| `edit` | 970 | 19.8% |
| `search` | 273 | 5.6% |
| `open` | 171 | 3.5% |
| `verify` | 126 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 122 | 83% |
| `web-search` | 8 | 5.4% |
| `vector-design` | 6 | 4.1% |
| `pipeline-setup` | 3 | 2% |
| `environment` | 2 | 1.4% |
| `invariant-shape` | 2 | 1.4% |
| `visual-design` | 2 | 1.4% |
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
