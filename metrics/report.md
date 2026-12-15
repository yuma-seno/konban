# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-15.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,321 | 1.7% | 71 | 1,848 | 4 | 15.8 |
| Last 30 days | 2,261 | 2.8% | 72 | 2,070 | 4 | 18.0 |
| Last year | 2,261 | 2.8% | 72 | 2,070 | 4 | 18.0 |
| All time | 2,261 | 2.8% | 72 | 2,070 | 4 | 18.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,198 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

165 sessions.

**Ran to an end without a report:** 51 of 165 sessions whose last run the core recorded as `completed` — 30.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**320,877,128 tokens** over 204 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.2% of that prompt was served from cache**, over the 203 of 204 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 848,740 | 4,071,560 | 10,453,945 | 11,126,683 | 320,877,128 |
| messages per session | 145 | 240 | 535 | 620 | 24,476 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 58 | 35.2% |
| `engineer` | 50 | 30.3% |
| `atomaton` | 48 | 29.1% |
| `designer` | 8 | 4.8% |
| `architect` | 1 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,781 | 131 | 92 | 3.5% |
| `read` | 1,924 | 26 | 0 | 1.4% |
| `grep` | 697 | 12 | 0 | 1.7% |
| `edit` | 579 | 12 | 0 | 2.1% |
| `fetch` | 331 | 41 | 0 | 12.4% |
| `write` | 184 | 4 | 0 | 2.2% |
| `get_check_runs` | 152 | 5 | 0 | 3.3% |
| `commit_and_push` | 137 | 9 | 0 | 6.6% |
| `check_merge_readiness` | 129 | 0 | 0 | 0% |
| `get_pr` | 119 | 0 | 0 | 0% |
| `list` | 101 | 4 | 0 | 4% |
| `glob` | 95 | 1 | 0 | 1.1% |
| `create_pr` | 93 | 5 | 0 | 5.4% |
| `get_issue` | 89 | 0 | 0 | 0% |
| `load_skill` | 87 | 0 | 0 | 0% |
| `get_issue_comments` | 80 | 0 | 0 | 0% |
| `get_branch` | 66 | 0 | 0 | 0% |
| `get_pr_diff` | 65 | 0 | 0 | 0% |
| `get_pr_reviews` | 63 | 0 | 0 | 0% |
| `create_sub_issue` | 55 | 1 | 0 | 1.8% |
| `merge_pr` | 52 | 0 | 0 | 0% |
| `update_pr` | 49 | 4 | 0 | 8.2% |
| `request_close_issue` | 48 | 1 | 0 | 2.1% |
| `launch_sub_agent` | 42 | 0 | 0 | 0% |
| `publish_draft` | 38 | 0 | 0 | 0% |
| `list_pr_review_comments` | 34 | 0 | 0 | 0% |
| `search_issues` | 23 | 0 | 0 | 0% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `search_remote_code` | 11 | 5 | 0 | 45.5% |
| `sync_branch` | 11 | 5 | 0 | 45.5% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `delegate` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `delegate_large` | 4 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `delegate_readonly_large` | 3 | 0 | 0 | 0% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,408 | 63.7% |
| `search` | 611 | 16.2% |
| `edit` | 435 | 11.5% |
| `open` | 223 | 5.9% |
| `verify` | 104 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 69 | 79.3% |
| `web-search` | 6 | 6.9% |
| `vector-design` | 3 | 3.4% |
| `environment` | 2 | 2.3% |
| `invariant-shape` | 2 | 2.3% |
| `visual-design` | 2 | 2.3% |
| `gh-actions-surface` | 1 | 1.1% |
| `pipeline-setup` | 1 | 1.1% |
| `secrets-in-a-check` | 1 | 1.1% |

## Last 30 days

262 sessions.

**Ran to an end without a report:** 68 of 253 sessions whose last run the core recorded as `completed` — 26.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**447,672,183 tokens** over 296 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.9% of that prompt was served from cache**, over the 295 of 296 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 827,038 | 3,588,949 | 10,453,945 | 11,126,683 | 447,672,183 |
| messages per session | 129 | 221 | 473 | 620 | 34,789 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 91 | 34.7% |
| `engineer` | 90 | 34.4% |
| `atomaton` | 69 | 26.3% |
| `designer` | 11 | 4.2% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,961 | 225 | 129 | 3.8% |
| `read` | 2,964 | 41 | 0 | 1.4% |
| `grep` | 998 | 14 | 2 | 1.4% |
| `edit` | 777 | 12 | 0 | 1.5% |
| `fetch` | 542 | 72 | 0 | 13.3% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 227 | 7 | 0 | 3.1% |
| `commit_and_push` | 194 | 14 | 0 | 7.2% |
| `get_pr` | 192 | 0 | 0 | 0% |
| `check_merge_readiness` | 180 | 0 | 0 | 0% |
| `list` | 174 | 4 | 0 | 2.3% |
| `get_issue` | 164 | 0 | 0 | 0% |
| `load_skill` | 159 | 0 | 0 | 0% |
| `glob` | 149 | 1 | 0 | 0.7% |
| `get_issue_comments` | 137 | 0 | 0 | 0% |
| `create_pr` | 128 | 6 | 0 | 4.7% |
| `get_pr_diff` | 120 | 0 | 0 | 0% |
| `get_branch` | 111 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 89 | 0 | 0 | 0% |
| `create_sub_issue` | 75 | 2 | 0 | 2.7% |
| `request_close_issue` | 75 | 1 | 0 | 1.3% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
| `launch_sub_agent` | 55 | 0 | 0 | 0% |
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
| `other` | 3,864 | 64.8% |
| `edit` | 1,022 | 17.1% |
| `search` | 664 | 11.1% |
| `open` | 270 | 4.5% |
| `verify` | 141 | 2.4% |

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

262 sessions.

**Ran to an end without a report:** 68 of 253 sessions whose last run the core recorded as `completed` — 26.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**447,672,183 tokens** over 296 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.9% of that prompt was served from cache**, over the 295 of 296 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 827,038 | 3,588,949 | 10,453,945 | 11,126,683 | 447,672,183 |
| messages per session | 129 | 221 | 473 | 620 | 34,789 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 91 | 34.7% |
| `engineer` | 90 | 34.4% |
| `atomaton` | 69 | 26.3% |
| `designer` | 11 | 4.2% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,961 | 225 | 129 | 3.8% |
| `read` | 2,964 | 41 | 0 | 1.4% |
| `grep` | 998 | 14 | 2 | 1.4% |
| `edit` | 777 | 12 | 0 | 1.5% |
| `fetch` | 542 | 72 | 0 | 13.3% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 227 | 7 | 0 | 3.1% |
| `commit_and_push` | 194 | 14 | 0 | 7.2% |
| `get_pr` | 192 | 0 | 0 | 0% |
| `check_merge_readiness` | 180 | 0 | 0 | 0% |
| `list` | 174 | 4 | 0 | 2.3% |
| `get_issue` | 164 | 0 | 0 | 0% |
| `load_skill` | 159 | 0 | 0 | 0% |
| `glob` | 149 | 1 | 0 | 0.7% |
| `get_issue_comments` | 137 | 0 | 0 | 0% |
| `create_pr` | 128 | 6 | 0 | 4.7% |
| `get_pr_diff` | 120 | 0 | 0 | 0% |
| `get_branch` | 111 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 89 | 0 | 0 | 0% |
| `create_sub_issue` | 75 | 2 | 0 | 2.7% |
| `request_close_issue` | 75 | 1 | 0 | 1.3% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
| `launch_sub_agent` | 55 | 0 | 0 | 0% |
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
| `other` | 3,864 | 64.8% |
| `edit` | 1,022 | 17.1% |
| `search` | 664 | 11.1% |
| `open` | 270 | 4.5% |
| `verify` | 141 | 2.4% |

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

274 sessions.

**Ran to an end without a report:** 68 of 253 sessions whose last run the core recorded as `completed` — 26.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 12 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**447,672,183 tokens** over 296 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.9% of that prompt was served from cache**, over the 295 of 296 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 827,038 | 3,588,949 | 10,453,945 | 11,126,683 | 447,672,183 |
| messages per session | 124 | 221 | 473 | 620 | 34,850 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 101 | 36.9% |
| `reviewer` | 91 | 33.2% |
| `atomaton` | 69 | 25.2% |
| `designer` | 12 | 4.4% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,961 | 225 | 129 | 3.8% |
| `read` | 2,964 | 41 | 0 | 1.4% |
| `grep` | 998 | 14 | 2 | 1.4% |
| `edit` | 777 | 12 | 0 | 1.5% |
| `fetch` | 542 | 72 | 0 | 13.3% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 227 | 7 | 0 | 3.1% |
| `commit_and_push` | 194 | 14 | 0 | 7.2% |
| `get_pr` | 192 | 0 | 0 | 0% |
| `check_merge_readiness` | 180 | 0 | 0 | 0% |
| `list` | 174 | 4 | 0 | 2.3% |
| `get_issue` | 164 | 0 | 0 | 0% |
| `load_skill` | 159 | 0 | 0 | 0% |
| `glob` | 149 | 1 | 0 | 0.7% |
| `get_issue_comments` | 137 | 0 | 0 | 0% |
| `create_pr` | 128 | 6 | 0 | 4.7% |
| `get_pr_diff` | 120 | 0 | 0 | 0% |
| `get_branch` | 111 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 89 | 0 | 0 | 0% |
| `create_sub_issue` | 75 | 2 | 0 | 2.7% |
| `request_close_issue` | 75 | 1 | 0 | 1.3% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
| `launch_sub_agent` | 55 | 0 | 0 | 0% |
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
| `other` | 3,864 | 64.8% |
| `edit` | 1,022 | 17.1% |
| `search` | 664 | 11.1% |
| `open` | 270 | 4.5% |
| `verify` | 141 | 2.4% |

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
