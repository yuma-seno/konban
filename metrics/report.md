# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-13.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,785 | 2% | 71 | 1,848 | 3 | 18.1 |
| Last 30 days | 2,097 | 3% | 72 | 2,070 | 3 | 18.3 |
| Last year | 2,097 | 3% | 72 | 2,070 | 3 | 18.3 |
| All time | 2,097 | 3% | 72 | 2,070 | 3 | 18.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,034 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

178 sessions.

**Ran to an end without a report:** 43 of 173 sessions whose last run the core recorded as `completed` — 24.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**320,327,878 tokens** over 202 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.2% of that prompt was served from cache**, over the 201 of 202 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 898,409 | 3,707,772 | 10,453,945 | 11,126,683 | 320,327,878 |
| messages per session | 130 | 220 | 388 | 473 | 23,412 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 64 | 36% |
| `engineer` | 54 | 30.3% |
| `atomaton` | 52 | 29.2% |
| `designer` | 7 | 3.9% |
| `architect` | 1 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,244 | 109 | 77 | 3.4% |
| `read` | 1,864 | 24 | 0 | 1.3% |
| `grep` | 620 | 7 | 2 | 1.1% |
| `edit` | 408 | 7 | 0 | 1.7% |
| `fetch` | 404 | 64 | 0 | 15.8% |
| `write` | 250 | 7 | 0 | 2.8% |
| `get_check_runs` | 159 | 3 | 0 | 1.9% |
| `check_merge_readiness` | 133 | 0 | 0 | 0% |
| `get_pr` | 133 | 0 | 0 | 0% |
| `commit_and_push` | 130 | 7 | 0 | 5.4% |
| `load_skill` | 109 | 0 | 0 | 0% |
| `get_issue` | 103 | 0 | 0 | 0% |
| `list` | 100 | 2 | 0 | 2% |
| `glob` | 96 | 0 | 0 | 0% |
| `create_pr` | 88 | 4 | 0 | 4.5% |
| `get_issue_comments` | 84 | 0 | 0 | 0% |
| `get_pr_diff` | 83 | 0 | 0 | 0% |
| `get_pr_reviews` | 80 | 0 | 0 | 0% |
| `get_branch` | 71 | 0 | 0 | 0% |
| `merge_pr` | 62 | 0 | 0 | 0% |
| `list_pr_review_comments` | 60 | 0 | 0 | 0% |
| `create_sub_issue` | 58 | 2 | 0 | 3.4% |
| `update_pr` | 42 | 3 | 0 | 7.1% |
| `launch_sub_agent` | 41 | 0 | 0 | 0% |
| `request_close_issue` | 39 | 1 | 0 | 2.6% |
| `publish_draft` | 38 | 0 | 0 | 0% |
| `search_issues` | 27 | 0 | 0 | 0% |
| `list_prs` | 15 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `create_root_issue` | 10 | 0 | 0 | 0% |
| `delegate_readonly` | 10 | 0 | 0 | 0% |
| `search_remote_code` | 10 | 4 | 0 | 40% |
| `delegate` | 7 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 5 | 0 | 0 | 0% |
| `sync_branch` | 4 | 2 | 0 | 50% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `render` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,236 | 68.9% |
| `edit` | 608 | 18.7% |
| `search` | 194 | 6% |
| `open` | 127 | 3.9% |
| `verify` | 79 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 89 | 81.7% |
| `web-search` | 8 | 7.3% |
| `vector-design` | 4 | 3.7% |
| `invariant-shape` | 2 | 1.8% |
| `pipeline-setup` | 2 | 1.8% |
| `visual-design` | 2 | 1.8% |
| `environment` | 1 | 0.9% |
| `secrets-in-a-check` | 1 | 0.9% |

## Last 30 days

201 sessions.

**Ran to an end without a report:** 45 of 192 sessions whose last run the core recorded as `completed` — 23.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**353,548,283 tokens** over 222 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.4% of that prompt was served from cache**, over the 221 of 222 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 875,878 | 3,707,772 | 10,453,945 | 11,126,683 | 353,548,283 |
| messages per session | 129 | 219 | 352 | 473 | 26,241 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 69 | 34.3% |
| `reviewer` | 68 | 33.8% |
| `atomaton` | 56 | 27.9% |
| `designer` | 7 | 3.5% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,073 | 160 | 88 | 3.9% |
| `read` | 2,023 | 27 | 0 | 1.3% |
| `grep` | 665 | 7 | 2 | 1.1% |
| `edit` | 467 | 7 | 0 | 1.5% |
| `fetch` | 453 | 64 | 0 | 14.1% |
| `write` | 421 | 7 | 0 | 1.7% |
| `get_check_runs` | 165 | 3 | 0 | 1.8% |
| `commit_and_push` | 148 | 9 | 0 | 6.1% |
| `get_pr` | 143 | 0 | 0 | 0% |
| `check_merge_readiness` | 137 | 0 | 0 | 0% |
| `load_skill` | 127 | 0 | 0 | 0% |
| `get_issue` | 121 | 0 | 0 | 0% |
| `list` | 116 | 2 | 0 | 1.7% |
| `glob` | 103 | 0 | 0 | 0% |
| `get_issue_comments` | 100 | 0 | 0 | 0% |
| `create_pr` | 93 | 4 | 0 | 4.3% |
| `get_pr_diff` | 89 | 0 | 0 | 0% |
| `get_pr_reviews` | 84 | 0 | 0 | 0% |
| `get_branch` | 81 | 0 | 0 | 0% |
| `merge_pr` | 66 | 0 | 0 | 0% |
| `list_pr_review_comments` | 62 | 0 | 0 | 0% |
| `create_sub_issue` | 58 | 2 | 0 | 3.4% |
| `request_close_issue` | 44 | 1 | 0 | 2.3% |
| `update_pr` | 44 | 3 | 0 | 6.8% |
| `launch_sub_agent` | 41 | 0 | 0 | 0% |
| `publish_draft` | 38 | 0 | 0 | 0% |
| `search_issues` | 27 | 0 | 0 | 0% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `delegate_readonly` | 10 | 0 | 0 | 0% |
| `delegate` | 8 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `sync_branch` | 6 | 3 | 0 | 50% |
| `delegate_readonly_large` | 5 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `render` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,771 | 68% |
| `edit` | 877 | 21.5% |
| `search` | 201 | 4.9% |
| `open` | 134 | 3.3% |
| `verify` | 90 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 106 | 83.5% |
| `web-search` | 8 | 6.3% |
| `vector-design` | 4 | 3.1% |
| `pipeline-setup` | 3 | 2.4% |
| `invariant-shape` | 2 | 1.6% |
| `visual-design` | 2 | 1.6% |
| `environment` | 1 | 0.8% |
| `secrets-in-a-check` | 1 | 0.8% |

## Last year

201 sessions.

**Ran to an end without a report:** 45 of 192 sessions whose last run the core recorded as `completed` — 23.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**353,548,283 tokens** over 222 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.4% of that prompt was served from cache**, over the 221 of 222 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 875,878 | 3,707,772 | 10,453,945 | 11,126,683 | 353,548,283 |
| messages per session | 129 | 219 | 352 | 473 | 26,241 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 69 | 34.3% |
| `reviewer` | 68 | 33.8% |
| `atomaton` | 56 | 27.9% |
| `designer` | 7 | 3.5% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,073 | 160 | 88 | 3.9% |
| `read` | 2,023 | 27 | 0 | 1.3% |
| `grep` | 665 | 7 | 2 | 1.1% |
| `edit` | 467 | 7 | 0 | 1.5% |
| `fetch` | 453 | 64 | 0 | 14.1% |
| `write` | 421 | 7 | 0 | 1.7% |
| `get_check_runs` | 165 | 3 | 0 | 1.8% |
| `commit_and_push` | 148 | 9 | 0 | 6.1% |
| `get_pr` | 143 | 0 | 0 | 0% |
| `check_merge_readiness` | 137 | 0 | 0 | 0% |
| `load_skill` | 127 | 0 | 0 | 0% |
| `get_issue` | 121 | 0 | 0 | 0% |
| `list` | 116 | 2 | 0 | 1.7% |
| `glob` | 103 | 0 | 0 | 0% |
| `get_issue_comments` | 100 | 0 | 0 | 0% |
| `create_pr` | 93 | 4 | 0 | 4.3% |
| `get_pr_diff` | 89 | 0 | 0 | 0% |
| `get_pr_reviews` | 84 | 0 | 0 | 0% |
| `get_branch` | 81 | 0 | 0 | 0% |
| `merge_pr` | 66 | 0 | 0 | 0% |
| `list_pr_review_comments` | 62 | 0 | 0 | 0% |
| `create_sub_issue` | 58 | 2 | 0 | 3.4% |
| `request_close_issue` | 44 | 1 | 0 | 2.3% |
| `update_pr` | 44 | 3 | 0 | 6.8% |
| `launch_sub_agent` | 41 | 0 | 0 | 0% |
| `publish_draft` | 38 | 0 | 0 | 0% |
| `search_issues` | 27 | 0 | 0 | 0% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `delegate_readonly` | 10 | 0 | 0 | 0% |
| `delegate` | 8 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `sync_branch` | 6 | 3 | 0 | 50% |
| `delegate_readonly_large` | 5 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `render` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,771 | 68% |
| `edit` | 877 | 21.5% |
| `search` | 201 | 4.9% |
| `open` | 134 | 3.3% |
| `verify` | 90 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 106 | 83.5% |
| `web-search` | 8 | 6.3% |
| `vector-design` | 4 | 3.1% |
| `pipeline-setup` | 3 | 2.4% |
| `invariant-shape` | 2 | 1.6% |
| `visual-design` | 2 | 1.6% |
| `environment` | 1 | 0.8% |
| `secrets-in-a-check` | 1 | 0.8% |

## All time

210 sessions.

**Ran to an end without a report:** 45 of 192 sessions whose last run the core recorded as `completed` — 23.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 9 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**353,548,283 tokens** over 222 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.4% of that prompt was served from cache**, over the 221 of 222 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 875,878 | 3,707,772 | 10,453,945 | 11,126,683 | 353,548,283 |
| messages per session | 124 | 219 | 352 | 473 | 26,293 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 77 | 36.7% |
| `reviewer` | 68 | 32.4% |
| `atomaton` | 56 | 26.7% |
| `designer` | 8 | 3.8% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,073 | 160 | 88 | 3.9% |
| `read` | 2,023 | 27 | 0 | 1.3% |
| `grep` | 665 | 7 | 2 | 1.1% |
| `edit` | 467 | 7 | 0 | 1.5% |
| `fetch` | 453 | 64 | 0 | 14.1% |
| `write` | 421 | 7 | 0 | 1.7% |
| `get_check_runs` | 165 | 3 | 0 | 1.8% |
| `commit_and_push` | 148 | 9 | 0 | 6.1% |
| `get_pr` | 143 | 0 | 0 | 0% |
| `check_merge_readiness` | 137 | 0 | 0 | 0% |
| `load_skill` | 127 | 0 | 0 | 0% |
| `get_issue` | 121 | 0 | 0 | 0% |
| `list` | 116 | 2 | 0 | 1.7% |
| `glob` | 103 | 0 | 0 | 0% |
| `get_issue_comments` | 100 | 0 | 0 | 0% |
| `create_pr` | 93 | 4 | 0 | 4.3% |
| `get_pr_diff` | 89 | 0 | 0 | 0% |
| `get_pr_reviews` | 84 | 0 | 0 | 0% |
| `get_branch` | 81 | 0 | 0 | 0% |
| `merge_pr` | 66 | 0 | 0 | 0% |
| `list_pr_review_comments` | 62 | 0 | 0 | 0% |
| `create_sub_issue` | 58 | 2 | 0 | 3.4% |
| `request_close_issue` | 44 | 1 | 0 | 2.3% |
| `update_pr` | 44 | 3 | 0 | 6.8% |
| `launch_sub_agent` | 41 | 0 | 0 | 0% |
| `publish_draft` | 38 | 0 | 0 | 0% |
| `search_issues` | 27 | 0 | 0 | 0% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `delegate_readonly` | 10 | 0 | 0 | 0% |
| `delegate` | 8 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `sync_branch` | 6 | 3 | 0 | 50% |
| `delegate_readonly_large` | 5 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `render` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,771 | 68% |
| `edit` | 877 | 21.5% |
| `search` | 201 | 4.9% |
| `open` | 134 | 3.3% |
| `verify` | 90 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 106 | 83.5% |
| `web-search` | 8 | 6.3% |
| `vector-design` | 4 | 3.1% |
| `pipeline-setup` | 3 | 2.4% |
| `invariant-shape` | 2 | 1.6% |
| `visual-design` | 2 | 1.6% |
| `environment` | 1 | 0.8% |
| `secrets-in-a-check` | 1 | 0.8% |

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
