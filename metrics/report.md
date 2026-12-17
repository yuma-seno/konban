# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-17.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 799 | 0.3% | 76 | 1,734 | 5 | 13.1 |
| Last 30 days | 2,292 | 2.7% | 72 | 2,070 | 4 | 17.8 |
| Last year | 2,292 | 2.7% | 72 | 2,070 | 4 | 17.8 |
| All time | 2,292 | 2.7% | 72 | 2,070 | 4 | 17.8 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,229 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

160 sessions.

**Ran to an end without a report:** 47 of 160 sessions whose last run the core recorded as `completed` — 29.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**300,016,961 tokens** over 185 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.7% of that prompt was served from cache**, over the 184 of 185 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 819,187 | 4,133,015 | 10,526,878 | 11,126,683 | 300,016,961 |
| messages per session | 128 | 237 | 535 | 620 | 21,480 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 58 | 36.3% |
| `engineer` | 50 | 31.3% |
| `atomaton` | 42 | 26.3% |
| `designer` | 8 | 5% |
| `architect` | 2 | 1.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,376 | 122 | 74 | 3.6% |
| `read` | 1,729 | 24 | 0 | 1.4% |
| `grep` | 628 | 13 | 0 | 2.1% |
| `edit` | 491 | 10 | 0 | 2% |
| `fetch` | 245 | 31 | 0 | 12.7% |
| `write` | 158 | 1 | 0 | 0.6% |
| `get_check_runs` | 135 | 5 | 0 | 3.7% |
| `commit_and_push` | 122 | 7 | 0 | 5.7% |
| `check_merge_readiness` | 117 | 0 | 0 | 0% |
| `get_pr` | 94 | 0 | 0 | 0% |
| `list` | 94 | 4 | 0 | 4.3% |
| `glob` | 80 | 1 | 0 | 1.3% |
| `create_pr` | 77 | 8 | 0 | 10.4% |
| `load_skill` | 74 | 0 | 0 | 0% |
| `get_issue` | 69 | 0 | 0 | 0% |
| `get_issue_comments` | 62 | 0 | 0 | 0% |
| `get_pr_diff` | 61 | 0 | 0 | 0% |
| `get_branch` | 55 | 0 | 0 | 0% |
| `request_close_issue` | 48 | 1 | 0 | 2.1% |
| `merge_pr` | 45 | 0 | 0 | 0% |
| `update_pr` | 45 | 4 | 0 | 8.9% |
| `get_pr_reviews` | 44 | 0 | 0 | 0% |
| `publish_draft` | 38 | 0 | 0 | 0% |
| `create_sub_issue` | 35 | 1 | 0 | 2.9% |
| `launch_sub_agent` | 21 | 0 | 0 | 0% |
| `search_issues` | 21 | 0 | 0 | 0% |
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
| `search_code` | 4 | 0 | 0 | 0% |
| `create_root_issue` | 3 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,071 | 61.3% |
| `search` | 562 | 16.6% |
| `edit` | 440 | 13% |
| `open` | 204 | 6% |
| `verify` | 99 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 62 | 83.8% |
| `vector-design` | 3 | 4.1% |
| `invariant-shape` | 2 | 2.7% |
| `visual-design` | 2 | 2.7% |
| `web-search` | 2 | 2.7% |
| `environment` | 1 | 1.4% |
| `gh-actions-surface` | 1 | 1.4% |
| `pipeline-setup` | 1 | 1.4% |

## Last 30 days

281 sessions.

**Ran to an end without a report:** 71 of 272 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**452,973,917 tokens** over 311 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 310 of 311 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 789,723 | 3,537,072 | 9,636,881 | 11,126,683 | 452,973,917 |
| messages per session | 121 | 221 | 473 | 620 | 35,425 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 100 | 35.6% |
| `engineer` | 97 | 34.5% |
| `atomaton` | 71 | 25.3% |
| `designer` | 11 | 3.9% |
| `architect` | 2 | 0.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,087 | 233 | 131 | 3.8% |
| `read` | 2,973 | 41 | 0 | 1.4% |
| `grep` | 1,014 | 15 | 2 | 1.5% |
| `edit` | 777 | 12 | 0 | 1.5% |
| `fetch` | 544 | 72 | 0 | 13.2% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 232 | 7 | 0 | 3% |
| `commit_and_push` | 203 | 14 | 0 | 6.9% |
| `get_pr` | 199 | 0 | 0 | 0% |
| `check_merge_readiness` | 191 | 0 | 0 | 0% |
| `list` | 176 | 4 | 0 | 2.3% |
| `get_issue` | 165 | 0 | 0 | 0% |
| `load_skill` | 161 | 0 | 0 | 0% |
| `glob` | 151 | 1 | 0 | 0.7% |
| `create_pr` | 139 | 9 | 0 | 6.5% |
| `get_issue_comments` | 137 | 0 | 0 | 0% |
| `get_pr_diff` | 123 | 0 | 0 | 0% |
| `get_branch` | 113 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 95 | 0 | 0 | 0% |
| `create_sub_issue` | 83 | 2 | 0 | 2.4% |
| `request_close_issue` | 81 | 1 | 0 | 1.2% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `launch_sub_agent` | 57 | 0 | 0 | 0% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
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
| `search_code` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,929 | 64.5% |
| `edit` | 1,061 | 17.4% |
| `search` | 671 | 11% |
| `open` | 280 | 4.6% |
| `verify` | 146 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 136 | 84.5% |
| `web-search` | 8 | 5% |
| `vector-design` | 6 | 3.7% |
| `pipeline-setup` | 3 | 1.9% |
| `environment` | 2 | 1.2% |
| `invariant-shape` | 2 | 1.2% |
| `visual-design` | 2 | 1.2% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## Last year

281 sessions.

**Ran to an end without a report:** 71 of 272 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**452,973,917 tokens** over 311 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 310 of 311 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 789,723 | 3,537,072 | 9,636,881 | 11,126,683 | 452,973,917 |
| messages per session | 121 | 221 | 473 | 620 | 35,425 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 100 | 35.6% |
| `engineer` | 97 | 34.5% |
| `atomaton` | 71 | 25.3% |
| `designer` | 11 | 3.9% |
| `architect` | 2 | 0.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,087 | 233 | 131 | 3.8% |
| `read` | 2,973 | 41 | 0 | 1.4% |
| `grep` | 1,014 | 15 | 2 | 1.5% |
| `edit` | 777 | 12 | 0 | 1.5% |
| `fetch` | 544 | 72 | 0 | 13.2% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 232 | 7 | 0 | 3% |
| `commit_and_push` | 203 | 14 | 0 | 6.9% |
| `get_pr` | 199 | 0 | 0 | 0% |
| `check_merge_readiness` | 191 | 0 | 0 | 0% |
| `list` | 176 | 4 | 0 | 2.3% |
| `get_issue` | 165 | 0 | 0 | 0% |
| `load_skill` | 161 | 0 | 0 | 0% |
| `glob` | 151 | 1 | 0 | 0.7% |
| `create_pr` | 139 | 9 | 0 | 6.5% |
| `get_issue_comments` | 137 | 0 | 0 | 0% |
| `get_pr_diff` | 123 | 0 | 0 | 0% |
| `get_branch` | 113 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 95 | 0 | 0 | 0% |
| `create_sub_issue` | 83 | 2 | 0 | 2.4% |
| `request_close_issue` | 81 | 1 | 0 | 1.2% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `launch_sub_agent` | 57 | 0 | 0 | 0% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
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
| `search_code` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,929 | 64.5% |
| `edit` | 1,061 | 17.4% |
| `search` | 671 | 11% |
| `open` | 280 | 4.6% |
| `verify` | 146 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 136 | 84.5% |
| `web-search` | 8 | 5% |
| `vector-design` | 6 | 3.7% |
| `pipeline-setup` | 3 | 1.9% |
| `environment` | 2 | 1.2% |
| `invariant-shape` | 2 | 1.2% |
| `visual-design` | 2 | 1.2% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## All time

293 sessions.

**Ran to an end without a report:** 71 of 272 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 12 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**452,973,917 tokens** over 311 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 310 of 311 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 789,723 | 3,537,072 | 9,636,881 | 11,126,683 | 452,973,917 |
| messages per session | 114 | 220 | 473 | 620 | 35,486 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 108 | 36.9% |
| `reviewer` | 100 | 34.1% |
| `atomaton` | 71 | 24.2% |
| `designer` | 12 | 4.1% |
| `architect` | 2 | 0.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,087 | 233 | 131 | 3.8% |
| `read` | 2,973 | 41 | 0 | 1.4% |
| `grep` | 1,014 | 15 | 2 | 1.5% |
| `edit` | 777 | 12 | 0 | 1.5% |
| `fetch` | 544 | 72 | 0 | 13.2% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 232 | 7 | 0 | 3% |
| `commit_and_push` | 203 | 14 | 0 | 6.9% |
| `get_pr` | 199 | 0 | 0 | 0% |
| `check_merge_readiness` | 191 | 0 | 0 | 0% |
| `list` | 176 | 4 | 0 | 2.3% |
| `get_issue` | 165 | 0 | 0 | 0% |
| `load_skill` | 161 | 0 | 0 | 0% |
| `glob` | 151 | 1 | 0 | 0.7% |
| `create_pr` | 139 | 9 | 0 | 6.5% |
| `get_issue_comments` | 137 | 0 | 0 | 0% |
| `get_pr_diff` | 123 | 0 | 0 | 0% |
| `get_branch` | 113 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 95 | 0 | 0 | 0% |
| `create_sub_issue` | 83 | 2 | 0 | 2.4% |
| `request_close_issue` | 81 | 1 | 0 | 1.2% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `launch_sub_agent` | 57 | 0 | 0 | 0% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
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
| `search_code` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,929 | 64.5% |
| `edit` | 1,061 | 17.4% |
| `search` | 671 | 11% |
| `open` | 280 | 4.6% |
| `verify` | 146 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 136 | 84.5% |
| `web-search` | 8 | 5% |
| `vector-design` | 6 | 3.7% |
| `pipeline-setup` | 3 | 1.9% |
| `environment` | 2 | 1.2% |
| `invariant-shape` | 2 | 1.2% |
| `visual-design` | 2 | 1.2% |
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
- `diagram`
- `explainer-video`
- `on-demand-audit`
- `reference-repos`
- `screenshot`
